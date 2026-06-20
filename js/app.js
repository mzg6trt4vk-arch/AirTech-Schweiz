/* ============================================================================
   AirTech Schweiz – App-Engine: Routing, Rendering, Rechner, Quiz, Charts
   ========================================================================== */
'use strict';
const $ = (s,r=document)=>r.querySelector(s);
const $$ = (s,r=document)=>Array.from(r.querySelectorAll(s));
const esc = s => String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* KaTeX-Helfer mit Cache (Symbole/Einheiten wiederholen sich oft) */
const _texCache = new Map();
function tex(str, display=false){
  const key=(display?'D':'I')+str;
  let c=_texCache.get(key); if(c!==undefined) return c;
  try { c = katex.renderToString(str, {throwOnError:false, displayMode:display}); }
  catch(e){ c = '<code>'+esc(str)+'</code>'; }
  _texCache.set(key,c); return c;
}
/* Lazy-Slot: rendert KaTeX erst, wenn (fast) sichtbar – beschleunigt grosse Listen */
function texSlot(str, display=false){
  return `<span class="ktx" data-t="${encodeURIComponent(str)}" data-d="${display?1:0}"></span>`;
}
let _katexIO=null;
function renderSlot(el){ if(el.dataset.done) return; el.innerHTML=tex(decodeURIComponent(el.dataset.t), el.dataset.d==='1'); el.dataset.done='1'; }
function hydrateKatex(){
  const slots=$$('.ktx:not([data-done])');
  if(!slots.length) return;
  if(!('IntersectionObserver' in window)){ slots.forEach(renderSlot); return; }
  if(!_katexIO){ _katexIO=new IntersectionObserver((ents,o)=>{ ents.forEach(e=>{ if(e.isIntersecting){ renderSlot(e.target); o.unobserve(e.target); } }); }, {rootMargin:'500px 0px'}); }
  slots.forEach(s=>_katexIO.observe(s));
}

/* Icons (Lucide-Pfade, 24x24) */
const IC = {
  theorie:'M4 19.5A2.5 2.5 0 0 1 6.5 17H20M4 19.5A2.5 2.5 0 0 0 6.5 22H20V2H6.5A2.5 2.5 0 0 0 4 4.5z',
  formeln:'M4 7V4h16v3M9 20h6M12 4v16',
  diagramme:'M3 3v18h18M7 16l4-4 3 3 5-6',
  quiz:'M9 11a3 3 0 1 1 4 2.8c-.6.4-1 .9-1 1.7M12 18h.01M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z',
  rechner:'M4 2h16v20H4zM8 6h8M8 10h2M14 10h2M8 14h2M14 14h2M8 18h8',
  stats:'M12 20v-6M6 20V10M18 20V4',
  sun:'M12 2v2M12 20v2M5 5l1.5 1.5M17.5 17.5L19 19M2 12h2M20 12h2M5 19l1.5-1.5M17.5 6.5L19 5M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
  moon:'M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z',
  heart:'M19 14c1.5-1.5 3-3.3 3-5.5A4.5 4.5 0 0 0 12 5 4.5 4.5 0 0 0 2 8.5c0 2.2 1.5 4 3 5.5l7 7z',
  check:'M20 6 9 17l-5-5', x:'M18 6 6 18M6 6l12 12',
  bulb:'M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2z',
  star:'M12 2l3 7 7 .5-5.5 4.5 2 7L12 17l-6.5 4 2-7L2 9.5 9 9z',
  arrow:'M5 12h14M13 6l6 6-6 6', book:'M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z',
  trophy:'M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M6 4h12v5a6 6 0 0 1-12 0zM12 15v3M8 22h8',
  link:'M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1',
  phone:'M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z',
  mail:'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 7l-10 6L2 7',
  scale:'M12 3v18M7 6h10M5 6l-3 7h6zM19 6l-3 7h6zM3 13a3 3 0 0 0 6 0M15 13a3 3 0 0 0 6 0M8 21h8',
  info:'M12 16v-4M12 8h.01M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z',
};
const icon = (k,cls='w-5 h-5')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${IC[k]||''}"/></svg>`;

const NAV = [
  {id:'theorie', label:'Theorie', icon:'theorie'},
  {id:'formeln', label:'Formeln', icon:'formeln'},
  {id:'diagramme', label:'Diagramme', icon:'diagramme'},
  {id:'quiz', label:'Quiz', icon:'quiz'},
  {id:'rechner', label:'Rechner', icon:'rechner'},
  {id:'ressourcen', label:'Ressourcen', icon:'link'},
  {id:'stats', label:'Stats', icon:'stats'},
];

/* ============================ Layout / Chrome ============================= */
function renderChrome(){
  $('#nav-links').innerHTML = NAV.map(n=>`
    <a href="#/${n.id}" data-nav="${n.id}" class="nav-link group flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors">
      ${icon(n.icon,'w-4 h-4')}<span>${n.label}</span>
    </a>`).join('');
  $('#mobile-nav').innerHTML = NAV.map(n=>`
    <a href="#/${n.id}" data-nav="${n.id}" class="mnav flex flex-col items-center justify-center gap-0.5 py-2 text-[11px] font-medium transition-colors flex-1">
      ${icon(n.icon,'w-5 h-5')}<span>${n.label}</span>
    </a>`).join('');
  updateThemeBtn(); updateHeartsBadge();
}
function updateThemeBtn(){
  $('#theme-btn').innerHTML = icon(effectiveTheme()==='dark'?'sun':'moon','w-5 h-5');
}
function updateHeartsBadge(){
  const h = hearts();
  $('#hearts-badge').innerHTML = `<span class="text-rose-500">${icon('heart','w-4 h-4')}</span><span class="tabular-nums font-semibold">${h}</span>`;
}
function setActiveNav(section){
  $$('[data-nav]').forEach(a=>{
    const on = a.getAttribute('data-nav')===section;
    a.classList.toggle('active', on);
  });
}

