"""Read native objects from one page of each file without changing the files."""
import argparse
import base64
import json
import posixpath
import re
import zlib
from pathlib import Path
from urllib.parse import unquote
from xml.etree import ElementTree as ET
from zipfile import ZipFile

MAX_XML = 16 * 1024 * 1024


def package_xml(archive, member):
    if archive.getinfo(member).file_size > MAX_XML:
        raise ValueError(f'PowerPoint XML exceeds 16 MiB: {member}')
    return ET.fromstring(archive.read(member))


def read_ppt(path, slide):
    with ZipFile(path) as archive:
        presentation = package_xml(archive, 'ppt/presentation.xml')
        ordered_slides = presentation.findall('./{*}sldIdLst/{*}sldId')
        if not 1 <= slide <= len(ordered_slides):
            raise ValueError(f'PowerPoint slide {slide} not found')
        slide_id = next(value for key, value in ordered_slides[slide - 1].attrib.items()
                        if key.endswith('}id'))
        relations = package_xml(archive, 'ppt/_rels/presentation.xml.rels')
        relation = next((item for item in relations if item.get('Id') == slide_id), None)
        if relation is None or relation.get('TargetMode') == 'External':
            raise ValueError('PowerPoint slide relationship is missing or external')
        target = relation.get('Target', '')
        member = posixpath.normpath(target.lstrip('/') if target.startswith('/') else 'ppt/' + target)
        if not member.startswith('ppt/slides/'):
            raise ValueError('Unexpected PowerPoint slide path')
        tree = package_xml(archive, member)
    nodes = tree.findall('.//{*}sp')
    pictures = tree.findall('.//{*}pic')
    groups = tree.findall('.//{*}grpSp')
    native_frames = tree.findall('.//{*}graphicFrame')
    links = tree.findall('.//{*}cxnSp')

    names = {}
    for item in nodes + pictures + groups + native_frames:
        prop = item.find('./*/{*}cNvPr')
        if prop is not None:
            names[prop.get('id')] = prop.get('name', '')
    pairs = []
    unresolved = 0
    for link in links:
        source = link.find('.//{*}stCxn')
        target = link.find('.//{*}endCxn')
        if source is not None and target is not None:
            start = names.get(source.get('id'))
            end = names.get(target.get('id'))
            if start and end:
                pairs.append((start, end))
            else:
                unresolved += 1
    texts = [''.join(t.text or '' for t in item.findall('.//{*}t')) for item in nodes]
    return {
        'shapes': len(nodes),
        'pictures': len(pictures),
        'groups': len(groups),
        'graphic_frames': len(native_frames),
        'editable_text_objects': sum(bool(text.strip()) for text in texts),
        'connections': len(links),
        'both_ends_resolved': len(pairs),
        'broken_endpoint_references': unresolved,
        'endpoint_pairs_by_shape_name': pairs,
    }


def drawio_graph(path, page):
    if path.stat().st_size > MAX_XML:
        raise ValueError('draw.io input exceeds 16 MiB')
    root = ET.parse(path).getroot()
    if root.tag == 'mxGraphModel' and page == 1:
        return root
    diagrams = root.findall('./diagram')
    if not 1 <= page <= len(diagrams):
        raise ValueError(f'draw.io page {page} not found')
    diagram = diagrams[page - 1]
    graph = diagram.find('mxGraphModel')
    if graph is not None:
        return graph
    encoded = (diagram.text or '').strip()
    if encoded.startswith('<'):
        return ET.fromstring(encoded)
    decoder = zlib.decompressobj(-15)
    xml = decoder.decompress(base64.b64decode(encoded, validate=True), MAX_XML + 1)
    if len(xml) > MAX_XML or not decoder.eof or decoder.unused_data:
        raise ValueError('Invalid or oversized compressed diagram')
    return ET.fromstring(unquote(xml.decode('utf-8')))


def read_drawio(path, page):
    graph = drawio_graph(path, page)
    if graph.tag != 'mxGraphModel':
        raise ValueError('Unrecognized draw.io page model')
    vertices = {}
    labels = {}
    edges = []
    pictures = 0
    for entry in graph.find('root'):
        cell = entry if entry.tag == 'mxCell' else entry.find('mxCell')
        if cell is None:
            continue
        key = entry.get('id') or cell.get('id')
        if cell.get('vertex') == '1':
            style = cell.get('style', '')
            vertices[key] = style
            # Plain-text token labels such as <bos> and <pad> are visible text.
            label = entry.get('label', cell.get('value', ''))
            if 'html=1' in style.split(';'):
                label = re.sub(r'<[^>]*>', '', label)
            labels[key] = label
            if re.search(r'(?:^|;)(?:shape=image(?:;|$)|image=)', style):
                pictures += 1
        if cell.get('edge') == '1':
            edges.append((cell.get('source'), cell.get('target')))
    pairs = [(a, b) for a, b in edges if a in vertices and b in vertices]
    return {
        'vertices': len(vertices),
        'pictures': pictures,
        'editable_labels': sum(bool(label.strip()) for label in labels.values()),
        'edges': len(edges),
        'both_ends_resolved': len(pairs),
        'broken_endpoint_references': sum(any(end and end not in vertices for end in edge) for edge in edges),
        'endpoint_pairs_by_cell_id': pairs,
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('pptx', type=Path)
    parser.add_argument('drawio', type=Path)
    parser.add_argument('--slide', type=int, default=1, help='PowerPoint slide number, starting at 1')
    parser.add_argument('--page', type=int, default=1, help='draw.io page number, starting at 1')
    params = parser.parse_args()
    if min(params.slide, params.page) < 1:
        parser.error('--slide and --page start at 1')
    print(json.dumps({
        'powerpoint': read_ppt(params.pptx, params.slide),
        'drawio': read_drawio(params.drawio, params.page),
    }, ensure_ascii=False, indent=2))


if __name__ == '__main__':
    main()
