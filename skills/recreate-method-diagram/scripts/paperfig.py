"""Find a PaperFig Hub template and adapt its native PowerPoint and draw.io objects offline."""
import argparse
from io import BytesIO
import json
from pathlib import Path
import re
import sys
import unicodedata
from xml.etree import ElementTree as ET
from zipfile import BadZipFile, ZipFile

from inspect_pair import read_drawio, read_ppt

SKILL = Path(__file__).resolve().parents[1]
SLIDE = 'ppt/slides/slide1.xml'
# Extra terms describe reusable structures, including ideas absent from the captions.
ALIASES = {
    'nha': 'attention layer variants backbone stack baseline comparison 层堆叠 并排对比 多种配置',
    'lizard': 'local window linear attention gating dual branch fusion 双分支 双路融合 局部窗口 门控融合',
    'rifl': 'reinforcement learning verifier reward rubric feedback loop 奖励反馈 策略更新 反馈回路',
    'uqlm': 'parallel judges ensemble scoring aggregation confidence fan out merge 多模型 多评委 多路打分 并行评审 汇聚 分叉汇合',
    'catmod': 'token routing skip layers sparse multimodal cross attention 分流 条件路由 旁路',
    'hpo': 'speech translation streaming interleaved inputs encoder 音频 流式输入 交错拼接',
    'comet-global': 'global recurrent memory chunks state propagation 递推 跨块传递 长期记忆',
    'comet-fifo': 'queue eviction sliding window temporary memory cache 先进先出 淘汰 缓存 短期记忆',
    'comet-parallel': 'distributed training pipeline parallelism workers layer communication 进程通信 流水并行',
    'parita': 'dataset filtering annotation evaluation validation three stages 样本筛选 标注质检 数据清洗 人工复核',
    'uqlm-black': 'black box multiple responses semantic agreement pairwise similarity confidence 多次采样 两两比较',
    'uqlm-white': 'white box single generation token probabilities confidence 逐词概率 概率序列',
    'foldmoe': 'mixture experts microbatch dependencies pipeline stages 专家混合 混合专家 时序依赖',
    'edd': 'speculative decoding draft target hidden states 双模型 加速解码 投机解码',
}
TYPE_NAMES = {
    '模型结构图': 'model architecture', '技术路线图': 'technical workflow', '模块交互图': 'module interaction',
    '训练流程图': 'training pipeline', '推理流程图': 'inference pipeline', '数据处理流程图': 'data processing',
    '算法机制图': 'algorithm mechanism', '系统架构图': 'system architecture',
}
NOISE = set('the an and or of in to for with from using a draw figure diagram graph please ppt pptx powerpoint io 模型 一个 画一 一张 论文 科研 机制 结构 架构 流程 程图 构图 制图 方法 图示 示意 意图'.split())


def library():
    bundle = SKILL / 'assets/paperfig-hub'
    if (bundle / 'data/catalog.json').is_file():
        return bundle.resolve()
    site = SKILL.parents[1]
    if SKILL.parent.name == 'skills' and (site / 'index.html').is_file() and (site / 'ATTRIBUTION.md').is_file():
        return site
    raise ValueError('PaperFig Hub library missing. Extract the entire skill ZIP or use the gallery checkout.')


def parts(text):
    text = unicodedata.normalize('NFKC', text).casefold()
    tokens = set(re.findall(r'#[0-9a-f]{6}\b|[a-z0-9]+', text))
    for segment in re.findall(r'[\u3400-\u9fff]+', text):
        tokens.update(segment[i:i+2] for i in range(len(segment)-1))
    return tokens - NOISE