/* ============================== Block-Renderer ============================ */
function blockHTML(b){
  switch(b.t){
    case 'h': return `<h3 class="t-sub">${esc(b.text)}</h3>`;
    case 'p': return `<p class="t-body">${b.html}</p>`;
    case 'list': return `<ul class="t-list">${b.items.map(i=>`<li>${i}</li>`).join('')}</ul>`;
    case 'olist': return `<ol class="t-list list-decimal">${b.items.map(i=>`<li>${i}</li>`).join('')}</ol>`;
    case 'callout': return calloutHTML(b);
    case 'formula': return formulaCardHTML(FORMULA_BY_ID[b.id], true);
    case 'table': return tableHTML(TABLES[b.key]);
    case 'svg': return svgHTML(b.key);
    case 'img': return imgHTML(b);
    case 'gallery': return galleryHTML(b);
    case 'kv': return kvHTML(b);
    case 'cards': return `<div class="grid sm:grid-cols-2 gap-3 my-4">${b.items.map(c=>`
        <div class="rounded-xl border border-token bg-soft p-4">
          <div class="font-semibold text-strong mb-1">${c.title}</div>
          <div class="text-sm text-muted leading-relaxed">${c.html}</div>
        </div>`).join('')}</div>`;
    default: return '';
  }
}
function calloutHTML(b){
  const map={info:['brand','book'],warn:['amber','bulb'],fix:['violet','star']};
  const [c,ic]=map[b.kind]||map.info;
  return `<div class="callout callout-${c} my-4">
    <div class="flex items-center gap-2 font-semibold mb-1">${icon(ic,'w-4 h-4')}${esc(b.title)}</div>
    <div class="text-sm leading-relaxed">${b.html}</div></div>`;
}
function tableHTML(tb){
  if(!tb) return '';
  return `<figure class="my-4 overflow-x-auto rounded-xl border border-token">
    <figcaption class="px-4 py-2 text-sm font-semibold text-strong bg-soft border-b border-token flex items-center justify-between">
      <span>${esc(tb.title)}</span>${tb.kap?`<span class="text-xs text-muted font-normal">GrD Kap. ${tb.kap}</span>`:''}</figcaption>
    <table class="w-full text-sm"><thead><tr>${tb.headers.map(h=>`<th class="px-3 py-2 text-left font-semibold text-muted whitespace-nowrap">${esc(h)}</th>`).join('')}</tr></thead>
    <tbody>${tb.rows.map(r=>`<tr class="border-t border-token">${r.map(c=>`<td class="px-3 py-2 align-top">${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></figure>`;
}
function svgHTML(key){
  const legend = SVG[key+'_legend'];
  return `<figure class="my-4 rounded-xl border border-token bg-soft p-4 text-strong">
    ${SVG[key]||''}
    ${legend?`<figcaption class="mt-3 text-xs text-muted leading-relaxed border-t border-token pt-3"><b>Legende:</b> ${esc(legend)}</figcaption>`:''}</figure>`;
}
function imgHTML(b){
  return `<figure class="my-4 rounded-xl border border-token overflow-hidden">
    ${b.title?`<figcaption class="px-4 py-2 text-sm font-semibold text-strong bg-soft border-b border-token flex items-center justify-between">
      <span>${esc(b.title)}</span><span class="text-xs text-muted font-normal">GrD${b.kap?' Kap. '+esc(b.kap):''} · Abbildung</span></figcaption>`:''}
    <div class="fig-canvas"><img src="${esc(b.src)}" alt="${esc(b.title||'Abbildung aus GrD')}" loading="lazy" class="w-full h-auto"></div>
    ${b.legend?`<figcaption class="px-4 py-3 text-xs text-muted leading-relaxed border-t border-token bg-card"><b>Legende:</b> ${b.legend}</figcaption>`:''}</figure>`;
}
function galleryHTML(b){
  return `<div class="my-4">${b.title?`<h3 class="t-sub">${esc(b.title)}</h3>`:''}
    <div class="grid sm:grid-cols-2 gap-3">${b.items.map(it=>`
      <figure class="rounded-xl border border-token overflow-hidden">
        <div class="fig-canvas"><img src="${esc(it.src)}" alt="${esc(it.cap||'')}" loading="lazy" class="w-full h-auto"></div>
        <figcaption class="px-3 py-2 text-xs text-muted border-t border-token bg-card">${it.cap||''}</figcaption>
      </figure>`).join('')}</div></div>`;
}
function kvHTML(b){
  return `<div class="my-4 rounded-xl border border-token overflow-hidden">
    ${b.title?`<div class="px-4 py-2 text-sm font-semibold text-strong bg-soft border-b border-token">${esc(b.title)}</div>`:''}
    <dl>${b.rows.map((r,i)=>`<div class="flex gap-3 px-4 py-2 ${i?'border-t border-token':''}">
      <dt class="font-medium text-strong w-2/5 shrink-0">${r[0]}</dt><dd class="text-muted text-sm">${r[1]}</dd></div>`).join('')}</dl></div>`;
}

/* Legende: Symbole als KaTeX (gleich wie in der Formel), abgeleitet aus den
   Variablen (result + inputs) -> Bezug Formel ↔ Legende sofort sichtbar.
   Zusätzliche Hinweise aus f.legend werden als Notiz angehängt. */
const LEG_NOTE_KEYS = ['Hinweis','Grenze','Ziel','Standard','Merksatz','Bernoulli','Achtung','Norm','Tipp'];
function formulaLegendHTML(f){
  const rows = [];
  if(f.result) rows.push([f.result.sym, f.result.label, f.result.unit]);
  (f.inputs||[]).forEach(i => rows.push([i.sym, i.label, i.unit]));
  const grid = rows.map(([s,l,u])=>`<div class="leg-row">
      <span class="leg-sym">${texSlot(s)}</span>
      <span class="leg-lbl">${esc(l)}${u&&u!=='–'?` <span class="leg-unit">[${esc(u)}]</span>`:''}</span></div>`).join('');
  const notes = (f.legend||[]).filter(e=>LEG_NOTE_KEYS.includes(e[0]))
      .map(([k,v])=>`<div class="leg-note"><b>${esc(k)}:</b> ${esc(v)}</div>`).join('');
  return `<div class="leg-grid">${grid}</div>${notes}`;
}

/* Formelkarte (für Theorie & Formeln) */
function formulaCardHTML(f, compact=false){
  if(!f) return '';
  return `<div class="formula-card my-4 rounded-xl border border-token bg-soft overflow-hidden">
    <div class="flex items-center justify-between gap-2 px-4 py-2 border-b border-token bg-card">
      <span class="font-semibold text-strong text-sm">${esc(f.name)}</span>
      <span class="text-[11px] text-muted whitespace-nowrap">GrD ${esc(f.kap)}</span>
    </div>
    <div class="p-4 space-y-3">
      <div class="katex-display-wrap overflow-x-auto">${texSlot(f.tex,true)}</div>
      <div class="text-xs text-muted flex items-center gap-2 flex-wrap"><span class="chip">Einheitengleichung</span><span class="overflow-x-auto">${texSlot(f.einheit,false)}</span></div>
      ${formulaLegendHTML(f)}
      <a href="#/rechner?f=${f.id}" class="inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline">${icon('rechner','w-3.5 h-3.5')} Im Rechner öffnen</a>
    </div></div>`;
}

/* ================================ STARTSEITE ============================== */
function viewStart(){
  setActiveNav('');
  const AC = AIR_COLORS;
  const air = ['ODA','SUP','ETA','EHA','RCA'].map(k=>`<span class="home-air"><span class="dot" style="background:${AC[k].color}"></span>${k} · ${AC[k].de}</span>`).join('');
  const streams = Array.from({length:6}, (_,i)=>{
    const y=40+i*40; const d=(2.2+i*0.25).toFixed(2);
    return `<path class="air-stream" d="M-20,${y} C200,${y-26} 440,${y+26} 680,${y-14} S1100,${y+18} 1300,${y}" stroke="${i%2?'#67e8f9':'#34d399'}" stroke-width="${i%2?2:1.5}" style="animation-duration:${d}s;animation-delay:${(i*0.2).toFixed(2)}s"/>`;
  }).join('');
  const tiles = [
    {id:'theorie', icon:'theorie', label:'Theorie', desc:'Der Masterbereich – strukturierte Lerneinheiten mit allen Inhalten, Formeln und Abbildungen.', tag:'29 Kapitel', accent:'#0891b2', big:true},
    {id:'formeln', icon:'formeln', label:'Formeln', desc:'Alle Formeln mit Einheitengleichung, Legende und Quelle.', tag:FORMULAS.length+' Formeln', accent:'#8b5cf6', wide:true},
    {id:'rechner', icon:'rechner', label:'Rechner', desc:'Sofort rechnen, Einheiten klar.', tag:FORMULAS.length+'×', accent:'#10b981'},
    {id:'quiz', icon:'quiz', label:'Quiz', desc:'Lernkontrolle mit Herzen.', tag:QUIZ.length+' Fragen', accent:'#f59e0b'},
    {id:'diagramme', icon:'diagramme', label:'Diagramme', desc:'Interaktive Diagramme und Original-GrD-Abbildungen mit Legenden.', tag:'interaktiv', accent:'#3b82f6', wide:true},
    {id:'ressourcen', icon:'link', label:'Ressourcen', desc:'Web-Tools und Lieferantenkontakte aus der Praxis.', tag:'Tools & Kontakte', accent:'#ea580c', wide:true},
  ];
  const html = `<div class="home">
  <section class="home-hero">
    <div class="home-hero-bg"><svg viewBox="0 0 1280 320" preserveAspectRatio="xMidYMid slice" class="w-full h-full">${streams}</svg></div>
    <div class="home-hero-inner">
      <span class="home-badge">${icon('book','w-3.5 h-3.5')} Gebäudetechnikplaner Lüftung EFZ · Schweiz</span>
      <h1 class="home-title">Bestehe deine <span class="grad">Abschluss&shy;prüfung</span> in der Lüftung.</h1>
      <p class="home-sub">Theorie, Formeln, Rechner, Diagramme und Quiz – 1:1 aus der Formelsammlung aufgebaut. Lerne strukturiert, rechne sicher, prüfe dein Wissen.</p>
      <div class="home-cta">
        <a href="#/theorie" class="home-btn home-btn-primary">${icon('book','w-4 h-4')} Jetzt lernen</a>
        <a href="#/quiz" class="home-btn home-btn-ghost">${icon('quiz','w-4 h-4')} Quiz starten</a>
      </div>
      <div class="home-airbar">${air}</div>
    </div>
  </section>

  <div class="home-stats">
    <div class="home-stat"><div class="n">29</div><div class="l">Kapitel</div></div>
    <div class="home-stat"><div class="n">${FORMULAS.length}</div><div class="l">Formeln & Rechner</div></div>
    <div class="home-stat"><div class="n">${QUIZ.length}</div><div class="l">Quizfragen</div></div>
    <div class="home-stat"><div class="n">53</div><div class="l">Abbildungen</div></div>
  </div>

  <div class="home-bento">
    ${tiles.map(t=>`<a href="#/${t.id}" class="bento ${t.big?'big':t.wide?'wide':''}" style="--accent:${t.accent}">
      <span class="bento-tag">${esc(t.tag)}</span>
      <span class="bento-ico">${icon(t.icon,'w-6 h-6')}</span>
      <div class="bento-name">${t.label}</div>
      <div class="bento-desc">${t.desc}</div>
      <span class="bento-go">Öffnen ${icon('arrow','w-3.5 h-3.5')}</span>
      ${t.big?`<div class="bento-illu">${SVG.lueftungsarten?'':''}<svg viewBox="0 0 24 24" width="180" height="180" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M3 8h11a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h9a2.5 2.5 0 1 1-2.5 2.5"/></svg></div>`:''}
    </a>`).join('')}
  </div>

  <div class="home-feat">
    <div class="rounded-xl border border-token bg-soft p-5">
      <div class="flex items-center gap-2 font-semibold text-strong mb-2">${icon('star','w-5 h-5 text-amber-500')} Dein Fortschritt</div>
      <div class="progress mb-2"><div class="progress-bar" style="width:${theoryProgress()}%"></div></div>
      <div class="text-sm text-muted">${STATE.theoryRead.length} / ${ALL_CHAPTERS.length} Kapitel gelesen · <a href="#/stats" class="text-brand hover:underline">Statistik ansehen</a></div>
    </div>
    <div class="rounded-xl border border-token bg-soft p-5">
      <div class="flex items-center gap-2 font-semibold text-strong mb-2">${icon('bulb','w-5 h-5 text-brand')} Formel des Tages</div>
      ${formelDesTages()}
    </div>
  </div>
  </div>`;
  setMain(html);
}
function formelDesTages(){
  const d=new Date(); const idx=(d.getFullYear()*1000 + (d.getMonth()+1)*40 + d.getDate()) % FORMULAS.length;
  const f=FORMULAS[idx];
  return `<div class="katex-mini overflow-x-auto">${tex(f.tex,true)}</div>
    <div class="text-sm text-muted mt-1">${esc(f.name)} · <a href="#/rechner?f=${f.id}" class="text-brand hover:underline">im Rechner öffnen</a></div>`;
}

/* ================================ THEORIE ================================= */
function viewTheorie(){
  setActiveNav('theorie');
  const prog = theoryProgress();
  const html = `
  <div class="mb-8">
    <div class="flex items-center gap-2 text-xs font-semibold text-brand uppercase tracking-wide mb-2">${icon('book','w-4 h-4')} Masterbereich</div>
    <h1 class="t-title">Theorie</h1>
    <p class="t-lead">Der Theorie-Bereich ist die <b>einzige Inhaltsquelle</b> der Plattform. Alle Formeln, Rechner und Quizfragen greifen ausschliesslich auf diese Lerneinheiten zu — aufgebaut 1:1 aus der Formelsammlung (Grundstein).</p>
    <div class="mt-5 rounded-xl border border-token bg-soft p-4">
      <div class="flex items-center justify-between text-sm mb-2"><span class="font-semibold text-strong">Lernfortschritt</span><span class="text-muted">${STATE.theoryRead.length} / ${ALL_CHAPTERS.length} Kapitel</span></div>
      <div class="progress"><div class="progress-bar" style="width:${prog}%"></div></div>
    </div>
  </div>
  ${THEORIE.map(teil=>`
    <section class="mb-8">
      <div class="mb-3"><h2 class="t-part">${esc(teil.title)}</h2><p class="text-sm text-muted">${esc(teil.subtitle)}</p></div>
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        ${teil.chapters.map(c=>{
          const read = STATE.theoryRead.includes(c.id);
          return `<a href="#/theorie/${c.id}" class="card-link group">
            <div class="flex items-start justify-between gap-2">
              <span class="chip-nr">${esc(c.nr)}</span>
              ${read?`<span class="text-emerald-500" title="gelesen">${icon('check','w-4 h-4')}</span>`:''}
            </div>
            <div class="font-semibold text-strong mt-2 group-hover:text-brand transition-colors">${esc(c.title)}</div>
            <div class="mt-2 text-xs text-brand font-medium inline-flex items-center gap-1">Lernen ${icon('arrow','w-3.5 h-3.5')}</div>
          </a>`;
        }).join('')}
      </div>
    </section>`).join('')}`;
  setMain(html);
}

function viewChapter(id){
  setActiveNav('theorie');
  const c = ALL_CHAPTERS.find(x=>x.id===id);
  if(!c){ viewTheorie(); return; }
  const idx = ALL_CHAPTERS.findIndex(x=>x.id===id);
  const prev = ALL_CHAPTERS[idx-1], next = ALL_CHAPTERS[idx+1];
  const newBadge = !STATE.theoryRead.includes(id);
  markChapterRead(id);
  const html = `
  <a href="#/theorie" class="text-sm text-muted hover:text-brand inline-flex items-center gap-1 mb-4">${icon('arrow','w-4 h-4 rotate-180')} Zur Übersicht</a>
  <div class="mb-6"><div class="text-xs font-semibold text-brand uppercase tracking-wide mb-1">${esc(c.teilTitle)} · Kap. ${esc(c.nr)}</div>
    <h1 class="t-title">${esc(c.title)}</h1></div>
  <article class="prose-airtech">${c.blocks.map(blockHTML).join('')}</article>
  <div class="mt-8 flex items-center justify-between gap-3 border-t border-token pt-5">
    ${prev?`<a href="#/theorie/${prev.id}" class="btn-ghost">${icon('arrow','w-4 h-4 rotate-180')} ${esc(prev.title)}</a>`:'<span></span>'}
    ${next?`<a href="#/theorie/${next.id}" class="btn-primary">${esc(next.title)} ${icon('arrow','w-4 h-4')}</a>`:`<a href="#/quiz" class="btn-primary">Quiz starten ${icon('arrow','w-4 h-4')}</a>`}
  </div>`;
  setMain(html);
  if(newBadge) toast(`Abzeichen erhalten: „${c.title}" gelesen!`, 'star');
  updateHeartsBadge();
}

/* ================================ FORMELN ================================= */
function viewFormeln(){
  setActiveNav('formeln');
  const groups = {};
  FORMULAS.forEach(f=>{(groups[f.group]=groups[f.group]||[]).push(f);});
  const html = `
  <div class="mb-6"><h1 class="t-title">Formeln</h1>
    <p class="t-lead">Alle Formeln aus dem Theorie-Masterbereich – mit Legende, Einheitengleichung und Quelle (GrD). Suche oder springe direkt in den Rechner.</p>
    <input id="formel-search" type="search" placeholder="Formel suchen (z.B. Ventilator, Druckverlust, COP)…" class="search-input mt-4">
  </div>
  <div id="formel-list">
  ${Object.keys(groups).map(g=>`
    <section class="formel-group mb-6" data-group="${esc(g)}">
      <h2 class="t-part mb-3">${esc(g)}</h2>
      <div class="grid lg:grid-cols-2 gap-4">${groups[g].map(f=>formulaCardHTML(f)).join('')}</div>
    </section>`).join('')}
  </div>`;
  setMain(html);
  $('#formel-search').addEventListener('input', e=>{
    const q = e.target.value.toLowerCase().trim();
    $$('#formel-list .formula-card').forEach(card=>{
      const t = card.textContent.toLowerCase();
      card.style.display = !q || t.includes(q) ? '' : 'none';
    });
    $$('#formel-list .formel-group').forEach(sec=>{
      const any = $$('.formula-card',sec).some(c=>c.style.display!=='none');
      sec.style.display = any?'':'none';
    });
  });
}

/* ================================ RECHNER ================================= */
function viewRechner(params){
  setActiveNav('rechner');
  const groups = {};
  FORMULAS.forEach(f=>{(groups[f.group]=groups[f.group]||[]).push(f);});
  const html = `
  <div class="mb-6"><h1 class="t-title">Rechner</h1>
    <p class="t-lead">Interaktive Rechner zu allen Formeln. Feste Kennwerte (z.B. ρ_L = 1.12, c_L = 1.006) sind gemäss GrD <b>nicht änderbar</b>. Einheiten sind klar ausgewiesen.</p>
    <input id="calc-search" type="search" placeholder="Rechner suchen…" class="search-input mt-4">
  </div>
  <div id="calc-list">
  ${Object.keys(groups).map(g=>`
    <section class="calc-group mb-6" data-group="${esc(g)}">
      <h2 class="t-part mb-3">${esc(g)}</h2>
      <div class="grid lg:grid-cols-2 gap-4">${groups[g].map(calcCardHTML).join('')}</div>
    </section>`).join('')}
  </div>`;
  setMain(html);
  FORMULAS.forEach(wireCalc);
  $('#calc-search').addEventListener('input', e=>{
    const q=e.target.value.toLowerCase().trim();
    $$('#calc-list .calc-card').forEach(card=>{ card.style.display = !q||card.textContent.toLowerCase().includes(q)?'':'none'; });
    $$('#calc-list .calc-group').forEach(sec=>{ sec.style.display = $$('.calc-card',sec).some(c=>c.style.display!=='none')?'':'none'; });
  });
  if(params && params.f){
    const card = $('#calc-'+params.f);
    if(card){ card.scrollIntoView({behavior:'smooth',block:'center'}); card.classList.add('ring-highlight'); setTimeout(()=>card.classList.remove('ring-highlight'),2000); }
  }
}
function calcCardHTML(f){
  const inputs = f.inputs.map(inp=>{
    const val = inp.fixed ? inp.value : (inp.default ?? '');
    return `<label class="calc-field ${inp.fixed?'is-fixed':''}">
      <span class="calc-label">${texSlot(inp.sym)} <span class="text-muted font-normal">${esc(inp.label)}</span></span>
      <span class="calc-inputwrap">
        <input type="number" step="any" data-key="${inp.key}" value="${val}" ${inp.fixed?'disabled':''} class="calc-input">
        <span class="calc-unit">${esc(inp.unit)}</span>
      </span>
      ${inp.fixed?'<span class="calc-fixedtag">fix</span>':''}
    </label>`;
  }).join('');
  return `<div class="calc-card rounded-xl border border-token bg-soft overflow-hidden" id="calc-${f.id}">
    <div class="flex items-center justify-between gap-2 px-4 py-2.5 border-b border-token bg-card">
      <span class="font-semibold text-strong text-sm">${esc(f.name)}</span><span class="text-[11px] text-muted">GrD ${esc(f.kap)}</span></div>
    <div class="p-4">
      <div class="katex-mini overflow-x-auto mb-3 text-muted">${texSlot(f.tex,true)}</div>
      <div class="space-y-2">${inputs}</div>
      <button class="btn-primary w-full mt-4" data-calc="${f.id}">${icon('rechner','w-4 h-4')} Berechnen</button>
      <div class="calc-result mt-3 hidden" data-result="${f.id}"></div>
    </div></div>`;
}
function wireCalc(f){
  const card = $('#calc-'+f.id); if(!card) return;
  const btn = $('[data-calc="'+f.id+'"]', card);
  const out = $('[data-result="'+f.id+'"]', card);
  const run = ()=>{
    const v={};
    f.inputs.forEach(inp=>{ v[inp.key] = inp.fixed ? inp.value : parseFloat($('[data-key="'+inp.key+'"]',card).value); });
    const bad = f.inputs.some(inp=>!inp.fixed && (isNaN(v[inp.key])));
    if(bad){ out.classList.remove('hidden'); out.innerHTML=`<div class="text-amber-600 text-sm">Bitte alle Felder ausfüllen.</div>`; return; }
    let r;
    try { r = f.solve(v); } catch(e){ r = NaN; }
    const val = (!isFinite(r)) ? '—' : (Math.abs(r)>=1000? r.toFixed(1): Math.abs(r)>=1? r.toFixed(2): r.toPrecision(3));
    out.classList.remove('hidden');
    out.innerHTML = `<div class="result-box"><span class="text-sm text-muted">${tex(f.result.sym)} ${esc(f.result.label)} =</span>
      <span class="result-val">${esc(val)}</span><span class="result-unit">${esc(f.result.unit)}</span></div>`;
    STATE.stats.calcRuns++; saveState();
  };
  btn.addEventListener('click', run);
  $$('.calc-input', card).forEach(i=>i.addEventListener('keydown',e=>{ if(e.key==='Enter') run(); }));
}

/* ================================== QUIZ ================================== */
let QZ = null;
function viewQuiz(){
  setActiveNav('quiz');
  QZ = null;
  const topics = {};
  QUIZ.forEach(q=>{(topics[q.chap]=topics[q.chap]||[]).push(q);});
  const chapTitle = id => (ALL_CHAPTERS.find(c=>c.id===id)||{}).title || id;
  const html = `
  <div class="mb-6 flex items-start justify-between gap-4 flex-wrap">
    <div><h1 class="t-title">Quiz</h1>
      <p class="t-lead">Lernkontrolle zum Theorie-Bereich. Du hast <b>5 Herzen pro Tag</b>. Ein Hinweis oder eine Spezialfähigkeit kostet je 1 Herz.</p></div>
    <div class="hearts-row">${heartsRowHTML()}</div>
  </div>
  <div class="rounded-xl border border-token bg-soft p-5 mb-6">
    <div class="flex items-center gap-2 font-semibold text-strong mb-3">${icon('trophy','w-5 h-5 text-amber-500')} Prüfungsmodus</div>
    <p class="text-sm text-muted mb-4">Gemischte Fragen aus allen Themen – wie an der Abschlussprüfung Gebäudetechnikplaner Lüftung EFZ.</p>
    <button class="btn-primary" data-start="ALL">10 gemischte Fragen starten ${icon('arrow','w-4 h-4')}</button>
  </div>
  <h2 class="t-part mb-3">Nach Thema üben</h2>
  <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
    ${Object.keys(topics).map(t=>{
      const passed = STATE.quizPassed.includes(t);
      return `<button class="card-link text-left" data-start="${t}">
        <div class="flex items-center justify-between"><span class="font-semibold text-strong">${esc(chapTitle(t))}</span>
        ${passed?`<span class="text-amber-500" title="bestanden">${icon('star','w-4 h-4')}</span>`:''}</div>
        <div class="text-xs text-muted mt-1">${topics[t].length} Fragen</div></button>`;
    }).join('')}
  </div>`;
  setMain(html);
  $$('[data-start]').forEach(b=>b.addEventListener('click',()=>startQuiz(b.getAttribute('data-start'))));
}
function heartsRowHTML(){
  const h=hearts(); let s='';
  for(let i=0;i<5;i++) s+=`<span class="${i<h?'text-rose-500':'text-token opacity-30'}">${icon('heart','w-6 h-6')}</span>`;
  return s+`<span class="ml-2 text-sm text-muted self-center">heute</span>`;
}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}

function startQuiz(topic){
  if(hearts()<=0){ toast('Keine Herzen mehr – komm morgen wieder!','heart'); }
  let pool = topic==='ALL'? shuffle(QUIZ).slice(0,10) : shuffle(QUIZ.filter(q=>q.chap===topic));
  QZ = { topic, list:pool, i:0, correct:0, hidden:[], used:{} };
  renderQuestion();
}
function renderQuestion(){
  setActiveNav('quiz');
  const q = QZ.list[QZ.i];
  if(!q){ return renderQuizResult(); }
  const n = QZ.i+1, total = QZ.list.length;
  let body='';
  if(q.kind==='mc'){
    body = `<div class="grid gap-2 mt-4" id="qz-options">
      ${q.options.map((o,idx)=>`<button class="qz-opt" data-idx="${idx}" ${QZ.hidden.includes(idx)?'data-hidden="1"':''}>
        <span class="qz-letter">${String.fromCharCode(65+idx)}</span><span>${esc(o)}</span></button>`).join('')}</div>`;
  } else {
    body = `<div class="mt-4 flex items-end gap-2 max-w-sm">
      <label class="flex-1"><span class="calc-label">Antwort</span>
        <span class="calc-inputwrap"><input id="qz-input" type="number" step="any" class="calc-input" placeholder="Wert eingeben"><span class="calc-unit">${esc(q.unit||'')}</span></span></label>
      <button class="btn-primary" id="qz-check">Prüfen</button></div>`;
  }
  const html = `
  <div class="flex items-center justify-between gap-3 mb-4">
    <div class="text-sm text-muted">Frage ${n} / ${total}</div>
    <div class="flex items-center gap-1">${heartsRowHTML()}</div>
  </div>
  <div class="progress mb-6"><div class="progress-bar" style="width:${Math.round(100*(QZ.i)/total)}%"></div></div>
  <div class="rounded-xl border border-token bg-soft p-5">
    <div class="text-lg font-semibold text-strong leading-snug">${esc(q.q)}</div>
    ${body}
    <div id="qz-feedback" class="mt-4 hidden"></div>
    <div class="mt-5 flex flex-wrap gap-2 items-center">
      <button class="btn-ghost text-xs" id="ab-hint">${icon('bulb','w-4 h-4')} Hinweis (−1 ♥)</button>
      ${q.kind==='mc'?`<button class="btn-ghost text-xs" id="ab-5050">50 / 50 (−1 ♥)</button>
      <button class="btn-ghost text-xs" id="ab-likely">Wahrscheinliche Antwort (−1 ♥)</button>`:''}
    </div>
  </div>`;
  setMain(html);
  if(q.kind==='mc'){
    $$('.qz-opt').forEach(b=>{
      if(b.getAttribute('data-hidden')) b.classList.add('opacity-30','pointer-events-none');
      b.addEventListener('click',()=>answerMC(parseInt(b.getAttribute('data-idx'))));
    });
  } else {
    $('#qz-check').addEventListener('click',answerInput);
    $('#qz-input').addEventListener('keydown',e=>{if(e.key==='Enter')answerInput();});
  }
  $('#ab-hint').addEventListener('click',abilityHint);
  if(q.kind==='mc'){ $('#ab-5050').addEventListener('click',ability5050); $('#ab-likely').addEventListener('click',abilityLikely); }
  updateHeartsBadge();
}
function abilityHint(){
  const q=QZ.list[QZ.i];
  if(QZ.used['hint']) return showAbility(q.explain||'Denke an die Definition aus der Theorie.');
  if(!spendHeart()){ toast('Keine Herzen mehr!','heart'); return; }
  QZ.used['hint']=1; updateHeartsBadge(); refreshHearts();
  showAbility(q.explain || 'Schau dir das passende Kapitel im Theorie-Bereich an.');
}
function showAbility(txt){
  const fb=$('#qz-feedback'); fb.classList.remove('hidden');
  fb.innerHTML = `<div class="callout callout-amber"><div class="flex items-center gap-2 font-semibold mb-1">${icon('bulb','w-4 h-4')} Hinweis</div><div class="text-sm">${esc(txt)}</div></div>`;
}
function ability5050(){
  const q=QZ.list[QZ.i]; if(q.kind!=='mc'||QZ.used['5050'])return;
  if(!spendHeart()){toast('Keine Herzen mehr!','heart');return;}
  QZ.used['5050']=1;
  const wrong = q.options.map((_,i)=>i).filter(i=>i!==q.answer);
  shuffle(wrong).slice(0,2).forEach(i=>{ QZ.hidden.push(i); const b=$(`.qz-opt[data-idx="${i}"]`); if(b)b.classList.add('opacity-30','pointer-events-none'); });
  updateHeartsBadge(); refreshHearts();
}
function abilityLikely(){
  const q=QZ.list[QZ.i]; if(q.kind!=='mc'||QZ.used['likely'])return;
  if(!spendHeart()){toast('Keine Herzen mehr!','heart');return;}
  QZ.used['likely']=1;
  // markiere die wahrscheinliche (richtige) Antwort dezent
  const b=$(`.qz-opt[data-idx="${q.answer}"]`); if(b)b.classList.add('qz-likely');
  updateHeartsBadge(); refreshHearts();
  showAbility('Die hervorgehobene Antwort ist mit hoher Wahrscheinlichkeit korrekt.');
}
function refreshHearts(){ const r=$('.hearts-row'); $$('#qz-feedback'); $$('.progress'); const rows=$$('.flex.items-center.gap-1'); }
function answerMC(idx){
  const q=QZ.list[QZ.i];
  const correct = idx===q.answer;
  finishQuestion(correct, q, idx);
}
function answerInput(){
  const q=QZ.list[QZ.i];
  const val=parseFloat($('#qz-input').value);
  if(isNaN(val)){ toast('Bitte einen Wert eingeben.','x'); return; }
  const tol = (q.tol||2)/100;
  const correct = Math.abs(val-q.answer) <= Math.abs(q.answer)*tol + 1e-9;
  finishQuestion(correct, q, val);
}
function finishQuestion(correct, q, given){
  recordQuiz(correct); if(correct) QZ.correct++;
  $$('.qz-opt').forEach(b=>b.classList.add('pointer-events-none'));
  if(q.kind==='mc'){
    $(`.qz-opt[data-idx="${q.answer}"]`)?.classList.add('qz-correct');
    if(!correct){ $(`.qz-opt[data-idx="${given}"]`)?.classList.add('qz-wrong'); }
  }
  const fb=$('#qz-feedback'); fb.classList.remove('hidden');
  const ansTxt = q.kind==='mc'? q.options[q.answer] : (q.answer+' '+(q.unit||''));
  fb.innerHTML = `<div class="callout ${correct?'callout-emerald':'callout-rose'}">
    <div class="flex items-center gap-2 font-semibold mb-1">${icon(correct?'check':'x','w-4 h-4')} ${correct?'Richtig!':'Leider falsch'}</div>
    ${!correct?`<div class="text-sm mb-1">Korrekte Antwort: <b>${esc(ansTxt)}</b></div>`:''}
    <div class="text-sm">${esc(q.explain||'')}</div></div>
    <button class="btn-primary mt-4" id="qz-next">${QZ.i+1<QZ.list.length?'Nächste Frage':'Auswertung'} ${icon('arrow','w-4 h-4')}</button>`;
  $('#qz-next').addEventListener('click',()=>{ QZ.i++; QZ.hidden=[]; QZ.used={}; renderQuestion(); });
  fb.scrollIntoView({behavior:'smooth',block:'nearest'});
}
function renderQuizResult(){
  const total=QZ.list.length, pct=Math.round(100*QZ.correct/total);
  const pass = pct>=70;
  if(pass && QZ.topic!=='ALL') passQuizTopic(QZ.topic);
  const msg = pct===100?'Perfekt! Alle Fragen richtig — Prüfungsreif!':pass?'Bestanden! Weiter so.':'Noch nicht bestanden — wiederhole das Thema im Theorie-Bereich.';
  const html=`
  <div class="text-center max-w-lg mx-auto py-8">
    <div class="mx-auto w-20 h-20 rounded-full grid place-items-center ${pass?'bg-emerald-500/15 text-emerald-500':'bg-rose-500/15 text-rose-500'} mb-4">${icon(pass?'trophy':'quiz','w-10 h-10')}</div>
    <h1 class="t-title">${pct}% richtig</h1>
    <p class="t-lead">${QZ.correct} von ${total} Fragen korrekt. ${esc(msg)}</p>
    ${pass?`<div class="mt-4 inline-flex items-center gap-2 chip">${icon('star','w-4 h-4 text-amber-500')} ${QZ.topic==='ALL'?'Prüfungsmodus gemeistert':'Themen-Abzeichen erhalten'}</div>`:''}
    <div class="mt-8 flex gap-3 justify-center">
      <button class="btn-ghost" id="qz-again">Nochmal</button>
      <a href="#/quiz" class="btn-primary">Zur Quiz-Übersicht</a></div>
  </div>`;
  setMain(html);
  $('#qz-again').addEventListener('click',()=>startQuiz(QZ.topic));
  if(pass) confettiBurst();
}

/* ================================ DIAGRAMME =============================== */
let CHARTS=[];
function destroyCharts(){ CHARTS.forEach(c=>{try{c.destroy()}catch(e){}}); CHARTS=[]; }
function viewDiagramme(){
  setActiveNav('diagramme');
  const html=`
  <div class="mb-6"><h1 class="t-title">Diagramme</h1>
    <p class="t-lead">Interaktive Diagramme und SVG-Illustrationen zu den Theorie-Inhalten. Bewege die Regler und beobachte die Zusammenhänge.</p></div>

  <section class="mb-8"><h2 class="t-part mb-3">Interaktiv</h2>
    <div class="grid lg:grid-cols-2 gap-4">
      <div class="rounded-xl border border-token bg-soft p-4">
        <div class="font-semibold text-strong mb-1">Ventilator – Proportionalitätsgesetze</div>
        <p class="text-xs text-muted mb-3">V̇ ~ n¹ · Δp ~ n² · P ~ n³. Drehzahländerung relativ zum Auslegungspunkt.</p>
        <canvas id="chart-vent" height="200"></canvas>
        <label class="block mt-3 text-sm">Drehzahl: <b id="vent-val">100</b> %
          <input id="vent-slider" type="range" min="40" max="120" value="100" class="w-full mt-1"></label>
        <div id="vent-out" class="text-sm text-muted mt-2"></div>
      </div>
      <div class="rounded-xl border border-token bg-soft p-4">
        <div class="font-semibold text-strong mb-1">Schall – Pegelabnahme nach Entfernung</div>
        <p class="text-xs text-muted mb-3">ΔL_p = 20·log(r₂/r₁). Punktquelle, Bezug r₁ = 1 m.</p>
        <canvas id="chart-schall" height="200"></canvas>
        <label class="block mt-3 text-sm">Quellpegel L_W: <b id="schall-val">80</b> dB
          <input id="schall-slider" type="range" min="50" max="110" value="80" class="w-full mt-1"></label>
      </div>
      <div class="rounded-xl border border-token bg-soft p-4">
        <div class="font-semibold text-strong mb-1">WRG – Zulufttemperatur vs. Wirkungsgrad</div>
        <p class="text-xs text-muted mb-3">ϑ₂₂ = η·(ϑ₁₁ − ϑ₂₁) + ϑ₂₁ · Abluft 22 °C, Aussenluft −8 °C.</p>
        <canvas id="chart-wrg" height="200"></canvas>
      </div>
      <div class="rounded-xl border border-token bg-soft p-4">
        <div class="font-semibold text-strong mb-1">Strömung – Druckverlust vs. Geschwindigkeit</div>
        <p class="text-xs text-muted mb-3">Δp = ζ·w²·ρ/2 (ρ = 1.12). Quadratischer Zusammenhang.</p>
        <canvas id="chart-dp" height="200"></canvas>
      </div>
    </div>
  </section>

  <section><h2 class="t-part mb-3">Illustrationen</h2>
    ${['rlt_anlage','lueftungsarten','stroemung','waermetauscher','hx','bernoulli','regelkreis'].map(svgHTML).join('')}
  </section>`;
  setMain(html);
  buildCharts();
}
function chartColors(){
  const dark = effectiveTheme()==='dark';
  return { grid: dark?'rgba(148,163,184,.15)':'rgba(100,116,139,.15)', tick: dark?'#94a3b8':'#475569', brand:'#0891b2', accent:'#dc2626', green:'#16a34a' };
}
function buildCharts(){
  destroyCharts();
  const C=chartColors();
  const baseOpts=(yt,xt)=>({responsive:true,plugins:{legend:{labels:{color:C.tick}}},
    scales:{x:{title:{display:true,text:xt,color:C.tick},grid:{color:C.grid},ticks:{color:C.tick}},
            y:{title:{display:true,text:yt,color:C.tick},grid:{color:C.grid},ticks:{color:C.tick}}}});
  // Ventilator
  const ns=[],vv=[],pp=[],PP=[]; for(let n=40;n<=120;n+=5){ns.push(n);vv.push(n);pp.push(n*n/100);PP.push(n*n*n/10000);}
  CHARTS.push(new Chart($('#chart-vent'),{type:'line',data:{labels:ns,datasets:[
    {label:'V̇ ~ n',data:vv,borderColor:C.green,tension:.2,pointRadius:0},
    {label:'Δp ~ n²',data:pp,borderColor:C.brand,tension:.2,pointRadius:0},
    {label:'P ~ n³',data:PP,borderColor:C.accent,tension:.2,pointRadius:0}]},options:baseOpts('% vom Auslegungswert','Drehzahl n [%]')}));
  const ventOut=()=>{const n=+$('#vent-slider').value;$('#vent-val').textContent=n;
    $('#vent-out').innerHTML=`Volumenstrom <b>${n}%</b> · Druck <b>${(n*n/100).toFixed(0)}%</b> · Leistung <b class="text-rose-500">${(n*n*n/10000).toFixed(0)}%</b>`;};
  $('#vent-slider').addEventListener('input',ventOut); ventOut();
  // Schall
  const rs=[],build=(lw)=>rs.map(r=>lw-20*Math.log10(r/1));
  for(let r=1;r<=32;r++)rs.push(r);
  const schall=new Chart($('#chart-schall'),{type:'line',data:{labels:rs,datasets:[{label:'L_p [dB]',data:build(80),borderColor:C.brand,tension:.2,pointRadius:0,fill:false}]},options:baseOpts('Schalldruckpegel [dB]','Abstand r [m]')});
  CHARTS.push(schall);
  $('#schall-slider').addEventListener('input',e=>{const lw=+e.target.value;$('#schall-val').textContent=lw;schall.data.datasets[0].data=build(lw);schall.update();});
  // WRG
  const es=[],ts=[];for(let e=50;e<=95;e+=5){es.push(e);ts.push((e/100*(22-(-8))+(-8)).toFixed(1));}
  CHARTS.push(new Chart($('#chart-wrg'),{type:'line',data:{labels:es,datasets:[{label:'Zuluft ϑ₂₂ [°C]',data:ts,borderColor:C.green,tension:.2,pointRadius:3}]},options:baseOpts('Zulufttemperatur [°C]','Wirkungsgrad η [%]')}));
  // Druckverlust
  const ws=[],dps=[];for(let w=1;w<=12;w++){ws.push(w);dps.push((1.5*w*w*1.12/2).toFixed(1));}
  CHARTS.push(new Chart($('#chart-dp'),{type:'line',data:{labels:ws,datasets:[{label:'Δp [Pa] (Σζ=1.5)',data:dps,borderColor:C.accent,tension:.2,pointRadius:0}]},options:baseOpts('Druckverlust [Pa]','Geschwindigkeit w [m/s]')}));
}

/* ================================== STATS ================================= */
function viewStats(){
  setActiveNav('stats');
  const tp=theoryProgress();
  const qp=STATE.stats.quizTotal?Math.round(100*STATE.stats.quizCorrect/STATE.stats.quizTotal):0;
  const theorieBadges=STATE.badges.filter(b=>b.startsWith('theorie:')).length;
  const quizBadges=STATE.badges.filter(b=>b.startsWith('quiz:')).length;
  const allBadges = ALL_CHAPTERS.map(c=>({id:'theorie:'+c.id,label:c.title,got:STATE.badges.includes('theorie:'+c.id),kind:'Theorie'}))
    .concat([...new Set(QUIZ.map(q=>q.chap))].map(ch=>({id:'quiz:'+ch,label:(ALL_CHAPTERS.find(c=>c.id===ch)||{}).title||ch,got:STATE.badges.includes('quiz:'+ch),kind:'Quiz'})));
  const html=`
  <div class="mb-6"><h1 class="t-title">Statistiken</h1><p class="t-lead">Dein Lernfortschritt auf einen Blick.</p></div>
  <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
    ${statCard('Theorie','book',tp+'%',STATE.theoryRead.length+' / '+ALL_CHAPTERS.length+' Kapitel')}
    ${statCard('Quiz-Quote','quiz',qp+'%',STATE.stats.quizCorrect+' / '+STATE.stats.quizTotal+' richtig')}
    ${statCard('Abzeichen','star',(theorieBadges+quizBadges),theorieBadges+' Theorie · '+quizBadges+' Quiz')}
    ${statCard('Herzen heute','heart',hearts()+' / 5','Rechner-Läufe: '+STATE.stats.calcRuns)}
  </div>
  <h2 class="t-part mb-3">Abzeichen</h2>
  <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-2 mb-8">
    ${allBadges.map(b=>`<div class="flex items-center gap-3 rounded-lg border border-token p-3 ${b.got?'':'opacity-40'}">
      <span class="${b.got?(b.kind==='Quiz'?'text-amber-500':'text-emerald-500'):'text-token'}">${icon(b.got?'star':'check','w-5 h-5')}</span>
      <span class="text-sm"><b class="text-strong">${esc(b.label)}</b><br><span class="text-xs text-muted">${b.kind}${b.got?' · erreicht':''}</span></span></div>`).join('')}
  </div>
  <button id="reset-btn" class="btn-ghost text-xs text-rose-500">Fortschritt zurücksetzen</button>`;
  setMain(html);
  $('#reset-btn').addEventListener('click',()=>{ if(confirm('Gesamten Lernfortschritt löschen?')){ localStorage.removeItem(STORE_KEY); location.reload(); }});
}
function statCard(label,ic,big,sub){
  return `<div class="rounded-xl border border-token bg-soft p-4">
    <div class="flex items-center gap-2 text-muted text-sm mb-2">${icon(ic,'w-4 h-4')}${esc(label)}</div>
    <div class="text-3xl font-bold text-strong tabular-nums">${esc(big)}</div>
    <div class="text-xs text-muted mt-1">${esc(sub)}</div></div>`;
}

/* =============================== RESSOURCEN =============================== */
function viewRessourcen(){
  setActiveNav('ressourcen');
  const tel = t => t? t.replace(/[^+0-9]/g,'') : '';
  const html = `
  <div class="mb-6"><h1 class="t-title">Ressourcen</h1>
    <p class="t-lead">Nützliche Web-Tools und Lieferantenkontakte aus der Praxis (GrD Kap. 2 & 3). Die Web-Tools sind Nachschlage-Hinweise; Kontaktdaten stammen aus den eigenen Unterlagen.</p></div>

  <section class="mb-8">
    <h2 class="t-part mb-3 flex items-center gap-2">${icon('link','w-5 h-5 text-brand')} Web-Tools</h2>
    <div class="grid sm:grid-cols-2 gap-4">
      ${WEBTOOLS.map(g=>`<div class="rounded-xl border border-token bg-soft p-4">
        <div class="font-semibold text-strong mb-2">${esc(g.gruppe)}</div>
        <ul class="space-y-1.5">${g.items.map(i=>`<li class="flex items-start gap-2 text-sm text-muted">
          <span class="text-brand mt-0.5">${icon('arrow','w-3.5 h-3.5')}</span><span>${esc(i)}</span></li>`).join('')}</ul>
      </div>`).join('')}
    </div>
  </section>

  <section>
    <h2 class="t-part mb-3 flex items-center gap-2">${icon('phone','w-5 h-5 text-brand')} Lieferanten</h2>
    <div class="grid sm:grid-cols-2 gap-4">
      ${LIEFERANTEN.map(g=>`<div class="rounded-xl border border-token bg-soft p-4">
        <div class="font-semibold text-strong mb-3">${esc(g.gruppe)}</div>
        <div class="space-y-3">${g.items.map(f=>`
          <div class="border-t border-token pt-3 first:border-t-0 first:pt-0">
            <div class="font-medium text-strong">${esc(f.firma)}${f.zusatz?` <span class="text-xs text-muted font-normal">· ${esc(f.zusatz)}</span>`:''}</div>
            ${f.person?`<div class="text-sm text-muted">${esc(f.person)}</div>`:''}
            <div class="flex flex-wrap gap-x-4 gap-y-1 mt-1 text-sm">
              ${f.tel?`<a href="tel:${tel(f.tel)}" class="inline-flex items-center gap-1 text-brand hover:underline">${icon('phone','w-3.5 h-3.5')}${esc(f.tel)}</a>`:''}
              ${f.mail?`<a href="mailto:${esc(f.mail)}" class="inline-flex items-center gap-1 text-brand hover:underline">${icon('mail','w-3.5 h-3.5')}${esc(f.mail)}</a>`:''}
            </div>
          </div>`).join('')}</div>
      </div>`).join('')}
    </div>
  </section>`;
  setMain(html);
}

/* =============================== RECHTLICHES (versteckt) ================== */
function viewLegal(){
  setActiveNav('');
  const html = `
  <a href="#/theorie" class="text-sm text-muted hover:text-brand inline-flex items-center gap-1 mb-4">${icon('arrow','w-4 h-4 rotate-180')} Zurück</a>
  <div class="max-w-3xl">
    <div class="flex items-center gap-2 text-brand mb-1">${icon('scale','w-5 h-5')}<span class="text-xs font-semibold uppercase tracking-wide">Rechtliches</span></div>
    <h1 class="t-title">© 2025 AirTech Schweiz</h1>
    <p class="text-sm text-muted mt-1">Alle Rechte vorbehalten.</p>
    <div class="prose-airtech mt-5">${LEGAL_HTML}</div>
  </div>`;
  setMain(html);
}

/* ============================== Hinweis-Banner =========================== */
function renderBanner(){
  const wrap = $('#legal-banner');
  if(!wrap) return;
  if(STATE.bannerDismissed){ wrap.innerHTML=''; return; }
  wrap.innerHTML = `<div class="banner-inner">
    <span class="flex items-center gap-2">${icon('info','w-4 h-4 shrink-0')}
      <span>© 2025 AirTech Schweiz · Nur für Lernzwecke. <a href="#/rechtliches" class="underline font-semibold whitespace-nowrap">Rechtliches &amp; Urheberrecht</a></span></span>
    <button id="banner-dismiss" class="banner-x" aria-label="Hinweis schliessen">${icon('x','w-4 h-4')}</button>
  </div>`;
  $('#banner-dismiss').addEventListener('click',()=>{ STATE.bannerDismissed=true; saveState(); wrap.innerHTML=''; });
}

/* ================================ Helpers ================================= */
function setMain(html){ const m=$('#main'); m.innerHTML=html; window.scrollTo(0,0); hydrateKatex(); }
function toast(msg,ic='check'){
  const t=document.createElement('div');
  t.className='toast'; t.innerHTML=`${icon(ic,'w-4 h-4')}<span>${esc(msg)}</span>`;
  $('#toast-wrap').appendChild(t);
  setTimeout(()=>t.classList.add('show'),10);
  setTimeout(()=>{t.classList.remove('show');setTimeout(()=>t.remove(),300);},3200);
}
function confettiBurst(){
  const wrap=$('#toast-wrap'); const colors=['#0891b2','#dc2626','#16a34a','#eab308','#a16207'];
  for(let i=0;i<60;i++){ const c=document.createElement('div'); c.className='confetti';
    c.style.left=Math.random()*100+'vw'; c.style.background=colors[i%colors.length];
    c.style.animationDelay=(Math.random()*0.3)+'s'; c.style.transform=`rotate(${Math.random()*360}deg)`;
    document.body.appendChild(c); setTimeout(()=>c.remove(),2600); }
}

/* ================================ Router ================================== */
function parseHash(){
  let h=location.hash.replace(/^#\/?/, '');
  const [path,query]=h.split('?');
  const parts=path.split('/').filter(Boolean);
  const params={}; if(query) query.split('&').forEach(kv=>{const[k,v]=kv.split('=');params[k]=decodeURIComponent(v||'');});
  return {parts,params};
}
function route(){
  destroyCharts();
  const {parts,params}=parseHash();
  const sec=parts[0]||'start';
  switch(sec){
    case 'start': viewStart(); break;
    case 'theorie': parts[1]?viewChapter(parts[1]):viewTheorie(); break;
    case 'formeln': viewFormeln(); break;
    case 'rechner': viewRechner(params); break;
    case 'quiz': viewQuiz(); break;
    case 'diagramme': viewDiagramme(); break;
    case 'ressourcen': viewRessourcen(); break;
    case 'rechtliches': viewLegal(); break;
    case 'stats': viewStats(); break;
    default: viewStart();
  }
}

/* ================================= Init ================================== */
function init(){
  applyTheme(); renderChrome(); renderBanner();
  STATE.stats.sessions++; STATE.lastVisit=todayStr(); saveState();
  $('#theme-btn').addEventListener('click',()=>{toggleTheme();updateThemeBtn();
    if(parseHash().parts[0]==='diagramme') buildCharts();});
  $('#menu-btn').addEventListener('click',()=>$('#mobile-nav').classList.toggle('open'));
  window.addEventListener('hashchange',route);
  if(!location.hash) location.hash='#/start';
  route();
}
document.addEventListener('DOMContentLoaded',init);
