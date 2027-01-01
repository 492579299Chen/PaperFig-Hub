'use strict';

const figures = Array.isArray(window.FIGURES) ? window.FIGURES : [];
const byId = new Map(figures.map(figure => [figure.id, figure]));
const get = id => document.getElementById(id);
const modal = get('detail');
const query = get('query');
const filters = [get('venue'), get('year'), get('palette')];
const figureTypes = ['模型结构图', '技术路线图', '模块交互图', '训练流程图',
  '推理流程图', '数据处理流程图', '算法机制图', '系统架构图'];
const imageViews = { reference: '论文原图', ppt: 'PowerPoint', drawing: 'draw.io' };
const escape = value => String(value).replace(/[&<>"']/g, char =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const color = value => /^#[0-9a-f]{6}$/i.test(value) ? value : '#ffffff';
const meta = figure => escape(figure.venue + ' ' + figure.year + ' · Fig. ' + figure.figure + ' · ' + figure.type);
const originalTitle = figure => figure.caption_title || figure.name;

/* BEGIN ASSET URLS */
function resolveAsset(path, bases, protocol) {
  if (protocol !== 'https:' && protocol !== 'http:') return path;
  const match = /^(figures|resources)\/[a-z0-9-]+\/([a-z0-9-]+)\.(png|pptx|drawio|svg)$/.exec(path);
  if (!match) return path;
  const group = match[1]==='figures' && path.endsWith('/thumb.png') ? 'thumbnails' : match[1];
  const base = bases[group];
  if (!base || !/^https:\/\/[^/?#\s\\]+(?:\/[^?#\s\\]*)?$/i.test(base)) return path;
  try {
    const url = new URL(base);
    if (url.username || url.password) return path;
    url.pathname = url.pathname.replace(/\/+$/, '') + '/' + path;
    return url.href;
  } catch {
    return path;
  }
}
/* END ASSET URLS */

const assetBases = Object.fromEntries(['figures','thumbnails','resources'].map(group =>
  [group, document.querySelector('meta[name="paperfig-'+group+'"]')?.content.trim() || '']));
const assetURL = path => resolveAsset(path, assetBases, location.protocol);
function assetAttr(path, attr='src') {
  const url = assetURL(path);
  return attr+'="'+escape(url)+'"'+(url===path ? '' : ' data-local="'+escape(path)+'"');
}
function showImage(img, path) {
  const url = assetURL(path);
  if (url!==path) img.dataset.local=path;
  else delete img.dataset.local;
  img.src=url;
}
// A failed mirror must not hide a figure still available in the published snapshot.
document.addEventListener('error', event => {
  const img=event.target;
  if (!(img instanceof HTMLImageElement) || !img.dataset.local) return;
  const local=img.dataset.local;
  delete img.dataset.local;
  img.src=local;
  if (img.id==='comparison') get('full-image').href=local;
  if (img.id==='paired-original') get('full-reference').href=local;
}, true);
const featureImage=document.querySelector('[data-feature-src]');
if (featureImage) showImage(featureImage, featureImage.dataset.featureSrc);
if (location.protocol==='https:' && location.hostname==='492579299chen.github.io') {
  const project='https://github.com/492579299Chen/PaperFig-Hub';
  const link=document.querySelector('footer a[href="README.md"]');
  if (link) {
    link.href=project;
    link.textContent='GitHub ↗';
    document.querySelector('footer a[href="ATTRIBUTION.md"]').href=project+'/blob/main/ATTRIBUTION.md';
  }
}
const resources = Array.isArray(window.PAPERFIG_RESOURCES) ? window.PAPERFIG_RESOURCES : [];
const assetsById = new Map(resources.map(r => ['asset-' + r.id, r]));
const hubs = {
  library: {items: figures},
  palettes: {items: figures, label: '论文配色 · 点击色块复制 HEX', hint: '搜色系、用途、论文或 HEX'},
  templates: {items: resources.filter(r=>r.kind==='template'),label: '可编辑的通用框架', hint: '搜模板，如多分支、技术路线、编码器'},
  components: {items: resources.filter(r=>r.kind==='component'),label: '可独立取用的绘图组件',hint: '搜素材、论文、作者或 HEX 色值'}
};
const prefs = Object.fromEntries(Object.keys(hubs).map(k=>[k,{q:'',group:'',near:null}]));
const paging = Object.fromEntries(Object.keys(hubs).map(key=>[key,{page:1,size:24}]));
let section = 'library';
const resourceQuery = get('resource-query');
const dataKey = () => get('color-set').value;
const rgb = hex => [1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));

function family(hex) {
  const [r,g,b] = rgb(hex);
  const high = Math.max(r,g,b), delta = high - Math.min(r,g,b);
  if (delta < 13) return '灰阶';
  const hue = ((high===r ? (g-b)/delta : high===g ? 2+(b-r)/delta : 4+(r-g)/delta)*60+360)%360;
  return hue<39 || hue>=330 ? '红橙' : hue<72 ? '黄' : hue<162 ? '绿' : hue<250 ? '青蓝' : '紫';
}

function assetLinks(r) {
  const path = 'resources/' + r.id + '/' + r.id;
  return '<div class="downloads">' + [['pptx','PowerPoint'],['drawio','draw.io'],['svg','SVG']].map(([ext,label]) =>
    `<a class="download" ${assetAttr(path+'.'+ext,'href')} download="${r.id}.${ext}"><span aria-hidden="true">↓</span>${label}</a>`).join('') + '</div>';
}

function creditText(f, component) {
  return [
    `${f.authors}. ${f.title}. ${f.edition}, Fig. ${f.figure}. ${f.url}`,
    f.copyright,
    `${f.license} · ${f.license_link} · ${f.license_evidence}`,
    `PaperFig Hub 重绘（https://492579299chen.github.io/PaperFig-Hub/#${f.id}）　${f.changes}`,
    component && `组件「${component.name}」　${component.origin.changes}`
  ].filter(Boolean).join('\n');
}

function creditRow(f) {
  const holder = f.copyright === `© ${f.year} ${f.authors}`
    ? `© ${f.year} 原论文作者（见作者名单）` : f.copyright;
  return `<div class="credit-row">
    <span>${escape(holder || '版权归属详见原论文')}</span>
    <button type="button" data-credit="${escape(f.id)}">复制署名</button>
    <a class="text-link" href="${escape(f.license_link)}" target="_blank" rel="noopener">${escape(f.license)}</a>
    <a class="text-link" href="${escape(f.license_evidence)}" target="_blank" rel="noopener">许可依据 ↗</a>
  </div>`;
}

function originInfo(r) {
  const f = byId.get(r.origin?.figure_id);
  if (!f) return '';
  return `<section class="asset-origin">
    <div><a class="text-link" href="#${escape(f.id)}" target="_blank" rel="noopener">查看完整机制图 ↗</a>
    · ${meta(f)}</div>
    ${creditRow(f)}
    <p>${escape(r.origin.changes)}</p>
    <p><a class="text-link" href="${escape(f.url)}" target="_blank" rel="noopener">${escape(f.title)}</a><br>${escape(f.authors)}</p>
    </section>`;
}

function derivedLinks(id) {
  const parts = resources.filter(item=>item.origin?.figure_id===id);
  if (!parts.length) return '';
  return '<h3>可单独取用的组件</h3><p>'+parts.map(r=>
    `<a class="text-link" href="#asset-${escape(r.id)}" target="_blank" rel="noopener">${escape(r.name)} ↗</a>`).join(' · ')+'</p>';
}

function assetCard(r) {
  const f = byId.get(r.origin?.figure_id);
  const source = f ? ` · ${escape(f.venue)} ${f.year} · Fig. ${escape(f.figure)}` : '';
  return `<article class="card asset-card"><button class="preview" data-asset="${r.id}" aria-label="预览${escape(r.name)}">
    <img loading="lazy" ${assetAttr('resources/'+r.id+'/'+r.id+'.svg')} alt="${escape(r.name)}"></button>
    <div class="card-body"><p class="meta">${escape(r.group)}${source}</p>
    <h3><button class="title-button" data-asset="${r.id}">${escape(r.name)}</button></h3>
    <p class="purpose">${escape(r.description)}</p>${assetLinks(r)}</div></article>`;
}

function openAsset(key) {
  const r = assetsById.get(key);
  if (!r || (modal.open && opened===key)) return;
  document.body.append(get('notice'));
  modal.innerHTML = `<section class="asset-detail">
    <div class="viewer-bar"><p class="meta">PaperFig Hub · ${escape(r.group)}</p><button class="close" data-close>关闭</button></div>
    <h2 id="detail-title">${escape(r.name)}</h2>
    <img ${assetAttr('resources/'+r.id+'/'+r.id+'.svg')} alt="${escape(r.name)}">
    <p class="purpose">${escape(r.description)}</p>${assetLinks(r)}${originInfo(r)}</section>`;
  opened=key;
  if (!modal.open) modal.showModal();
  modal.scrollTop=0;
}

function paletteCard(f) {
  const sw = f.palette[dataKey()];
  const values = sw.map(x=>x.hex).join(' ');
  const colors = sw.map(c=> {
    const info = c.role || c.pct + '%';
    return `<button class="tone" data-copy="${color(c.hex)}" aria-label="复制 ${color(c.hex)} ${escape(info)}" title="${escape(info)} · ${color(c.hex)}">
      <i style="background:${color(c.hex)}"></i><span>${color(c.hex)}</span></button>`;
  }).join('');
  return `<article class="card palette-card"><div class="card-body">
    <p class="meta">${escape(f.name)}</p><h3>${escape(f.palette.name)}</h3>
    <div class="tones ${sw.length>6?'long':''}">${colors}</div>
    <p class="palette-label">${escape(f.venue)} ${f.year} · Fig. ${escape(f.figure)} · ${sw.length} 色</p>
    <div class="downloads"><button class="download" data-copy="${values}">复制整组</button>
    <button class="download" data-swatch-file="${f.id}">色卡 ↓</button><button class="source-link" data-open="${f.id}">查看来源 ↗</button></div>
    </div></article>`;
}

function savePalette(f) {
  const items = f.palette[dataKey()];
  const rows = items.map((c,i)=>`<g transform="translate(24 ${92+i*59})">
      <rect width="188" height="48" rx="5" fill="${color(c.hex)}" stroke="#dce1e1"/>
      <text x="210" y="31" font-weight="bold">${color(c.hex)}</text>
      <text x="355" y="31">${escape(c.role || c.pct + '%')}</text></g>`).join('');
  const h=126+59*items.length;
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="${h}" viewBox="0 0 1000 ${h}">
    <title>${escape(f.name)} · ${escape(f.palette.name)}</title>
    <desc>${escape(creditText(f))}</desc>
    <rect width="1000" height="${h}" fill="#fff"/>
    <g font-family="Palatino Linotype, FangSong_GB2312, serif" font-size="20" fill="#1b332e">
    <text x="24" y="35" font-size="25" font-weight="bold">PaperFig Hub · ${escape(f.palette.name)} · ${dataKey()==='roles'?'重绘配色':'原图高频色'}</text>
    <text x="24" y="67">${escape(f.name)} · ${escape(f.venue)} ${f.year} · Fig. ${escape(f.figure)}</text>${rows}
    <text x="24" y="${h-13}" font-size="15">${escape(f.url)} · ${escape(f.license)}</text></g></svg>`;
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'}));
  a.download=f.id+'-'+dataKey()+'.svg';
  document.body.append(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),5000);
}

// Keep the filtered order intact. Only the visible slice needs card markup and previews.
function createPager(id) {
  const grid = get(id);
  const tools = document.createElement('div');
  const nav = document.createElement('nav');
  tools.className = 'page-tools';
  nav.className = 'page-numbers';
  nav.setAttribute('aria-label', '结果分页');
  tools.hidden = nav.hidden = true;
  grid.before(tools);
  grid.after(nav);
  const arrow = (step, label) => `<button type="button" data-step="${step}" aria-label="${label}" aria-controls="${id}">
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
      <path d="${step<0?'M10 3L5 8l5 5':'M6 3l5 5-5 5'}"/></svg></button>`;
  tools.innerHTML = `<span class="page-range" aria-live="polite" aria-atomic="true"></span>
    <select class="page-size" aria-label="每页数量" aria-controls="${id}">
      ${[12,24,48].map(n=>`<option value="${n}">每页 ${n}</option>`).join('')}
    </select>
    <div class="page-switch">
      ${arrow(-1,'上一页')}
      <select class="page-jump" aria-label="跳转到页码" aria-controls="${id}"></select>
      ${arrow(1,'下一页')}
    </div>`;
  const size = tools.querySelector('.page-size');
  const jump = tools.querySelector('.page-jump');
  const range = tools.querySelector('.page-range');
  let state, rows, cardTemplate, emptyText, unit;

  function drawPage() {
    const total = rows.length;
    const last = Math.max(1, Math.ceil(total / state.size));
    const page = state.page = Math.max(1, Math.min(state.page, last));
    const start = (page - 1) * state.size;
    const visible = rows.slice(start, start + state.size);
    grid.innerHTML = visible.map(cardTemplate).join('') || `<p class="empty">${emptyText}</p>`;
    tools.hidden = total <= 12;
    nav.hidden = last === 1;
    if (tools.hidden) return;
    range.innerHTML = `<strong>${start + 1}–${start + visible.length}</strong><span> / </span>${total} ${unit}`;
    size.value = state.size;
    jump.parentElement.hidden = nav.hidden;
    if (nav.hidden) return;
    if (jump.length !== last) {
      jump.innerHTML = Array.from({length:last}, (_,i)=>
        `<option value="${i+1}">${i+1} / ${last}</option>`).join('');
    }
    jump.value = page;
    // Keep both endpoints and at most seven positions, including the ellipses.
    const pages = last <= 7 ? Array.from({length:last}, (_,i)=>i+1)
      : page <= 4 ? [1,2,3,4,5,null,last]
      : page >= last-3 ? [1,null,last-4,last-3,last-2,last-1,last]
      : [1,null,page-1,page,page+1,null,last];
    const numbers = pages.map(n=>n === null ? '<span aria-hidden="true">…</span>' :
      `<button type="button" data-page="${n}" aria-label="第 ${n} 页" aria-controls="${id}"${n===page?' aria-current="page"':''}>${n}</button>`
    ).join('');
    nav.innerHTML = arrow(-1,'上一页') + numbers + arrow(1,'下一页');
    for (const bar of [tools,nav]) {
      bar.querySelector('[data-step="-1"]').disabled = page === 1;
      bar.querySelector('[data-step="1"]').disabled = page === last;
    }
  }

  function move(page, focus) {
    state.page = page;
    drawPage();
    (focus.disabled ? jump : focus).focus({preventScroll:true});
    // The dock is sticky, so use the actual panel position when returning from the footer.
    window.scrollBy({top:grid.parentElement.getBoundingClientRect().top - get('library').offsetHeight, behavior:'instant'});
  }
  for (const bar of [tools,nav]) {
    bar.addEventListener('click', event=>{
      const button = event.target.closest('button');
      if (!button) return;
      const target = Number(button.dataset.page) || state.page + Number(button.dataset.step);
      if (target !== state.page) move(target, bar === nav ? jump : button);
    });
  }
  jump.addEventListener('change', ()=>move(Number(jump.value), jump));
  size.addEventListener('change', ()=>{
    const start = (state.page - 1) * state.size;
    state.size = Number(size.value);
    move(Math.floor(start / state.size) + 1, size);
  });
  function render(key, results, template, empty, resetPage=true) {
    state = paging[key];
    if (resetPage) state.page = 1;
    unit = key === 'library' ? '张' : key === 'components' ? '件' : '套';
    rows = results;
    cardTemplate = template;
    emptyText = empty;
    drawPage();
  }
  // Direct links can point beyond page one, including in the offline gallery.
  function reveal(item) {
    const index = rows.indexOf(item);
    if (index < 0) return;
    const page = Math.floor(index / state.size) + 1;
    if (page !== state.page) {
      state.page = page;
      drawPage();
    }
  }
  return {render, reveal};
}
const figurePager = createPager('grid');
const resourcePager = createPager('resource-grid');

function renderResources(resetPage=true) {
  if (section==='library') return;
  const {items}=hubs[section];
  const pref=prefs[section];
  const palettes=section==='palettes';
  const terms=pref.q.trim().toLowerCase().split(/\s+/);
  const matches=items.filter(item=>{
    const fields=palettes ? [item.name,item.id,item.palette.name,item.title,item.venue,item.type,item.function,
      ...item.keywords,...item.palette[dataKey()].flatMap(c=>[c.hex,c.role || ''])] :
      [item.id,item.name,item.group,item.description,...item.tags,...item.colors];
    const f=byId.get(item.origin?.figure_id);
    if (f) fields.push(f.id,f.title,f.authors,f.caption_title,f.venue,f.year,'Fig. '+f.figure);
    const text=fields.join(' ').toLowerCase();
    return terms.every(word=>text.includes(word)) && (!pref.group || (palettes ?
      item.palette[dataKey()].some(c=>family(c.hex)===pref.group) :
      pref.group==='通用素材' ? !item.origin : item.group===pref.group));
  });
  if (pref.near) {
    const dest=rgb(pref.near);
    const score=f=>Math.min(...f.palette[dataKey()].map(c=>rgb(c.hex).reduce((s,n,i)=>s+(n-dest[i])**2,0)));
    matches.sort((a,b)=>score(a)-score(b));
  }
  get('resource-count').textContent=(matches.length===items.length ? '共 '+items.length : '匹配 '+matches.length+' / '+items.length)+(section==='components'?' 件':' 套');
  resourcePager.render(section, matches, palettes ? paletteCard : assetCard, '没有匹配的资源。请调整关键词或清除筛选。', resetPage);
  get('resource-reset').hidden=!(pref.q || pref.group || pref.near);
  get('color-controls').classList.toggle('sorted',!!pref.near);
  for (const b of get('resource-groups').children) b.setAttribute('aria-pressed', String(pref.group===b.dataset.group));
}

function switchHub(key, scroll=false) {
  if (!Object.hasOwn(hubs,key)) return;
  section=key;
  const library=key==='library';
  get('figure-panel').hidden=!library;
  get('resource-panel').hidden=library;
  for (const a of document.querySelectorAll('[data-hub]')) {
    a.lastElementChild.textContent=hubs[a.dataset.hub].items.length;
    if (a.dataset.hub===key) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  }
  if (!library) {
    const current=hubs[key];
    const palettes=key==='palettes';
    resourceQuery.value=prefs[key].q;
    resourceQuery.placeholder=current.hint;
    get('resource-label').textContent=current.label;
    get('color-controls').hidden=!palettes;
    const groups=palettes ? ['红橙','黄','绿','青蓝','紫','灰阶'] : [...new Set(current.items.map(i=>i.group))];
    if (key==='components' && current.items.some(i=>i.origin)) groups.unshift('通用素材');
    get('resource-groups').innerHTML=['',...groups].map(g=>
      `<button data-group="${escape(g)}">${escape(g || (palettes?'全部色系':'全部类别'))}</button>`).join('');
    renderResources(false);
  }
  get('toggle-filter').hidden=!library; get('jump-search').hidden=!library;
  if (scroll) get('library').scrollIntoView({block:'start'});
}
resourceQuery.addEventListener('input',()=>{
  prefs[section].q=resourceQuery.value;
  renderResources();
});
get('near-color').addEventListener('input',e=>{
  prefs.palettes.near=e.target.value;
  renderResources();
});
get('color-set').addEventListener('change',()=>renderResources());

let activeType = '';
let opened = '';
let noticeTimer;

for (const [index, values] of [
  figures.map(figure => figure.venue),
  figures.map(figure => figure.year).sort((a, b) => b - a),
  figures.map(figure => figure.palette.name),
].entries()) {
  for (const value of new Set(values)) filters[index].add(new Option(value, value));
}
for (const type of ['', ...figureTypes]) {
  const button = document.createElement('button');
  button.textContent = type || '全部图型';
  button.dataset.type = type;
  button.append(document.createElement('span'));
  get('types').append(button);
}

/** Resolve file-stem collisions without changing the caller's items or output spelling. */
function safeStems(items, initial, withId) {
  "use strict";
  if (!Array.isArray(items) || typeof initial !== "function" || typeof withId !== "function") {
    throw new TypeError("Expected an array and two naming functions");
  }

  function key(stem) {
    if (typeof stem !== "string" || stem.length > 138 || /[\x00-\x1f<>:"/\\|?*]/.test(stem)) {
      throw new Error("Invalid file stem");
    }
    const trimmed = stem.replace(/[ .]+$/, "");
    if (!trimmed.trim()) throw new Error("Empty file stem");
    // Each escape represents one byte. This also rejects unpaired surrogates.
    if (encodeURIComponent(stem).replace(/%[0-9A-F]{2}/g, "_").length > 138) {
      throw new Error("File stem exceeds 138 UTF-8 bytes");
    }
    // Fold case variants such as final sigma and sharp S, preserving dotless i.
    return trimmed.normalize("NFC")
      .replace(/[^\u0131]+/gu, s => s.toLowerCase().toUpperCase())
      .normalize("NFC");
  }

  const originals = new Map();
  const result = new Map();
  const firstOwner = new Map();
  const pending = new Set();
  for (const item of items) {
    const id = item && item.id;
    if (typeof id !== "string" || !/^[a-z0-9-]+$/.test(id) || originals.has(id)) {
      throw new Error("Invalid or duplicate ID");
    }
    originals.set(id, item);
    const stem = initial(item);
    const name = key(stem);
    result.set(id, stem);
    if (firstOwner.has(name)) {
      pending.add(firstOwner.get(name));
      pending.add(id);
    } else {
      firstOwner.set(name, id);
    }
  }

  // A Set iterator visits newly added IDs as well. Each ID moves at most once.
  const replacements = new Set();
  for (const id of pending) {
    const stem = withId(originals.get(id));
    const name = key(stem);
    if (replacements.has(name)) throw new Error("Conflicting replacement stems");
    replacements.add(name);
    result.set(id, stem);
    // Every other original owner of this name was already queued as a duplicate.
    if (firstOwner.has(name)) pending.add(firstOwner.get(name));
  }
  return result;
}

function downloadStem(figure, tag) {
  // Keep the full caption in the catalog. Leave space for the Windows download directory.
  const clean = text => String(text).replace(/[\u0000-\u001f\\/:*?"<>|]/g, '-').replace(/[. ]+$/, '');
  const title = clean(originalTitle(figure));
  const prefix = clean(figure.year + '_' + figure.venue + '_Fig' + String(figure.figure).padStart(2, '0')) + '_';
  const id = clean(figure.id);
  const bytes = s => new TextEncoder().encode(s).length;
  // Use the longer extension when sizing both formats, so their stems always agree.
  const fits = stem => bytes(prefix + stem + '.drawio') <= 145;
  if (!tag && title && fits(title)) return prefix + title;
  const suffix = '_' + id;
  let short = '';
  for (const character of title) {
    if (!fits(short + character + suffix)) break;
    short += character;
  }
  short = short.replace(/[. ,_-]+$/, '');
  return prefix + (short ? short + suffix : id);
}
let downloadStems;
function filename(figure, extension) {
  if (!downloadStems) {
    downloadStems = safeStems(figures, item => downloadStem(item, false), item => downloadStem(item, true));
  }
  const stem = downloadStems.get(figure.id);
  if (!stem || !['drawio','pptx'].includes(extension)) throw Error('Missing download');
  return stem + '.' + extension;
}

function downloads(figure) {
  return '<div class="downloads">' + [['pptx', 'PowerPoint'], ['drawio', 'draw.io']].map(([ext, label]) =>
    '<a class="download" ' + assetAttr(figure.files[ext],'href') + ' download="' + escape(filename(figure, ext)) +
    '"><span aria-hidden="true">↓</span> ' + label + '</a>').join('') + '</div>';
}

function swatches(figure) {
  return figure.palette.roles.map(role => {
    const hex = color(role.hex);
    const label = escape(role.role + ' ' + hex);
    return '<button class="swatch" data-copy="' + hex + '" title="' + label + '" aria-label="复制 ' + label +
      '" style="--swatch:' + hex + '"></button>';
  }).join('');
}

function card(figure) {
  const id = escape(figure.id);
  const title = escape(originalTitle(figure));
  return `<article class="card figure-card">
    <div class="fig-meta"><span lang="en"><b>${escape(figure.venue)} ${figure.year}</b><i></i>Fig. ${escape(figure.figure)}</span><span class="fig-type">${escape(figure.type)}</span></div>
    <button class="preview" data-open="${id}" aria-label="查看 ${title}">
      <img loading="lazy" ${assetAttr(figure.files.thumb)} alt="${title}">
      <span class="expand" aria-hidden="true"><svg width="17" height="17" viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" fill="none"><path d="M14 4h6v6m0-6-7 7M10 20H4v-6m0 6 7-7"/></svg></span>
    </button>
    <div class="card-body">
      <h3><button class="title-button" data-open="${id}" title="${title}" lang="en">${title}</button></h3>
      <p class="purpose">${escape(figure.function)}</p>
      <div class="tile-actions">
        <div class="swatches" role="group" aria-label="${escape(figure.palette.name)}，点击复制色值">${swatches(figure)}</div>
        ${downloads(figure)}
      </div>
    </div>
  </article>`;
}


function render() {
  if (!figures.length) return;
  const keywords = query.value.toLowerCase().trim().split(/\s+/);
  const [venue, year, palette] = filters.map(filter => filter.value);
  const filtered = figures.filter(figure => {
    const text = [figure.id, figure.type, figure.function, figure.layout, figure.transfer, figure.name, figure.caption_title,
      figure.title, figure.authors, figure.venue, figure.year, ...figure.keywords, figure.palette.name,
      ...figure.palette.roles.flatMap(role => [role.hex, role.role]),
      ...figure.palette.top_pixels.map(entry => entry.hex)].join(' ').toLowerCase();
    return (!venue || figure.venue === venue) &&
      (!year || String(figure.year) === year) && (!palette || figure.palette.name === palette) &&
      keywords.every(word => text.includes(word));
  });
  const matches = filtered;
  const found = activeType ? matches.filter(figure => figure.type === activeType) : matches;
  const counts = new Map();
  for (const { type } of matches) counts.set(type, (counts.get(type) || 0) + 1);
  for (const button of get('types').children) {
    const type = button.dataset.type;
    const count = type ? counts.get(type) || 0 : matches.length;
    button.lastElementChild.textContent = count;
    button.setAttribute('aria-pressed', String(type === activeType));
    button.disabled = !!type && !count && type !== activeType;
  }
  syncFilters(found.length, venue, year, palette);
  figurePager.render('library', found, card, '没有匹配的机制图。可缩短关键词或清除筛选。');
  get('reset').hidden = !(query.value || activeType || filters.some(filter => filter.value));
}

function detailedColors(items, label) {
  return '<h3>' + label + '</h3><div class="color-list">' + items.map(item => {
    const hex = color(item.hex);
    return '<button data-copy="' + hex + '"><i aria-hidden="true" style="--swatch:' + hex + '"></i>' +
      hex + (item.role ? ' ' + escape(item.role) : ' · ' + escape(item.pct) + '%') + '</button>';
  }).join('') + '</div>';
}

function relatedFigures(figure) {
  const tags = new Set(figure.keywords.filter(k=>!/(色|灰阶)$/.test(k)));
  const related = figures.filter(f=>f.id!==figure.id).map(f=>{
    const shared = f.keywords.filter(k=>tags.has(k));
    const sameType = f.type===figure.type;
    const score = shared.length*3 + (sameType ? 2 : 0) + (f.url===figure.url ? 1 : 0);
    const reason = shared.length ? shared.slice(0,2).join(' · ') : sameType ? f.type : '同一篇论文';
    return {f, score, reason};
  }).filter(r=>r.score).sort((a,b)=>b.score-a.score).slice(0,3);
  if (!related.length) return '';
  return '<h3>相关机制图</h3><div class="related">'+related.map(({f,reason})=>
    `<a href="#${escape(f.id)}" target="_blank" rel="noopener">
       <img loading="lazy" ${assetAttr(f.files.thumb)} alt="">
       <span><b>${escape(originalTitle(f))} ↗</b><small>${escape(reason)}</small></span>
     </a>`).join('')+'</div>';
}

function openFigure(id, initialView = 'reference') {
  const figure = byId.get(id);
  if (!figure || (modal.open && opened === id)) return;
  document.body.append(get('notice'));
  const images = Object.entries(imageViews).map(([key, label]) =>
    '<button type="button" data-view="' + key + '">' + label + '</button>').join('');
  modal.innerHTML = '<div class="detail-grid"><section class="viewer"><div class="viewer-bar"><div class="tabs" role="group" aria-label="切换预览">' +
    images + '<button type="button" id="compare-pair" aria-pressed="false">原图对照</button></div>' +
    '<button class="close" type="button" data-close>关闭</button></div>' +
    '<div class="panes"><figure id="paired" hidden><figcaption>论文原图</figcaption>' +
    '<a id="full-reference" target="_blank" rel="noopener"></a></figure>' +
    '<figure><figcaption id="view-name" hidden></figcaption><img id="comparison" alt="' + escape(figure.name) + '"></figure></div>' +
    '<div class="view-links"><a class="palette-label" id="full-image" target="_blank" rel="noopener">打开大图 ↗</a>' +
    (location.protocol==='file:' ? '' : '<button class="source-link" data-share>复制图链接</button>') + '</div></section>' +
    '<section class="details"><p class="meta">' + meta(figure) + '</p><h2 id="detail-title">' +
    escape(originalTitle(figure)) + '</h2><p>' + escape(figure.function) + '</p>' + downloads(figure) + creditRow(figure) +
    derivedLinks(id) + '<h3>布局</h3><p>' + escape(figure.layout) + '</p>' +
    detailedColors(figure.palette.roles, '重绘配色与用途') + detailedColors(figure.palette.top_pixels, '原图高频色') +
    '<p>' + escape(figure.palette.measurement) + '</p>' +
    '<h3>改编说明</h3><p>' + escape(figure.changes) + '</p>' +
    '<p>PowerPoint 中有 ' + figure.objects.ppt_attached + ' 段连线已附着到图形或锚点。' +
    (figure.objects.ppt_free ? '另有 ' + figure.objects.ppt_free + ' 条独立线，移动模块时需单独调整。' : '') + '</p>' +
    '<h3>论文与署名</h3><p><a class="text-link" href="' + escape(figure.url) + '" target="_blank" rel="noopener">' +
    escape(figure.title) + '</a><br>' + escape(figure.authors) + '<br>' + escape(figure.section) +
    ' · <a class="text-link" href="' + escape(figure.pdf) + '#page=' + figure.page + '" target="_blank" rel="noopener">PDF 第 ' +
    figure.page + ' 页</a></p>' + relatedFigures(figure) + '</section></div>';
  opened = id;
  switchView(initialView);
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}

function switchView(view, compare=false) {
  const files=byId.get(opened).files;
  const path=files[view];
  const pair=get('paired');
  get('comparison').dataset.viewKey=view;
  showImage(get('comparison'),path);
  get('full-image').href=assetURL(path);
  get('full-image').textContent = compare ? '打开重绘大图 ↗' : '打开大图 ↗';
  get('view-name').textContent=imageViews[view]+' 重绘';
  get('view-name').hidden=!compare;
  get('compare-pair').setAttribute('aria-pressed',String(compare));
  modal.querySelector('.detail-grid').classList.toggle('comparing',compare);
  if (compare && !get('paired-original')) {
    const original=new Image();
    original.id='paired-original';
    original.alt='论文原图 · '+byId.get(opened).name;
    get('full-reference').append(original);
    showImage(original, files.reference);
    get('full-reference').href=assetURL(files.reference);
  }
  pair.hidden=!compare;
  for (const button of modal.querySelectorAll('[data-view]')) {
    button.setAttribute('aria-pressed', String(button.dataset.view === view));
  }
}

async function copyText(value, label=value) {
  let copied = false;
  try {
    await navigator.clipboard.writeText(value);
    copied = true;
  } catch {
    const input = document.createElement('textarea');
    input.value = value;
    (modal.open ? modal : document.body).append(input);
    input.select();
    try { copied = document.execCommand('copy'); } catch { copied = false; }
    input.remove();
  }
  const notice = get('notice');
  (modal.open ? modal : document.body).append(notice);
  if (!copied && label==='署名') {
    const row = modal.querySelector('.credit-row');
    if (row) {
      const field = row.querySelector('textarea') || document.createElement('textarea');
      field.setAttribute('aria-label','署名内容，请手动复制');
      field.readOnly = true;
      field.rows = 5;
      field.value = value;
      row.append(field);
      field.select();
      value = '已选中署名，请手动复制';
    }
  }
  notice.textContent = copied ? '已复制' + (label===value ? ' ' : '') + label : value;
  notice.hidden = false;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => { notice.hidden = true; }, 2200);
}

function readFragment() {
  const id = location.hash.slice(1);
  if (byId.has(id)) {
    if (history.state?.hub) switchHub(history.state.hub);
    if (section === 'library') figurePager.reveal(byId.get(id));
    if (section === 'palettes') resourcePager.reveal(byId.get(id));
    openFigure(id, history.state?.figure === id ? history.state.view : 'reference');
  } else if (assetsById.has(id)) {
    const tab = assetsById.get(id).kind === 'template' ? 'templates' : 'components';
    if (section !== tab) switchHub(tab);
    resourcePager.reveal(assetsById.get(id));
    openAsset(id);
  } else {
    const closing = modal.open;
    if (closing) modal.close();
    if (Object.hasOwn(hubs,id)) switchHub(id, !closing);
    else switchHub('library');
  }
}

function downloadBlob(blob, name) {
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);
  a.download=name;
  document.body.append(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),5000);
}

// Cross-origin links ignore the download attribute. Keep the caption-based name via a CORS GET.
async function mirrorDownload(link) {
  if (link.getAttribute('aria-busy')==='true') return;
  link.setAttribute('aria-busy','true');
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),20000);
  try {
    const response=await fetch(link.href,{credentials:'omit',signal:controller.signal});
    if (!response.ok || response.headers.get('content-type')?.includes('text/html')) throw Error();
    const blob=await response.blob();
    if (!blob.size) throw Error();
    downloadBlob(blob,link.download);
  } catch {
    const local=document.createElement('a');
    local.href=link.dataset.local;
    local.download=link.download;
    document.body.append(local); local.click(); local.remove();
  } finally {
    clearTimeout(timer);
    link.removeAttribute('aria-busy');
  }
}

let offlineReady;
function localDownload(link) {
  if (!offlineReady) {
    offlineReady = new Promise((resolve,reject) => {
      const script = document.createElement('script');
      script.src = 'assets/offline.js';
      script.onload = resolve;
      script.onerror = reject;
      document.head.append(script);
    });
  }
  offlineReady.then(() => {
    const path = link.getAttribute('href');
    const raw = atob(window.HUB_OFFLINE[path]);
    const bytes = Uint8Array.from(raw,c=>c.charCodeAt(0));
    downloadBlob(new Blob([bytes],{type:'application/octet-stream'}),link.download);
  }).catch(()=>{
    offlineReady = null;
    const notice = get('notice');
    (modal.open ? modal : document.body).append(notice);
    notice.hidden = false;
    notice.textContent = '离线下载索引不可用。可直接打开文件夹中的 ' + link.getAttribute('href');
  });
}

document.addEventListener('click', event => {
  const link = event.target.closest('a[download]');
  if (link?.dataset.local && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
    event.preventDefault();
    mirrorDownload(link);
    return;
  }
  if (location.protocol==='file:' && link && /\.(drawio|svg)$/i.test(link.getAttribute('href'))) {
    event.preventDefault();
    localDownload(link);
    return;
  }
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.type !== undefined) {
    activeType = button.dataset.type;
    render();
  }
  if (byId.has(button.dataset.open)) {
    const id = button.dataset.open;
    const view = button.dataset.initialView || 'reference';
    history.pushState({ figure: id, view, hub:section }, '', '#' + id);
    openFigure(id, view);
  }
  if (button.id==='compare-pair') {
    const current=get('comparison').dataset.viewKey;
    switchView(current==='reference' ? 'ppt' : current, get('paired').hidden);
  }
  if (button.dataset.view) switchView(button.dataset.view,button.dataset.view!=='reference' && !get('paired').hidden);
  if (button.dataset.credit) {
    const source = byId.get(button.dataset.credit);
    if (source) copyText(creditText(source, assetsById.get(opened)), '署名');
  }
  if (button.hasAttribute('data-share')) {
    const url = new URL(location.href);
    url.search='';
    url.hash=opened;
    copyText(url.href,'图链接');
  }
  if (button.dataset.asset) {
    const key = 'asset-' + button.dataset.asset;
    history.pushState({figure:key,hub:section}, '', '#' + key);
    openAsset(key);
  }
  if (button.dataset.group !== undefined) {
    prefs[section].group = button.dataset.group;
    renderResources();
  }
  if (button.dataset.swatchFile) savePalette(byId.get(button.dataset.swatchFile));
  if (button.id === 'resource-reset') {
    prefs[section] = {q:'',group:'',near:null};
    resourceQuery.value='';
    renderResources();
    resourceQuery.focus();
  }
  if (button.hasAttribute('data-close')) modal.close();
  if (button.dataset.copy) copyText(button.dataset.copy);
  if (button.id === 'reset') {
    activeType = '';
    query.value = '';
    for (const filter of filters) filter.value = '';
    render();
    focusSearch();
  }
});

modal.addEventListener('close', () => {
  if (modal.open) return;
  if (location.hash === '#' + opened) {
    if (history.state?.figure === opened) history.back();
    else {
      history.replaceState(null, '', '#' + section);
      get('library').scrollIntoView({block:'start'});
    }
  }
  opened = '';
  const notice = get('notice');
  document.body.append(notice);
  notice.hidden = true;
});
window.addEventListener('hashchange', readFragment);
document.addEventListener('keydown', event => {
  if (event.key === '/' && !modal.open && !event.altKey && !event.metaKey && !event.ctrlKey &&
      !event.target.closest('input,select,textarea,[contenteditable]')) {
    event.preventDefault();
    if (section==='library') focusSearch(); else resourceQuery.focus();
  }
});
for (const filter of filters) filter.addEventListener('change', render);
query.addEventListener('input', render);
if (!figures.length) {
  document.querySelectorAll('.feature-button, .finder input, .finder select').forEach(el => el.disabled = true);
}
// Only the public page has the project film. Keep offline and private copies local.
if (get('watch-film')) get('project-link').href = 'https://github.com/492579299Chen/PaperFig-Hub';
else get('project-link').hidden = true;
get('film-title')?.addEventListener('click',()=>{
  const link=get('watch-film');
  if(link && !link.hidden && matchMedia('(max-width:700px)').matches) link.click();
});
const compactSearch=matchMedia('(max-width:950px)');
function adjustPrompt() {
  query.placeholder=compactSearch.matches ? '搜方法、作者或 HEX 色值' : '搜索方法、用途、作者或 HEX 色值';
}
compactSearch.addEventListener('change',adjustPrompt);
adjustPrompt();
const toolbar = get('library');
const filterToggle = get('toggle-filter');
function syncFilters(count, venue, year, palette) {
  const current = [venue,year,palette].filter(Boolean);
  const terms = [query.value.trim(), activeType, ...current].filter(Boolean);
  get('count').textContent = terms.length ? terms.join(' · ') + '  /  ' + count + ' 张' : '全部 ' + count + ' 张';
  get('count').parentElement.classList.toggle('refined', !!terms.length);
  filterToggle.querySelector('b').textContent = current.length;
  filterToggle.querySelector('b').hidden = !current.length;
}
filterToggle.addEventListener('click', () => {
  const panel = get('options');
  panel.hidden = !panel.hidden;
  filterToggle.setAttribute('aria-expanded',String(!panel.hidden));
  if(toolbar.getBoundingClientRect().top<1) toolbar.scrollIntoView({block:'start'});
});
for (const item of document.querySelectorAll('[data-layout]')) {
  item.addEventListener('click', () => {
    document.body.classList.toggle('list-mode',item.dataset.layout === 'list');
    for (const candidate of document.querySelectorAll('[data-layout]')) {
      candidate.setAttribute('aria-pressed',String(item === candidate));
    }
    if (toolbar.getBoundingClientRect().top<1) toolbar.scrollIntoView({block:'start'});
  });
}
function focusSearch(){
  query.focus({preventScroll:true});
  query.scrollIntoView({block:'center'});
}
get('jump-search').addEventListener('click',focusSearch);
get('find-figure').addEventListener('submit',e=>{
  e.preventDefault();
  if (section!=='library') {
    history.pushState(null, '', '#library');
    switchHub('library');
  }
  query.blur();
  toolbar.scrollIntoView({block:'start'});
});
query.addEventListener('input',()=>{
  if (section!=='library') {
    history.replaceState(null,'','#library');
    switchHub('library');
  }
});
if (window.IntersectionObserver) {
  new IntersectionObserver(([entry])=>{
    toolbar.classList.toggle('stuck',!entry.isIntersecting && entry.boundingClientRect.top<0);
  }).observe(get('find-figure'));
} else toolbar.classList.add('stuck');
get('types').addEventListener('click',e=>{
  const button=e.target.closest('button');
  if (!button) return;
  if (get('types').scrollWidth>get('types').clientWidth) {
    get('types').scrollLeft=button.offsetLeft-get('types').clientWidth/2+button.offsetWidth/2;
  }
});

switchHub("library");
render();
readFragment();