def find(rows, query, kind, limit):
    query = query.strip().casefold()
    keys = parts(query)
    han_pairs = {word for word in keys if re.fullmatch(r'[\u3400-\u9fff]{2}', word)}
    matches = []
    for row in rows:
        if kind and row['type'] != kind:
            continue
        fields = [
            (6, row['id'] + ' ' + row['name'] + ' ' + ' '.join(row['keywords'])),
            (5, ALIASES.get(row['id'], '')),
            (4, row['function'] + ' ' + row['layout'] + ' ' + row['caption_title']),
            (2, row['transfer'] + ' ' + row['title'] + ' ' + row['venue'] + ' ' + str(row['year'])),
            (2, row['palette']['name'] + ' ' + ' '.join(v['hex'] + ' ' + v['role'] for v in row['palette']['roles'])),
            (1, row['type'] + ' ' + TYPE_NAMES.get(row['type'], '')),
        ]
        hits = {}
        for weight, value in fields:
            for word in keys & parts(value):
                hits.setdefault(word, weight)
        exact = query == row['id']
        same_type = row['type'] in query or query == TYPE_NAMES.get(row['type'])
        if not (exact or hits or same_type or (kind and not query)):
            continue
        # A single shared pair of characters is weak evidence in a longer Chinese query.
        if len(han_pairs) >= 4 and len(hits) == 1 and not (exact or same_type):
            if next(iter(hits)) in han_pairs:
                continue
        score = sum(hits.values()) + 5 * same_type + 1000 * exact
        matches.append((score, row, sorted(hits)))
    return sorted(matches, key=lambda x: -x[0])[:limit]


def paths(root, row):
    result = {}
    for role, rel in row['files'].items():
        path = (root / rel).resolve(strict=True)
        if path.parent != root / 'figures' / row['id'] or not path.is_file():
            raise ValueError('Unexpected template file: ' + rel)
        result[role] = path
    return result


def source_credit(row):
    credit = {k: row[k] for k in ('id', 'title', 'authors', 'caption_title', 'venue', 'year', 'figure',
                                  'url', 'license', 'license_link', 'license_evidence', 'changes')}
    credit['copyright'] = row.get('copyright', '')
    return credit


def summary(root, row):
    entry = source_credit(row)
    entry.update({k: row[k] for k in ('name', 'type', 'function', 'layout', 'transfer')})
    entry['roles'] = row['palette']['roles']
    entry['files'] = {k: str(v) for k, v in paths(root, row).items() if k != 'thumb'}
    return entry


def objects(files):
    with ZipFile(files['pptx']) as archive:
        raw = archive.read(SLIDE)
    # Keep the OOXML prefixes used by Office extensions in the original package.
    for _, (prefix, uri) in ET.iterparse(BytesIO(raw), events=['start-ns']):
        ET.register_namespace(prefix, uri)
    ppt = ET.fromstring(raw)
    draw = ET.parse(files['drawio']).getroot()
    if len(draw.findall('diagram')) != 1 or draw.find('diagram/mxGraphModel') is None:
        raise ValueError('Expected a single uncompressed gallery diagram')
    nodes = {c.get('id'): c for c in draw.iter('mxCell') if c.get('vertex') == '1'}
    if 'attribution' not in nodes:
        raise ValueError('Missing attribution')
    labels, manual = {}, []
    for shape in ppt.findall('.//{*}sp'):
        key = shape.find('./*/{*}cNvPr').get('name')
        runs = shape.findall('.//{*}t')
        if not runs or key == 'attribution':
            continue
        cell = nodes.get(key)
        if (len(runs) == 1 and cell is not None and runs[0].text
                and cell.get('value') == runs[0].text and 'html=0;' in cell.get('style', '')
                and shape.find('.//{*}fld') is None and shape.find('.//{*}br') is None):
            labels[key] = (runs[0], cell)
        else:
            manual.append(key)
    return ppt, draw, labels, manual


def normalize_edits(edits, row, labels):
    if not isinstance(edits, dict) or set(edits) - {'labels', 'colors'}:
        raise ValueError('Use a JSON object with labels and/or colors')
    names, colors = edits.get('labels', {}), edits.get('colors', {})
    if not isinstance(names, dict) or not isinstance(colors, dict):
        raise ValueError('labels and colors must be objects')
    for key, value in names.items():
        if key not in labels:
            raise ValueError('Unknown, protected or complex label. Check show: ' + key)
        if not isinstance(value, str) or not value.strip() or re.search(r'[\x00-\x09\x0b-\x1f\ufffe\uffff]', value):
            raise ValueError('Use nonempty plain text (LF for line breaks): ' + key)
    roles = {item['hex'].upper() for item in row['palette']['roles']}
    for old, new in colors.items():
        if old.upper() not in roles or not isinstance(new, str) or not re.fullmatch('#[0-9a-fA-F]{6}', new):
            raise ValueError('Use an existing role color and a new #RRGGBB value: ' + old)
    return names, {k.upper(): v.upper() for k, v in colors.items()}


def recolor(ppt, draw, colors):
    ppt_hits, draw_hits = set(), set()
    for tag in ('sp', 'cxnSp'):
        for shape in ppt.findall('.//{*}' + tag):
            if shape.find('./*/{*}cNvPr').get('name') == 'attribution':
                continue
            for swatch in shape.findall('.//{*}srgbClr'):
                old = '#' + swatch.get('val').upper()
                if old in colors:
                    ppt_hits.add(old)
                    swatch.set('val', colors[old][1:])
    def update(match):
        old = match[2].upper()
        if old not in colors:
            return match[0]
        draw_hits.add(old)
        return match[1] + colors[old]
    for node in draw.iter('mxCell'):
        if node.get('id') != 'attribution' and 'style' in node.attrib:
            style = re.sub(r'((?:^|;)(?:fill|stroke|font|gradient)Color=)(#[\da-fA-F]{6})(?=;|$)',
                           update, node.get('style'))
            node.set('style', style)
    missing = set(colors) - (ppt_hits & draw_hits)
    if missing:
        raise ValueError('Color requires manual editing in at least one file: ' + ', '.join(sorted(missing)))


def edited_presentation(source, slide):
    # A saved Office preview shows the old labels even after editing the slide.
    # Omit this optional thumbnail and its relationship until an editor regenerates it.
    buf = BytesIO()
    with ZipFile(source) as src, ZipFile(buf, 'w') as dst:
        rels = ET.fromstring(src.read('_rels/.rels'))
        omit = set()
        for rel in list(rels):
            if rel.get('Type', '').endswith('/metadata/thumbnail'):
                target = rel.get('Target', '').lstrip('/')
                if not re.fullmatch(r'docProps/thumbnail\.(?:jpe?g|png)', target):
                    raise ValueError('Unexpected thumbnail in gallery template')
                omit.add(target)
                rels.remove(rel)
        ET.register_namespace('', rels.tag[1:].split('}')[0])
        changed = {SLIDE: slide, '_rels/.rels': ET.tostring(rels, encoding='utf-8', xml_declaration=True)}
        for item in src.infolist():
            if item.filename not in omit:
                dst.writestr(item, changed[item.filename] if item.filename in changed else src.read(item))
    return buf.getvalue()


def adapt(root, row, out, edits):
    out = out.resolve()
    if out.is_relative_to(root) or out.is_relative_to(SKILL) or out.exists():
        raise ValueError('Choose a new output directory outside the gallery and the skill')
    files = paths(root, row)
    ppt, draw, labels, _ = objects(files)
    names, colors = normalize_edits(edits, row, labels)
    for key, value in names.items():
        runs, cell = labels[key]
        runs.text = value
        cell.set('value', value)
    if colors:
        recolor(ppt, draw, colors)
    xml = lambda tree: ET.tostring(tree, encoding='utf-8', xml_declaration=True)
    if names or colors:
        ppt_data, draw_data = edited_presentation(files['pptx'], xml(ppt)), xml(draw)
    else:
        ppt_data, draw_data = files['pptx'].read_bytes(), files['drawio'].read_bytes()
    record = source_credit(row)
    record.update({k: row[k] for k in ('edition', 'page', 'type', 'function', 'palette')})
    record.update(library='PaperFig Hub', adaptation={'labels': names, 'colors': colors},
                  status='Working copy. Verify the revised method, layout and both renderings before delivery.')
    stem = row['id'] + '-adapted'
    pair = {ext: out / (stem + '.' + ext) for ext in ('pptx', 'drawio')}
    out.mkdir(parents=True, exist_ok=False)
    pair['pptx'].write_bytes(ppt_data)
    pair['drawio'].write_bytes(draw_data)
    (out / 'source.json').write_text(json.dumps(record, indent=2, ensure_ascii=False) + '\n', encoding='utf-8')
    _, _, updated, _ = objects(pair)
    for key, value in names.items():
        if key not in updated or updated[key][0].text != value:
            raise ValueError('Label round-trip failed: ' + key)
    for ext, read in [('pptx', read_ppt), ('drawio', read_drawio)]:
        if read(files[ext], 1) != read(pair[ext], 1):
            raise ValueError('Object or connector change in ' + ext)
    return {'directory': str(out), 'files': [p.name for p in pair.values()] + ['source.json'],
            'labels': list(names), 'colors': colors, 'status': record['status']}


def resource_matches(root, query, kind, rows):
    text = (root / 'resources/catalog.js').read_text(encoding='utf-8').strip()
    # Read data only, without executing JavaScript.
    index = json.loads(text.removeprefix('window.PAPERFIG_RESOURCES = ').removesuffix(';'))
    papers = {row['id']: row for row in rows}
    result = []
    for item in index:
        if kind and kind != item['kind']:
            continue
        key = item['id']
        if not re.fullmatch('[a-z0-9-]+', key):
            raise ValueError('Invalid resource ID')
        fields = [key, item['name'], item['group'], item['description'], *item['tags'], *item['colors']]
        if 'origin' in item:
            source = papers[item['origin']['figure_id']]
            item['source'] = source_credit(source)
            fields.extend([source['id'], source['title'], source['authors'], source['caption_title'],
                           source['venue'], str(source['year']), 'Fig. ' + str(source['figure'])])
        content = ' '.join(fields).casefold()
        if not all(term in content for term in query.casefold().split()):
            continue
        paths = {}
        for ext in ('svg', 'pptx', 'drawio'):
            path = root / 'resources' / key / (key + '.' + ext)
            if not path.is_file() or path.resolve() != path:
                raise ValueError('Resource missing or linked: ' + key)
            paths[ext] = str(path)
        result.append(dict(item, files=paths))
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    subs = parser.add_subparsers(dest='action', required=True)
    search = subs.add_parser('search', help='Rank by purpose, layout, keywords, type and palette')
    search.add_argument('query', nargs='?', default='')
    search.add_argument('--type', choices=TYPE_NAMES)
    search.add_argument('--limit', type=int, default=3)
    resource = subs.add_parser('resources', help='Find standalone templates and reusable diagram components')
    resource.add_argument('query', nargs='?', default='')
    resource.add_argument('--kind', choices=['template', 'component'])
    show = subs.add_parser('show', help='List matching native label IDs, role colors and previews')
    show.add_argument('id')
    start = subs.add_parser('adapt', help='Make a new editable pair, optionally applying a JSON patch')
    start.add_argument('id')
    start.add_argument('--out', required=True, type=Path)
    start.add_argument('--edits', type=Path, help='UTF-8 JSON file containing labels and/or colors')
    args = parser.parse_args()
    try:
        root = library()
        rows = json.loads((root / 'data/catalog.json').read_bytes())
        if args.action == 'resources':
            result = resource_matches(root, args.query, args.kind, rows)
        elif args.action == 'search':
            if args.limit < 1 or not (args.query.strip() or args.type):
                raise ValueError('Specify a query or --type and a positive --limit')
            result = [dict(summary(root, row), matched=hits)
                      for _, row, hits in find(rows, args.query, args.type, args.limit)]
        else:
            row = next((r for r in rows if r['id'] == args.id), None)
            if row is None:
                raise ValueError('Unknown PaperFig Hub ID: ' + args.id)
            if args.action == 'show':
                _, _, labels, manual = objects(paths(root, row))
                result = dict(summary(root, row), labels={k: v[0].text for k, v in labels.items()},
                              manual_labels=manual, source_palette=row['palette']['top_pixels'])
            else:
                edits = json.loads(args.edits.read_bytes()) if args.edits else {}
                result = adapt(root, row, args.out, edits)
        print(json.dumps(result, ensure_ascii=False, indent=2))
    except (ValueError, KeyError, OSError, ET.ParseError, BadZipFile) as error:
        parser.error(str(error))


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    main()
