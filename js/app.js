{
const $ = s => document.querySelector(s);
const app = $('#app');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const styleOf = id => STYLES.find(s => s.id === id);
const discOf = id => DISC.find(d => d.id === id);
const roleName = {dps:'DPS', tank:'Tank', heal:'Healer'};
const diffName = ['', 'Easy', 'Medium', 'Hard'];
let faction = 'all';
try { faction = localStorage.getItem('ht-faction') || 'all'; } catch (e) {}

/* translate an Imperial ability name to the chosen faction */
const rxCache = {};
const tr = (st, fac) => {
  if (fac !== 'rep') return n => n;
  const keys = Object.keys(st.map).filter(k => k.trim()).sort((a, b) => b.length - a.length);
  const rx = rxCache[st.id] ||= new RegExp('(?<![A-Za-z\'])(' + keys.map(k => k.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')(?![A-Za-z])', 'g');
  return n => String(n).replace(rx, m => st.map[m] ?? st.map[m + ' '] ?? m)
    /* the new name may need the other article: "a Tactical Advantage" but "an Upper Hand" */
    .replace(/(?<![A-Za-z'])([Aa])n?( \{?)(?=([A-Z][a-z]))/g, (_, a, gap, next) => a + (/^[AEIOU]/.test(next) ? 'n' : '') + gap);
};
const fill = (txt, t) => t(String(txt)).replace(/\{([^}]+)\}/g, (_, n) => `<b>${n}</b>`);
const plain = txt => String(txt).replace(/\{([^}]+)\}/g, '$1');
const specName = (d, fac) => { const st = styleOf(d.style); return `${d[fac]} ${st[fac].ac}`; };
/* a discipline can name its own address per faction (slug); the plain id-faction address keeps working */
const specHref = (d, fac) => `#spec-${d.slug?.[fac] || d.id + '-' + fac}`;
const specBySlug = s => { for (const d of DISC) for (const fac of ['imp', 'rep']) if (d.slug?.[fac] === s) return [d.id, fac]; };

/* ---------- shared diagrams for guide pages ---------- */
const GD = {
  tankface: {shape:'circle', items:[{t:'boss',x:50,y:42,l:'BOSS'},{t:'tank',x:50,y:22,l:'Tank faces boss away'},{t:'arrow',x:50,y:50,x2:50,y2:90,l:'',c:'#ff6b6b',dash:1},{t:'haz',x:50,y:16,r:12,l:'cleave'},{t:'dps',x:42,y:62,n:2,l:'Melee behind'},{t:'dps',x:22,y:78,n:2,l:'Ranged'},{t:'heal',x:78,y:78,l:'Healer'}]},
  tankpack: {shape:'rect', items:[{t:'zone',x:6,y:10,w:40,h:80,l:'',c:'#3a4658'},{t:'txt',x:26,y:20,l:'Wall / corner'},{t:'add',x:78,y:25,l:'caster'},{t:'add',x:86,y:45,l:'caster'},{t:'add',x:76,y:62},{t:'tank',x:55,y:80,l:'Tank waits out of sight'},{t:'arrow',x:78,y:30,x2:58,y2:72,l:'they walk to you',dash:1},{t:'dps',x:30,y:80,n:2},{t:'heal',x:18,y:62}]}
};
const injectDiags = html => html.replace(/\{\{diag:(\w+)\}\}/g, (_, k) => ART.diagram(GD[k], k));

/* ---------- nav ---------- */
$('#menubtn').addEventListener('click', e => { const n = $('#nav'); const o = n.classList.toggle('open'); e.currentTarget.setAttribute('aria-expanded', o); });
const closeMenu = () => { $('#nav').classList.remove('open'); $('#menubtn').setAttribute('aria-expanded', 'false'); };
const setNav = r => { document.querySelectorAll('.nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + r)); closeMenu(); };
/* Page links route directly instead of waiting for a hashchange, which the artifact viewer does not always deliver
   (and which never fires for a link to the page you are already on). */
let curHash = location.hash || '#home';
const go = hash => { closeMenu(); curHash = hash; try { history.pushState(null, '', hash); } catch (e) {} route(); };
window.addEventListener('click', e => {
  const a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey) return;
  const h = a.getAttribute('href'); if (h.length < 2 || /^#(s-|b\d)/.test(h) || a.closest('.sub')) return;
  e.preventDefault(); go(h);
}, true);
document.addEventListener('click', e => { if ($('#nav').classList.contains('open') && !e.target.closest('#nav, #menubtn')) closeMenu(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

/* ---------- pages ---------- */
function home() {
  const n = NEWS;
  return `<section class="hero"><div class="wrap heroin">
    <div><div class="kicker">Patch 8.0 · Masters of the Force · live since December 15, 2026</div>
      <h1>Ryloth is open, the cap is 85, and every spec got new tools.</h1>
      <p class="lede">Holocron Tactical is your 8.0 field manual: news from official sources, a guide for every discipline in both factions, and every Flashpoint and Operation broken down by difficulty.</p>
      <div class="stats"><div class="stat"><b>85</b><span>Level cap</span></div><div class="stat"><b>380</b><span>Max item rating</span></div><div class="stat"><b>48</b><span>Spec guides</span></div><div class="stat"><b>${FLASHPOINTS.length + OPERATIONS.length}</b><span>FP and Op guides</span></div></div>
      <a class="btn" href="#specs">Find your spec</a><a class="btn ghost" href="#changes">What changed in 8.0</a>
    </div>
    <div>${ART.hero()}</div></div></section>
  <section class="band"><div class="wrap news">
    <div><h2 style="margin-top:0">Latest news</h2>${n.map(s => `<article class="story"><div class="date">${s.date}</div><h3>${s.title}</h3>${s.body.map(p => `<p>${p}</p>`).join('')}<div class="src">Source: <a href="${s.src}">${s.srcName}</a></div></article>`).join('')}</div>
    <aside class="side"><h2 style="margin-top:0">Start here</h2>
      <a class="card" href="#gearing"><h3>Gear to 380</h3><p class="mute">The new vendor, currencies and the fastest path.</p></a>
      <a class="card" href="#op-children-of-nul"><h3>Children of Nul</h3><p class="mute">Early guide to 8.0's new Operation.</p></a>
      <a class="card" href="#new-tank"><h3>New to tanking?</h3><p class="mute">Threat, positioning and cooldowns.</p></a>
      <a class="card" href="#new-healer"><h3>New to healing?</h3><p class="mute">Triage, resources and screen setup.</p></a>
      <a class="card" href="#quiz"><h3>Class picker</h3><p class="mute">Six questions, three spec suggestions.</p></a>
    </aside></div></section>`;
}

function facButtons() {
  return `<div class="fac" role="group" aria-label="Faction">
    <button class="all" aria-pressed="${faction==='all'}" data-f="all">Both factions</button>
    <button class="imp" aria-pressed="${faction==='imp'}" data-f="imp">Empire</button>
    <button class="rep" aria-pressed="${faction==='rep'}" data-f="rep">Republic</button></div>`;
}
function specCard(d, fac) {
  const [a, b] = d.pal[fac];
  return `<a class="spec" href="${specHref(d, fac)}" style="--a:${b};--b:${a}"><b>${specName(d, fac)}</b><small>${roleName[d.role]} · ${d.dmg}</small><small class="pill ${fac}" style="margin-top:8px">${fac==='imp'?'Empire':'Republic'}</small><span class="glyph">${ART.motif(d.motif, a, b)}</span></a>`;
}
function specs() {
  const facs = faction === 'all' ? ['imp', 'rep'] : [faction];
  return `<div class="wrap" style="padding-top:30px;padding-bottom:40px"><h1>Spec guides</h1>
   <p class="lede">One page per faction and discipline, each with an infographic opener, priority loop, 8.0 changes, gear and a link to its mirror in the other faction.</p>
   ${facButtons()}
   ${STYLES.map(st => `<section class="cls"><h3>${faction==='rep'?st.rep.ac:st.imp.ac}${faction==='all'?' / '+st.rep.ac:''} <span class="mute small">${faction==='rep'?st.rep.cls:st.imp.cls}${faction==='all'?' / '+st.rep.cls:''} · ${st.kind} · ${st.armor} armor · ${st.range}</span></h3>
     <div class="specs">${DISC.filter(d => d.style === st.id).flatMap(d => facs.map(f => specCard(d, f))).join('')}</div></section>`).join('')}</div>`;
}

let KBX = {};
function kbIndex(d, fac) {
  const X = {}; if (!BINDS[d.id]) return X;
  Object.entries(kbRows(d, fac)).forEach(([k, r]) => { if (r.ab && !(r.ab in X)) X[r.ab] = k; });
  const t = tr(styleOf(d.style), fac);
  ['Adrenal', 'Raidbuff / adrenal'].forEach(a => { const v = X[a] || X['Raidbuff / adrenal'] || X['Adrenal']; if (v) X[a] = v; });
  Object.entries(PACKS[d.id]?.same || {}).forEach(([a, b]) => { X[t(a)] ??= X[t(b)]; });
  return new Proxy(X, {get: (o, n) => o[n] ?? o[t(n)]});
}
const kbTag = (t, name) => { const k = KBX[t(name)]; return k ? `<span class="kbtag" title="Your keybind">${esc(k)}</span>` : ''; };
const kbText = (t, name) => { const k = KBX[t(name)]; return k ? ` <span class="kbtag">${esc(k)}</span>` : ''; };
function chip(t, [name, kind, flag], i) {
  return `<div class="ab ${flag||''}"><span class="n">${i+1}</span><span class="ic">${ART.icon(kind)}</span>${esc(t(name))}${kbTag(t, name)}</div>`;
}
function loopSvg(items, c1, c2) {
  const W = 520, H = 360, cx = W/2, cy = H/2, R = 130, n = items.length;
  const pts = items.map((_, i) => { const a = -Math.PI/2 + i * 2*Math.PI/n; return [cx + R*1.25*Math.cos(a), cy + R*Math.sin(a)]; });
  return `<svg class="loop" viewBox="0 0 ${W} ${H}" role="img" aria-label="Priority loop diagram">
   <defs><marker id="la" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 10 5 0 10z" fill="${c1}"/></marker></defs>
   <ellipse cx="${cx}" cy="${cy}" rx="${R*1.25}" ry="${R}" fill="none" stroke="${c1}" stroke-opacity=".35" stroke-width="2" stroke-dasharray="6 8"/>
   ${pts.map((p, i) => { const q = pts[(i+1)%n]; const mx = p[0] + (q[0]-p[0])*.18, my = p[1] + (q[1]-p[1])*.18, ex = p[0] + (q[0]-p[0])*.78, ey = p[1] + (q[1]-p[1])*.78; return `<line x1="${mx}" y1="${my}" x2="${ex}" y2="${ey}" stroke="${c1}" stroke-width="2" marker-end="url(#la)" opacity=".8"/>`; }).join('')}
   <circle cx="${cx}" cy="${cy}" r="46" fill="${c2}" fill-opacity=".5" stroke="${c1}"/><text x="${cx}" y="${cy-4}" fill="#fff" font-size="14" text-anchor="middle" font-family="Chakra Petch,sans-serif">PRIORITY</text><text x="${cx}" y="${cy+14}" fill="#fff" font-size="14" text-anchor="middle" font-family="Chakra Petch,sans-serif">LOOP</text>
   ${pts.map((p, i) => `<g><circle cx="${p[0]}" cy="${p[1]}" r="20" fill="#0a0d12" stroke="${c1}" stroke-width="2.5"/><text x="${p[0]}" y="${p[1]+5}" fill="${c1}" font-size="15" font-weight="700" text-anchor="middle" font-family="Chakra Petch,sans-serif">${i+1}</text>
     <text x="${p[0]}" y="${p[1] + (p[1] < cy ? -28 : 38)}" fill="#e7ecf3" font-size="13" text-anchor="middle" font-family="Inter,sans-serif">${esc(items[i].length > 26 ? items[i].slice(0, 25) + '…' : items[i])}</text></g>`).join('')}
  </svg>`;
}
function rotSection(d, t, f) {
  const r = d.rot, ch = seq => `<div class="chain">${seq.map((o, i) => chip(t, o, i) + (i < seq.length-1 ? '<span class="arrow" aria-hidden="true">›</span>' : '')).join('')}<span class="arrow loopback" aria-hidden="true">↻</span></div>`;
  return `<h2>Full rotation after the opener</h2><p>${f(r.intro)}</p>
   ${r.blocks.map(b => `<div class="box rotblock"><h3>${esc(t(b.name))}</h3><p class="small mute">When: ${f(b.when)}</p>${ch(b.seq)}<p>${f(b.note)}</p>
    <details><summary>As a text list</summary><ol>${b.seq.map(o => `<li>${esc(t(o[0]))}${kbText(t, o[0])}${o[2]==='off'?' (off GCD)':''}</li>`).join('')}</ol></details></div>`).join('')}
   <h3>Rules that keep it working</h3><ol class="rules">${r.rules.map(x => `<li>${f(x)}</li>`).join('')}</ol>`;
}
/* packs.js: two short chains. The icon comes from the spec's own opener and blocks, or is the AoE one. */
const packSeq = (d, seq) => { const all = [...d.opener, ...(d.rot?.blocks || []).flatMap(b => b.seq)]; return seq.map(n => [n, all.find(x => x[0] === n)?.[1] || 'aoe', ['Stealth', 'Take Cover'].includes(n) ? 'pre' : undefined]); };
function packSection(d, t, f) {
  const p = PACKS[d.id], ch = seq => `<div class="chain">${packSeq(d, seq).map((o, i, a) => chip(t, o, i) + (i < a.length-1 ? '<span class="arrow" aria-hidden="true">›</span>' : '')).join('')}</div>`;
  return `<h2>Packs and trash</h2><p>For everything that is not a boss. Play the first chain on the group, then the second on whoever is still standing. You do not need a big cooldown.</p>
   <div class="box rotblock"><h3>1. The pack</h3>${ch(p.pack)}<p>${f(p.rep)}</p></div>
   <div class="box rotblock"><h3>2. Strong or elite enemies left over</h3>${ch(p.left)}<p>Press whichever of these is ready, from left to right.</p></div>
   <p><b>Save for bosses and hard elites:</b> ${p.save.map(n => esc(t(n))).join(', ')}.</p>
   <ul>${p.tips.map(x => `<li>${f(x)}</li>`).join('')}</ul>
   <p class="small mute">${p.vk ? `Shortened from <a href="${p.vk}" target="_blank" rel="noopener">Vulkk's 7.9 solo guide</a> and adjusted to this page's ability tree. It has not been tested against an 8.0 guide.` : 'Our own order, built from the AoE section below and not a published rotation.'}</p>`;
}
/* gear picks for the DPS stat line; a spec's own line in statNote ("Accuracy 2+5, Alacrity 3+7, Crit 5+2") overrides the standard one */
function statTable(d, f) {
  const note = d.statNote ? `<p class="small mute">${f(d.statNote)}</p>` : '';
  if (d.statRows) return `<table class="stack"><thead><tr><th>Gear level</th>${d.statRows.heads.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${d.statRows.rows.map(r => `<tr>${r.map((c, i) => `<td>${i ? esc(c) : `<b>${esc(c)}</b>`}</td>`).join('')}</tr>`).join('')}</tbody></table>${note}`;
  if (d.stats !== 'dps380') return `<p>${f(d.statNote)}</p>`;
  const own = d.statNote.match(/Accuracy (\d)\+(\d), Alacrity (\d)\+(\d), Crit (\d)\+(\d)/);
  const v = own ? own.slice(1) : ['2','5','6','2','2','7'], say = i => `${v[i]} pieces + ${v[i+1]} augments`, low = k => STATS.dps370[k].replace(/ \(.*\)/, '');
  const rows = [['Accuracy', '110%', say(0), low('acc')], ['Alacrity', `${gcd(d)} GCD`, say(2), low('alac')], ['Critical', 'Everything left', say(4), low('crit')]];
  return `<table class="stack"><thead><tr><th>Stat</th><th>Aim for</th><th>Purple 380</th>${own ? '' : '<th>Blue 370 (1.4s GCD)</th>'}</tr></thead><tbody>${rows.map(r => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td>${own ? '' : `<td>${r[3]}</td>`}</tr>`).join('')}</tbody></table>${note}`;
}
const gcd = d => /1\.4s GCD:/.test(d.statNote) && d.id === 'io' ? '1.4s' : '1.3s';
/* "Name (detail) and Name (detail). More" → "Name and Name" for the at-a-glance card */
const brief = s => { let x = String(s), y; while ((y = x.replace(/ \([^()]*\)/g, '')) !== x) x = y; return x.split(/: |; |\. /)[0]; };
function spec(id, fac) {
  const d = discOf(id); if (!d) return notFound();
  const st = styleOf(d.style), t = tr(st, fac), f = x => fill(x, t);
  KBX = kbIndex(d, fac);
  const src = (fac === 'rep' && d.srcRep) || d.src;
  const [c1, c2] = d.pal[fac], other = fac === 'imp' ? 'rep' : 'imp';
  document.documentElement.style.setProperty('--c1', c1); document.documentElement.style.setProperty('--c2', c2);
  const siblings = DISC.filter(x => x.style === d.style && x.id !== d.id);
  const list = a => `<ul>${a.map(x => `<li>${f(x)}</li>`).join('')}</ul>`;
  const ico = k => ART.icon(k, c1).replace('<svg', '<svg width="22" height="22" class="hic"');
  const glance = [['New active', esc(t(d.new83.active[0]))], ['New passive', esc(t(d.new83.passive[0]))], ['Tactical', f(brief(d.gear.tactical))], ['Implants', f(brief(d.gear.implants).replace(/ and (?=[A-Z])(?!Loaded)/, ' + '))],
    d.role === 'tank' ? ['Stats', d.glanceStats || 'Shield, Absorb, Defense'] : ['Stats', `110% Accuracy, ${gcd(d)} GCD, then Critical`], d.role === 'dps' && d.exPct !== 0 ? ['Execute', `Under ${d.exPct || 30}% health`] : null].filter(Boolean);
  const secs = [
    ['ov', 'Overview', `<h2>Overview</h2><p>${f(d.summary)}</p>${d.learn ? `<h3>New to this healer? Learn it in this order</h3><ol class="rules">${d.learn.map(x => `<li>${f(x)}</li>`).join('')}</ol><p>Then practise: <a href="#trainer-${d.id}-${fac}-who">Who needs what</a> shows one frozen moment at a time, and <a href="#trainer-${d.id}-${fac}-group">Practice group</a> is a 90-second fight with live health bars. Set your level there, and you only get the abilities you have learned.</p>` : ''}
     <h3>New at level 83</h3>
     <div class="cols"><div class="box"><h4>${ico('burst')}Active: ${esc(t(d.new83.active[0]))}</h4><p>${f(d.new83.active[1])}</p></div>
      <div class="box"><h4>${ico('proc')}Passive: ${esc(t(d.new83.passive[0]))}</h4><p>${f(d.new83.passive[1])}</p></div></div>`],
    ['op', 'Opener', `<h2>Opener</h2>
     ${d.chart8 ? `<div class="note ok"><b>Rotation status:</b> updated for 8.0 on ${d.chart8 === true ? 'December 27, 2026' : d.chart8}, from <a href="${src}">Zhorrua's rotation chart on TodayinTOR</a>. The explanations are ours.</div>` : d.rotNote ? `<div class="note${d.rotOk ? ' ok' : ''}"><b>Rotation status:</b> ${f(d.rotNote)}</div>` : `<div class="note"><b>Rotation status:</b> written from ${d.rot ? 'the text guides listed under Sources (7.9 and 6.x), updated with the 8.0 changes' : 'the text of TodayinTOR\'s guide, the 8.0 patch notes and established 7.x play'}. It has not been updated from <a href="${d.src}">TodayinTOR's 8.0 rotation chart</a> yet, so follow the chart where the two differ.</div>`}
     <div class="box"><div class="chain">${d.opener.map((o, i) => chip(t, o, i) + (i < d.opener.length-1 ? '<span class="arrow" aria-hidden="true">›</span>' : '')).join('')}</div>
      <div class="legend"><span><i class="p"></i>Before the pull</span><span><i class="o"></i>Off the GCD (weave it in)</span><span><i></i>On the GCD</span></div></div>
     <p>${f(d.openerNote)}</p>
     <details><summary>Opener as a text list</summary><ol>${d.opener.map(o => `<li>${esc(t(o[0]))}${kbText(t, o[0])}${o[2]==='pre'?' (pre-pull)':o[2]==='off'?' (off GCD)':''}</li>`).join('')}</ol></details>`],
    d.rot && ['rot', 'Full rotation', rotSection(d, t, f)],
    d.rot && d.execute && ['ex', 'Execute', `<h2>Execute phase (under ${d.exPct || 30}%)</h2>${list(d.execute)}`],
    PACKS[d.id] && ['packs', 'Packs and trash', packSection(d, t, f)],
    ['pr', d.rot ? 'Quick priority' : 'Priority', `<h2>${d.rot ? 'Quick priority' : 'Priority loop'}</h2><p>${d.prIntro ? f(d.prIntro) : 'After the opener, press the highest ability on this list that is ready.'}</p>
     <div class="prio"><ol class="ladder">${d.priority.map((p, i) => `<li style="--i:${i}"><div><b>${f(t(p[0]))}${p[0].split(' / ').map(n => kbText(t, n.replace(/ \(.*\)$/, ''))).join('')}</b><span>${f(p[1])}</span></div></li>`).join('')}</ol>
     <div class="loopbox">${loopSvg(d.priority.slice(0, 6).map(p => plain(t(p[0]))), c1, c2)}</div></div>`],
    ['aoe', d.movement ? 'AoE and movement' : 'AoE', `<h2>AoE and multi-target</h2>${list(d.aoe)}${d.movement ? `<h3>Movement</h3>${list(d.movement)}` : ''}`],
    ['cd', 'Cooldowns', `<h2>Cooldowns</h2><table class="stack"><thead><tr><th>Cooldown</th><th>When</th></tr></thead><tbody>${d.cds.map(c => `<tr><td><b>${esc(t(c[0]))}</b></td><td>${f(c[1])}</td></tr>`).join('')}</tbody></table>`],
    d.dplan && ['dp', 'Defensive plan', `<h2>Defensive plan</h2><p>${f(d.dplan.intro)}</p><table class="stack"><thead><tr><th>What is coming</th><th>Use</th><th>Do not use</th></tr></thead><tbody>${d.dplan.rows.map(r => `<tr><td><b>${esc(r[0])}</b></td><td>${f(r[1])}</td><td>${f(r[2])}</td></tr>`).join('')}</tbody></table><h3>Spacing your cooldowns</h3><ol class="rules">${d.dplan.rules.map(x => `<li>${f(x)}</li>`).join('')}</ol>`],
    ['gear', 'Gear and stats', `<h2>Gear and stats</h2>
     <div class="box"><h3>Loadout</h3><dl class="kit"><dt>Tactical</dt><dd>${f(d.gear.tactical)}</dd><dt>Legendary implants</dt><dd>${f(d.gear.implants)}</dd><dt>Relics</dt><dd>${d.gear.relics==='std'?STATS.relics:esc(d.gear.relics)}</dd>${d.role==='dps'?`<dt>Crystals and stim</dt><dd>${STATS.crystals}; Yellow Kyrprax Proficient Stim</dd>`:''}${d.gear.extra ? `<dt>Crystals and stim</dt><dd>${esc(d.gear.extra)}</dd>` : ''}<dt>Armor</dt><dd>Kalikoran vendor set, upgraded to 380. See the <a href="#gearing">gearing guide</a>.</dd></dl>
      <p class="small mute">Set bonuses: none of the 8.0 sources we checked lists set-bonus changes, so keep your 7.x set until a confirmed 8.0 recommendation appears.</p></div>
     <h3>Stat targets</h3>${statTable(d, f)}`],
    d.tree && ['tree', 'Ability tree', `<h2>Ability tree</h2><p class="small mute">${f(d.tree.note)}</p><table class="stack"><thead><tr><th>Level</th>${(d.tree.heads || ['Pick']).map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${d.tree.rows.map(r => `<tr><td><b>${esc(r[0])}</b></td>${r.slice(1).map(c => `<td>${d.tree.heads ? f(c) : esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>${d.levels ? `<h3>What you have at each level</h3><table class="stack"><thead><tr><th>Level</th><th>New abilities</th></tr></thead><tbody>${d.levels.map(l => `<tr><td><b>${esc(l[0])}</b></td><td>${f(l[1])}</td></tr>`).join('')}</tbody></table>` : ''}`],
    ['kb', 'Keybinds', `<h2>Keybinds</h2><p>Mapped to your layout. <a href="#keybinds">How the layout works</a>.</p>${keyboard(d, fac)}`],
    ['tips', d.mistakes ? 'Tips and mistakes' : 'Tips', `<h2>Tips</h2>${list(d.tips)}${d.mistakes ? `<h3>Common mistakes</h3>${list(d.mistakes)}` : ''}`],
    ['src', 'Sources', `<h2>Sources</h2><ul>${[...(d.srcs || []).filter(x => x[1] !== d.src), [`TodayinTOR 8.0 ${d.srcRep ? specName(d, fac) : `${d.imp} / ${d.rep}`} guide`, src, d.srcNote || '8.0: gear, tactical and stats; the rotation is an image chart']].map(x => `<li><a href="${x[1]}" target="_blank" rel="noopener">${esc(x[0])}</a> <span class="small mute">${esc(x[2])}</span></li>`).join('')}<li><a href="https://www.swtor.com/patchnotes/game-update-8-0-masters-of-the-force/" target="_blank" rel="noopener">Official 8.0 patch notes</a> <span class="small mute">8.0: level 83 abilities and balance changes</span></li></ul><p class="small mute">See the <a href="#sources">accuracy notes</a> for what is and is not confirmed.</p>`]
  ].filter(Boolean);
  return `<section class="spechero"><div class="ghost" aria-hidden="true">${ART.emblem(d.motif, c1, c2, '')}</div><div class="wrap specin">
   <div><div class="crumbs"><a href="#specs">Spec guides</a> / ${st[fac].cls} / ${st[fac].ac}</div>
    <h1>${specName(d, fac)}<small>${st[fac].cls} · ${roleName[d.role]} · ${st.range}</small></h1>
    <p class="lede">${esc(d.tag[fac])}</p>
    <p class="flav">${esc(d.flav[fac])}</p>
    <div class="tagrow"><span class="pill ${fac}">${fac==='imp'?'Empire':'Republic'}</span><span class="pill ${d.role}">${roleName[d.role]}</span><span class="pill">${d.dmg}</span><span class="pill">${st.armor} armor</span><span class="pill">Difficulty: ${diffName[d.diff]}</span></div>
    <a class="btn" href="${specHref(d, other)}">${other==='imp'?'Empire':'Republic'} mirror: ${specName(d, other)}</a>
    ${TRAIN[d.id] ? `<a class="btn trlink" href="#trainer-${d.id}-${fac}">Practise in the trainer</a>
    <a class="btn trlink" href="#trainer-${d.id}-${fac}-packs">Practise packs</a>` : ''}
    <p class="small mute sibs">Other ${st[fac].ac} specs: ${siblings.map(x => `<a href="${specHref(x, fac)}">${x[fac]}</a>`).join(' · ')}</p>
   </div><div class="glance"><h2>At a glance</h2><dl>${glance.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div></div></section>
  <div class="wrap specbody">
   <nav class="sub stick" aria-label="On this page">${secs.map(s => `<a href="#s-${s[0]}">${s[1]}</a>`).join('')}</nav>
   <div class="secs">${secs.map(s => `<section class="sec" id="s-${s[0]}">${s[2]}</section>`).join('')}</div></div>`;
}
/* mark the section being read in the page index */
function spy() {
  const nav = $('.sub.stick'); if (!nav) return;
  const line = innerHeight * .35, end = innerHeight + scrollY >= document.documentElement.scrollHeight - 4, secs = [...document.querySelectorAll('.sec')];
  const cur = end ? secs.at(-1) : secs.filter(s => s.getBoundingClientRect().top <= line).at(-1) || secs[0];
  nav.querySelectorAll('a').forEach(a => { const on = a.hash === '#' + cur.id; if (on === a.hasAttribute('aria-current')) return;
    if (!on) return a.removeAttribute('aria-current');
    a.setAttribute('aria-current', 'true'); if (nav.scrollWidth > nav.clientWidth) nav.scrollLeft = a.offsetLeft - nav.clientWidth / 2 + a.offsetWidth / 2; });
}
addEventListener('scroll', spy, {passive: true});


/* ---------- keybinds ---------- */
function kbRows(d, fac) {
  const st = styleOf(d.style), t0 = tr(st, fac), k = KIT[d.style], b = BINDS[d.id];
  const t = n => n == null ? null : (fac === 'rep' ? (KB_REP[n] ?? t0(n)) : n);
  const R = {};
  const put = (key, cat, ab) => { R[key] = {cat, ab: ab ? t(ab) : null, en: ab}; };
  if (b.only) { Object.entries(b.set).forEach(([key, [cat, ab]]) => put(key, cat, ab)); return R; }
  const used = new Set([b.f, ...b.g, ...b.t]), def = b.def || k.def;
  KB_LAYOUT.rot.forEach((key, i) => { const ab = b.rot[i]; put(key, 'rot', ab && !used.has(ab) ? ab : null); });
  put('6', 'def', def[0]); put('Ctrl+V', 'def', def[1]); put('Ctrl+6', 'def', def[2]);
  put('F', 'fill', b.f); if (b.sf) put('Shift+F', 'fill', b.sf);
  ['G', 'Shift+G', 'Ctrl+G'].forEach((key, i) => put(key, 'cd', b.g[i]));
  ['T', 'Shift+T', 'Ctrl+F'].forEach((key, i) => put(key, 'aoe', b.t[i]));
  put('Shift+V', 'stealth', k.bstealth);
  if (k.stealth) put('Mid-Left', 'stealth', k.stealth); put('Mid-Mid', 'util', k.interrupt);
  put('Low-Left', 'move', 'Auto-run'); put('Shift+Low-Left', 'move', k.speed); put('Ctrl+Low-Left', 'move', 'Mount');
  Object.entries(k.fix || {}).forEach(([key, ab]) => put(key, 'util', ab));
  Object.entries(b.set || {}).forEach(([key, [cat, ab]]) => put(key, cat, ab));
  /* everything else: first free key in KB_LAYOUT.order (keyboard, Shift+keyboard, then mouse) */
  const bound = new Set(Object.values(R).map(r => r.ab)), catOf = ab => Object.keys(KB_CAT).find(c => KB_CAT[c].includes(ab)) || 'util';
  [...(b.more || []), ...(b.fill || k.fill), ...(b.last || []), ...(k.swap || [])].forEach(ab => {
    const key = !bound.has(t(ab)) && KB_LAYOUT.order.find(x => !R[x]?.ab); if (!key) return;
    put(key, catOf(ab), ab); bound.add(t(ab));
  });
  R['Low-Left'].en = R['Ctrl+Low-Left'].en = null; R['Low-Left'].ab = 'Auto-run'; R['Ctrl+Low-Left'].ab = 'Mount';
  return R;
}
function keyboard(d, fac) {
  const R = kbRows(d, fac), id = 'kb' + d.id;
  const t = tr(styleOf(d.style), fac), nm = n => fac === 'rep' ? (KB_REP[n] ?? t(n)) : n, has = new Set(Object.values(R).map(r => r.ab));
  const picks = (BINDS[d.id].tree || KIT[d.style].tree).map(g => g.map(nm).filter(n => has.has(n))).filter(g => g.length);
  const pickNote = picks.length ? `<div class="note info"><b>Ability-tree picks:</b> these keys work only if you chose the ability in your tree. ${picks.map(g => g.length > 1 ? `Only one of ${g.slice(0, -1).map(n => `<b>${esc(n)}</b>`).join(', ')}${g.length > 2 ? ',' : ''} or <b>${esc(g[g.length - 1])}</b> at a time` : `<b>${esc(g[0])}</b>`).join('; ')}.</div>` : '';
  const keyRow = layer => ['1','2','3','4','5','6','R','T','F','G','V'].filter(k => R[layer + '+' + k] || !(layer === 'Shift' && /[1-6]/.test(k) || layer === 'Ctrl' && /[RT]/.test(k))).map(k => { const key = layer ? layer + '+' + k : k, r = R[key]; return `<div class="key ${r ? 'c-' + r.cat : 'c-free'}"><span class="kk">${esc(key)}</span><span class="ka">${r && r.ab ? esc(r.ab) : '<i>free</i>'}</span></div>`; }).join('');
  const mouse = layer => ['Mid','Low'].map(rw => ['Left','Mid','Right'].map(c => { const key = (layer ? layer + '+' : '') + rw + '-' + c, r = R[key]; return `<div class="key ${r ? 'c-' + r.cat : 'c-free'}"><span class="kk">${rw}-${c}</span><span class="ka">${r && r.ab ? esc(r.ab) : '<i>free</i>'}</span></div>`; }).join('')).join('');
  const layers = ['', 'Shift', 'Ctrl'];
  return `<div class="box kbbox"><div class="fac" role="group" aria-label="Modifier layer">${layers.map((l, i) => `<button class="all" data-kbl="${i}" data-kb="${id}" aria-pressed="${i === 0}">${l || 'No modifier'}</button>`).join('')}</div>
   ${layers.map((l, i) => `<div class="kbl" data-kb="${id}" data-l="${i}" ${i ? 'hidden' : ''}><div class="kbgrid">${keyRow(l)}</div><h3 style="margin-top:16px">Mouse side buttons ${l ? '(' + l + ')' : ''}</h3><div class="mgrid">${mouse(l)}</div></div>`).join('')}
   <div class="legend" style="margin-top:12px">${Object.entries(KB_LAYOUT.cats).map(([c, n]) => `<span><i class="c-${c}"></i>${n}</span>`).join('')}</div></div>
   ${BINDS[d.id].unbound ? `<div class="note info"><b>Not on a key yet:</b> ${BINDS[d.id].unbound.map(n => esc(nm(n))).join(', ')}.</div>` : ''}
   ${pickNote}
   <details><summary>Keybinds as a list</summary><table class="stack"><thead><tr><th>Key</th><th>Ability</th><th>Type</th></tr></thead><tbody>${Object.entries(R).filter(([, r]) => r.ab).map(([k, r]) => `<tr><td>${esc(k)}</td><td>${esc(r.ab)}</td><td>${KB_LAYOUT.cats[r.cat]}</td></tr>`).join('')}</tbody></table></details>`;
}
function keybindsPage() {
  const opts = DISC.flatMap(d => ['imp', 'rep'].map(f => `<option value="${d.id}-${f}">${specName(d, f)}</option>`)).join('');
  return `<div class="wrap" style="padding:30px 20px 40px"><div class="kicker">Your layout</div><h1>Keybind maps</h1>
   <p class="lede">Every spec mapped onto your keys: rotation on 1-5, V and R, the main defensive on 6, your spammable on F, cooldowns on G, AoE on T, battle-stealth on Shift+V, and stealth, interrupt and movement on the mouse's side buttons. Shift and Ctrl hold more of the same category.</p>
   <label for="kbsel" class="small mute">Pick a spec</label><br><select id="kbsel" class="search">${opts}</select><div id="kbout"></div>
   <h2>How the layout works</h2>
   <div class="grid"><div class="card"><h3>1-5, V, R: rotation</h3><p class="mute">Filled from the spec's priority list, top to bottom. Abilities already on F, G or T are not repeated.</p></div>
   <div class="card"><h3>6: defensives</h3><p class="mute">6 is the biggest personal defensive. The second is on Ctrl+V and the third on Ctrl+6.</p></div>
   <div class="card"><h3>G and T</h3><p class="mute">G is the main burst cooldown (Shift+G raid buff/adrenal). T is the primary AoE, with two more on Shift+T and Ctrl+F.</p></div>
   <div class="card"><h3>Fill order</h3><p class="mute">Every other ability takes the first free key: 1-5, V, R, F, G and T, then the letter keys with Shift. Shift+1 to Shift+6, Ctrl+R and Ctrl+T are never used. The mouse is used only when those are full.</p></div>
   <div class="card"><h3>Mouse grid</h3><p class="mute">Mid-Left stealth, Mid-Mid interrupt, Low-Left auto-run, Shift+Low-Left speed, Ctrl+Low-Left mount. The other buttons take whatever does not fit on the keyboard, starting with Mid-Right. The upper row is not used.</p></div></div>
   <div class="note info">Classes with no real stealth get a useful substitute on Shift+V (for example Phase Walk, Entrench or a jump). Mid-Left then holds something else or stays free: Snipers and Gunslingers have Take Cover there with Crouch on Shift+Mid-Left, and Marauders and Sentinels have their leap.</div></div>`;
}

/* ---------- Flashpoints and Operations ---------- */
const DIFF = {sm:'Story', vm:'Veteran', mm:'Master'};
function contentIndex(list, kind) {
  const isFp = kind === 'fp';
  return `<div class="wrap" style="padding:30px 20px 40px"><h1>${isFp ? 'Flashpoints' : 'Operations'}</h1>
   <p class="lede">${isFp ? 'Every Flashpoint, with Story/Solo, Veteran and Master differences on one page.' : 'Every Operation and lair boss, with Story, Veteran and Master/Nightmare differences on one page.'}</p>
   <input class="search" id="q" type="search" placeholder="Search by name, planet or boss" aria-label="Search">
   <div class="grid" id="list">${list.map(x => `<a class="card" href="#${kind}-${x.id}" data-s="${esc((x.name + ' ' + x.setting + ' ' + x.bosses.map(b => b.n).join(' ')).toLowerCase())}"><h3>${esc(x.name)}</h3><p class="mute small">${esc(x.setting)}${x.faction && x.faction !== 'Both' ? ' · ' + esc(x.faction) : ''}</p><p class="small">${x.bosses.length} boss${x.bosses.length > 1 ? 'es' : ''} · ${x.diffs.join(', ')}</p>${x.isNew ? '<span class="pill imp">New in 8.0</span>' : ''}</a>`).join('')}</div></div>`;
}
function content(x, kind) {
  if (!x) return notFound();
  document.documentElement.style.setProperty('--c1', kind === 'op' ? '#ff6b6b' : '#e8b75a');
  const back = kind === 'fp' ? '#flashpoints' : '#operations';
  return `<div class="wrap" style="padding:26px 20px 40px">
   <div class="crumbs"><a href="${back}">${kind === 'fp' ? 'Flashpoints' : 'Operations'}</a> / ${esc(x.name)}</div>
   <h1>${esc(x.name)}</h1>
   <div class="tagrow"><span class="pill">${esc(x.setting)}</span>${x.faction ? `<span class="pill">${esc(x.faction)}</span>` : ''}${x.size ? `<span class="pill">${esc(x.size)}</span>` : ''}${x.rel ? `<span class="pill">Added in ${esc(x.rel)}</span>` : ''}${x.diffs.map(d => `<span class="pill">${d}</span>`).join('')}</div>
   <p class="lede">${x.intro}</p>
   ${x.note ? `<div class="note">${x.note}</div>` : ''}
   <h2>How the difficulties differ</h2>
   <div class="diff">${x.diffNotes.map(([k, v]) => `<div class="d-${k}"><b>${DIFF[k] || k}</b>${v}</div>`).join('')}</div>
   <nav class="sub" aria-label="Bosses">${x.bosses.map((b, i) => `<a href="#b${i}" data-jump="b${i}">${esc(b.n)}</a>`).join('')}</nav>
   ${x.bosses.map((b, i) => `<section class="boss" id="b${i}"><h3><span class="bn">Boss ${i+1}</span>${esc(b.n)}</h3>
     ${b.diag ? ART.diagram(b.diag, b.n + ' positioning diagram') : ''}
     <ul>${b.m.map(m => `<li>${m}</li>`).join('')}</ul>
     ${b.d ? `<div class="diff">${Object.entries(b.d).map(([k, v]) => `<div class="d-${k}"><b>${DIFF[k]}</b>${v}</div>`).join('')}</div>` : ''}
     ${b.roles ? `<p class="small"><span class="pill tank">Tank</span>${b.roles[0]} <br><span class="pill heal">Heal</span>${b.roles[1]} <br><span class="pill dps">DPS</span>${b.roles[2]}</p>` : ''}
   </section>`).join('')}
   ${x.tips ? `<h2>Tips</h2><ul>${x.tips.map(t => `<li>${t}</li>`).join('')}</ul>` : ''}
   <h2>Infographic prompt for Gemini</h2>
   <p class="small mute">Paste this into Gemini to generate a poster-style map of the instance. Diagrams above are drawn by the site; this is for a richer image.</p>
   <div class="prompt"><button data-copy>Copy</button><span>${esc(x.prompt || defaultPrompt(x))}</span></div>
  </div>`;
}
const defaultPrompt = x => `Create a dark sci-fi tactical infographic poster for the Star Wars: The Old Republic ${x.size ? 'operation' : 'flashpoint'} "${x.name}", set in ${x.setting}. Show a stylised top-down route map from entrance to final boss with numbered boss markers: ${x.bosses.map((b, i) => `${i+1}. ${b.n}`).join(', ')}. For each boss add a small icon and one-line mechanic callout. Use a deep charcoal background, glowing gold route lines, red hazard zones, blue tank markers, green healer markers and orange DPS markers. Clean holographic HUD style, legible labels, no copyrighted logos.`;

/* ---------- lookup, quiz, glossary ---------- */
function lookup() {
  const facs = faction === 'all' ? ['imp', 'rep'] : [faction];
  const rows = DISC.flatMap(d => facs.map(fac => { const st = styleOf(d.style), t = tr(st, fac); return {d, fac, name: specName(d, fac), a: t(d.new83.active[0]), ad: plain(fill(d.new83.active[1], t)).replace(/<[^>]+>/g, ''), p: t(d.new83.passive[0]), pd: plain(fill(d.new83.passive[1], t)).replace(/<[^>]+>/g, ''), tac: plain(t(d.gear.tactical)), imp: plain(t(d.gear.implants))}; }));
  return `<div class="wrap" style="padding:30px 20px 40px"><h1>Utility and tactical lookup</h1>
   <p class="lede">Every discipline's 8.0 level-83 abilities, recommended tactical and legendary implants in one searchable table.</p>
   ${facButtons()}<input class="search" id="q" type="search" placeholder="Search abilities, tacticals or specs" aria-label="Search">
   <div class="scroll"><table class="stack" id="list"><thead><tr><th>Spec</th><th>Level 83 active</th><th>Level 83 passive</th><th>Tactical</th><th>Legendary implants</th></tr></thead><tbody>
   ${rows.map(r => `<tr data-s="${esc((r.name + ' ' + r.a + ' ' + r.p + ' ' + r.tac + ' ' + r.imp).toLowerCase())}"><td><a href="${specHref(r.d, r.fac)}">${esc(r.name)}</a></td><td><b>${esc(r.a)}</b><br><span class="small mute">${esc(r.ad)}</span></td><td><b>${esc(r.p)}</b><br><span class="small mute">${esc(r.pd)}</span></td><td class="small">${esc(r.tac)}</td><td class="small">${esc(r.imp)}</td></tr>`).join('')}
   </tbody></table></div></div>`;
}
function quiz() {
  return `<div class="wrap quiz" style="padding:30px 20px 40px"><h1>Class picker</h1><p class="lede">Answer six quick questions and get three spec suggestions with links.</p>
   ${GUIDES.quiz.map((q, i) => `<div class="q"><h3>${i+1}. ${q.q}</h3><div class="opts" role="group">${q.a.map((a, j) => `<button aria-pressed="false" data-q="${i}" data-a="${j}">${a[0]}</button>`).join('')}</div></div>`).join('')}
   <div id="res"></div></div>`;
}
function scoreQuiz(ans) {
  const w = {}; ans.forEach((j, i) => { if (j == null) return; Object.entries(GUIDES.quiz[i].a[j][1]).forEach(([k, v]) => w[k] = (w[k] || 0) + v); });
  const facs = w.imp ? ['imp'] : w.rep ? ['rep'] : ['imp', 'rep'];
  const sc = DISC.map(d => { const st = styleOf(d.style); let s = (w[d.role] || 0) * 2;
    s += st.range.startsWith('Melee') ? (w.melee || 0) : (w.ranged || 0);
    s += st.kind === 'Force' ? (w.force || 0) : (w.tech || 0);
    s += d.diff === 1 ? (w.easy || 0) : d.diff === 2 ? (w.mid || 0) : (w.hard || 0);
    if (/Burst/.test(d.dmg)) s += w.burst || 0; if (/over time|Bleed/.test(d.dmg)) s += w.dot || 0; if (/AoE|Probe/.test(d.dmg)) s += w.aoe || 0;
    return {d, s}; }).sort((a, b) => b.s - a.s).slice(0, 3);
  return `<h2>Your top three</h2><div class="specs">${sc.map(x => facs.map(f => specCard(x.d, f)).join('')).join('')}</div>`;
}
function glossary() {
  return `<div class="wrap" style="padding:30px 20px 40px"><h1>Glossary</h1><p class="lede">MMO and SWTOR terms in plain language, including what's new in 8.0.</p>
   <input class="search" id="q" type="search" placeholder="Search terms" aria-label="Search"><dl class="glossary" id="list">${GUIDES.glossary.map(([k, v]) => `<div data-s="${esc((k + ' ' + v).toLowerCase())}"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></div>`;
}
function more() {
  const c = [['#changes','8.0 changes','Everything new in Masters of the Force.'],['#gearing','Gearing guide','Currencies, item ratings and the path to 380.'],['#keybinds','Keybind maps','Every spec mapped to your keyboard and mouse layout.'],['#trainer','Keybind trainer','Practise any spec\'s opener, rotation and defensives on your own keys.'],['#ventures','Ventures guide','Classic and Expert Ventures: rules, rewards, consumables and vendors.'],['#venture-stages','Classic Venture checklist','Every Stage 1-5 objective by planet, with Dynamic Encounters. Tick as you go.'],['#challenge-tokens','Challenge Token farming','Where Venture tokens come from and how to get more.'],['#lookup','Utility and tactical lookup','All level-83 abilities and tacticals, searchable.'],['#quiz','Class picker','Find a spec that fits how you like to play.'],['#glossary','Glossary','MMO and SWTOR terms explained.'],['#new-tank','New Tank Guide','Threat, positioning and cooldowns.'],['#new-healer','New Healer Guide','Triage, resources and screen setup.'],['#sources','Sources and accuracy','Where the information comes from.']];
  return `<div class="wrap" style="padding:30px 20px 40px"><h1>More guides</h1><div class="grid">${c.map(x => `<a class="card" href="${x[0]}"><h3>${x[1]}</h3><p class="mute">${x[2]}</p></a>`).join('')}</div></div>`;
}
function guidePage(g) {
  return `<div class="wrap" style="padding:30px 20px 40px"><div class="kicker">${g.kicker}</div><h1>${g.title}</h1>${plain(injectDiags(g.html))}</div>`;
}
const notFound = () => `<div class="wrap" style="padding:60px 20px"><h1>Not found</h1><p><a href="#home">Back to news</a></p></div>`;
const barRows = rows => rows.map(([l, v, txt]) => `<div class="row"><span>${l}</span><span class="tr"><i style="width:${v}%"></i></span><span class="small mute">${txt}</span></div>`).join('');

/* ---------- Classic Venture stage checklist ---------- */
const VCAT = {Story:'st', Exploration:'ex', Combat:'cb', General:'gn'};
function vClass() { let id = null; try { id = localStorage.getItem('ht-vclass'); } catch (e) {} return VENTURE_CLASSES.find(c => c.id === id) || VENTURE_CLASSES.find(c => c.id === 'smuggler'); }
function vProg(id) { try { return new Set(JSON.parse(localStorage.getItem('ht-vprog-' + id) || '[]')); } catch (e) { return new Set(); } }
function poiMap(name) {
  const m = (window.VENTURE_MAPS || {})[name]; if (!m) return '';
  if (!m.box) return `<details class="debox" open><summary>Directions: ${esc(name)} discoveries</summary>${m.routes.map(r => `<p><b>${esc(r[0])}</b></p><div class="route">${r[1].split(' › ').map((x, i) => `<span class="rstep"><i>${i+1}</i>${esc(x.charAt(0).toUpperCase() + x.slice(1))}</span>`).join('<span class="arrow" aria-hidden="true">›</span>')}</div>`).join('')}<p class="small mute">${esc(m.note)}</p></details>`;
  const [x0, y0, x1, y1] = m.box, W = 600, H = Math.round(W * (y1 - y0) / (x1 - x0)), sx = x => (x - x0) / (x1 - x0) * W, sy = y => (y - y0) / (y1 - y0) * H;
  const col = {goal:'var(--c1)', hub:'#6fd3ff', ref:'#8a96a8'};
  const grid = [];
  for (let x = Math.ceil(x0 / 250) * 250; x <= x1; x += 250) grid.push(`<line x1="${sx(x)}" y1="0" x2="${sx(x)}" y2="${H}" stroke="#ffffff12"/><text x="${sx(x)+3}" y="${H-4}" font-size="10" fill="#8a96a8">${x}</text>`);
  for (let y = Math.ceil(y0 / 250) * 250; y <= y1; y += 250) grid.push(`<line x1="0" y1="${sy(y)}" x2="${W}" y2="${sy(y)}" stroke="#ffffff12"/><text x="3" y="${sy(y)-3}" font-size="10" fill="#8a96a8">${y}</text>`);
  const pts = m.pts.map(p => { const X = sx(p.x), Y = sy(p.y), right = X < W - 170; return `<g>${p.k==='goal'?`<circle cx="${X}" cy="${Y}" r="16" fill="none" stroke="${col.goal}" stroke-dasharray="3 3"/>`:''}<circle cx="${X}" cy="${Y}" r="${p.k==='goal'?7:5}" fill="${col[p.k]}"/><text x="${right?X+12:X-12}" y="${Y+4}" text-anchor="${right?'start':'end'}" font-size="13" fill="${p.k==='goal'?'#fff':'#c9d2de'}" font-weight="${p.k==='goal'?700:400}">${esc(p.l)}</text><text x="${right?X+12:X-12}" y="${Y+18}" text-anchor="${right?'start':'end'}" font-size="10" fill="#8a96a8">(${p.x}, ${p.y})</text></g>`; }).join('');
  return `<details class="debox" open><summary>${m.pts.length > 1 ? 'Map' : 'Map and directions'}: ${esc(name)} discoveries</summary>
   <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Schematic map of ${esc(name)} points of interest" style="width:100%;height:auto;background:#0b1018;border:1px solid var(--line);border-radius:10px;margin-top:8px">${grid.join('')}<text x="${W-8}" y="16" text-anchor="end" font-size="11" fill="#8a96a8">N ↑ (x east, y south)</text>${pts}</svg>
   <ul>${m.routes.map(r => `<li><b>${esc(r[0])}</b>: ${esc(r[1])}</li>`).join('')}</ul><p class="small mute">${esc(m.note)}</p></details>`;
}
function deBlock(name) {
  const d = VENTURE_DES.find(x => x.name === name); if (!d) return '';
  return `<details class="debox"><summary>Dynamic Encounters on ${esc(d.name)}: ${esc(d.total)}</summary>
   <p class="small mute">Needed: ${esc(d.need)}. Encounters respawn, so repeats count toward the total. ${d.reward ? 'Doing every one earns the ' + esc(d.reward) + '.' : ''}</p>
   <table class="stack"><tbody>${d.des.map(x => `<tr><th>${esc(x[0])}</th><td>${esc(x[1])}</td></tr>`).join('')}</tbody></table>
   ${d.ach.length ? `<p class="small"><b>Achievements:</b></p><ul>${d.ach.map(a => `<li><b>${esc(a[0])}</b>: ${esc(a[1])}</li>`).join('')}</ul>` : ''}</details>`;
}
function ventureStages() {
  const c = vClass(), done = vProg(c.id);
  const all = c.stages.reduce((n, st) => n + st.planets.reduce((m, p) => m + p.items.length, 0), 0);
  return `<div class="wrap" style="padding:30px 20px 40px"><div class="kicker">Classic Venture checklist</div><h1>Classic Venture objectives by stage and planet</h1>
  <p class="lede">Every Classic Venture objective for Stages 1 to 5, grouped by planet so you can clear a world in one visit. Tick them off as you go; your ticks are saved in this browser for each origin.</p>
  <div class="vpick" role="group" aria-label="Origin story">${VENTURE_CLASSES.map(x => `<button class="pill ${x.fac}" data-vclass="${x.id}" aria-pressed="${x.id === c.id}">${esc(x.name)}</button>`).join('')}</div>
  <p class="small mute">${esc(c.name)}: <b id="vcount">${done.size}</b> of ${all} objectives ticked. <button class="linkbtn" data-vreset="${c.id}">Clear ticks</button></p>
  ${c.note ? `<div class="note">${esc(c.note)}</div>` : ''}
  <div class="legend vleg"><span class="vt st">Story</span><span class="vt ex">Exploration</span><span class="vt cb">Combat</span><span class="vt gn">General</span></div>
  ${c.stages.map(st => `<h2 id="vs${st.n}">Stage ${st.n}</h2><div class="vgrid">${st.planets.map((p, pi) => `<div class="box vplanet"><h3>${esc(p.name)}</h3><ul class="vlist">${p.items.map((it, ii) => { const k = `${st.n}-${pi}-${ii}`; return `<li><label><input type="checkbox" data-vk="${k}" ${done.has(k) ? 'checked' : ''}><span class="vt ${VCAT[it[0]]}">${it[0]}</span> <span>${esc(it[1])}</span></label></li>`; }).join('')}</ul>${poiMap(p.name)}${deBlock(p.name)}</div>`).join('')}</div>`).join('')}
  <h2>Tips that save hours</h2><ul>
   <li>Classic stages only open in order, but objectives inside a stage can be done in any order. Clear each planet's list before you leave it; flying back costs more than a few extra kills.</li>
   <li>Kill objectives count enemies of the named type anywhere in the zone. Do them while running the planetary arc rather than as a separate grind.</li>
   <li>Flashpoint objectives accept Story mode. Run them solo from the Fleet terminal.</li>
   <li>Item-rating goals are easy with Venture vendor gear bought with <a href="#challenge-tokens">Challenge Tokens</a>.</li>
   <li>Stage 5's event objective: one regular Bounty Contract, any Relics of the Gree mission, or any Rakghoul Resurgence mission is quickest, whichever event is live.</li>
   <li>Your exact objective text is in the Legacy Window (Y). If a line here differs, the game wins.</li></ul>
  <p class="small mute">Sources: TodayinTOR Venture guides for <a href="https://todayintor.com/2026/09/12/swtor-jedi-knight-venture-guide/">Jedi Knight</a>, <a href="https://todayintor.com/2026/09/21/swtor-jedi-consular-venture-guide/">Jedi Consular</a>, <a href="https://todayintor.com/2026/09/27/swtor-smuggler-venture-guide/">Smuggler</a>, <a href="https://todayintor.com/2026/10/07/swtor-trooper-venture-guide/">Trooper</a>, <a href="https://todayintor.com/2026/10/08/swtor-sith-warrior-venture-guide/">Sith Warrior</a>, <a href="https://todayintor.com/2026/10/02/swtor-sith-inquisitor-venture-guide/">Sith Inquisitor</a>, <a href="https://todayintor.com/2026/09/25/swtor-bounty-hunter-venture-guide/">Bounty Hunter</a>, <a href="https://todayintor.com/2026/09/12/swtor-imperial-agent-venture-guide/">Imperial Agent</a>; their Dynamic Encounter guides (<a href="https://todayintor.com/2024/12/13/swtor-dynamic-encounter-achievement-guide/">index</a>); and the official <a href="https://www.swtor.com/patchnotes/game-update-8-0b/">8.0b patch notes</a> (Stage 4 login objective lowered to 1).</p></div>`;
}

/* ---------- router ---------- */
/* what the trainer needs to know about a spec: names and keys for one faction */
function trainerCtx(id, fac) {
  const d = discOf(id), t = tr(styleOf(d.style), fac), [c1, c2] = d.pal[fac];
  document.documentElement.style.setProperty('--c1', c1); document.documentElement.style.setProperty('--c2', c2);
  return {d, fac, esc, title: specName(d, fac), href: specHref(d, fac), name: n => fac === 'rep' ? (KB_REP[n] ?? t(n)) : n, fill: x => fill(x, t), binds: kbRows(d, fac),
    list: [['tank', 'Tanks'], ['heal', 'Healers'], ['dps', 'Damage']].map(([r, l]) => [l, DISC.filter(x => x.role === r && TRAIN[x.id]).flatMap(x => ['imp', 'rep'].map(y => [`${x.id}-${y}`, specName(x, y)]))])};
}
function route() {
  const h = (curHash || '#home').slice(1);
  document.documentElement.style.setProperty('--c1', '#e8b75a'); document.documentElement.style.setProperty('--c2', '#7f5a1e');
  TRAINER.off?.();
  let html, nav = h, tctx;
  let m;
  if (h === 'home' || h === '') html = home();
  else if (h === 'specs') html = specs();
  else if ((m = specBySlug(h.replace(/^spec-/, '')))) { html = spec(...m); nav = 'specs'; }
  else if ((m = h.match(/^spec-([a-z]+)-(imp|rep)$/))) {
    const d = discOf(m[1]), own = d && specHref(d, m[2]);
    if (own && own !== '#' + h) { curHash = own; try { history.replaceState(null, '', own); } catch (e) {} } // old address: show the page's own one
    html = spec(m[1], m[2]); nav = 'specs';
  }
  else if ((m = h.match(/^trainer(?:-([a-z]+)-(imp|rep)(?:-(who|group|opener|rot|packs|calls))?)?$/)) && TRAIN[m[1] || 'shieldtech']) { tctx = trainerCtx(m[1] || 'shieldtech', m[2] || 'rep'); tctx.drill = m[3]; html = TRAINER.html(tctx); nav = 'specs'; }
  else if (h === 'flashpoints') html = contentIndex(FLASHPOINTS, 'fp');
  else if (h === 'operations') html = contentIndex(OPERATIONS, 'op');
  else if ((m = h.match(/^fp-([a-z0-9-]+)$/))) { html = content(FLASHPOINTS.find(x => x.id === m[1]), 'fp'); nav = 'flashpoints'; }
  else if ((m = h.match(/^op-([a-z0-9-]+)$/))) { html = content(OPERATIONS.find(x => x.id === m[1]), 'op'); nav = 'operations'; }
  else if (GUIDES[h] && GUIDES[h].html) html = guidePage(GUIDES[h]);
  else if (h === 'venture-stages') { html = ventureStages(); nav = 'more'; }
  else if (h === 'lookup') { html = lookup(); nav = 'more'; }
  else if (h === 'keybinds') { html = keybindsPage(); nav = 'more'; }
  else if (h === 'quiz') { html = quiz(); nav = 'more'; }
  else if (h === 'glossary') { html = glossary(); nav = 'more'; }
  else if (h === 'sources') { html = `<div class="wrap" style="padding:30px 20px 40px"><h1>Sources and accuracy</h1>${GUIDES.sources}</div>`; nav = 'more'; }
  else if (h === 'more') html = more();
  else if (/^(s-|b\d)/.test(h)) return; // in-page anchors
  else html = notFound();
  app.innerHTML = html; setNav(nav); window.scrollTo(0, 0); after(h); if (tctx) TRAINER.init(tctx); spy();
}
function after(h) {
  /* phone layout hides table headers, so each cell carries its column name for the CSS to show */
  document.querySelectorAll('table.stack').forEach(tb => { const hs = [...tb.querySelectorAll('thead th')].map(x => x.textContent.trim()); tb.querySelectorAll('tbody td').forEach(td => { const l = hs[td.cellIndex]; if (l) td.dataset.l = l; }); });
  const bb = $('#balbars'); if (bb) bb.innerHTML = barRows([['Bloody Slashes (Mara)', 100, '+70%'],['Ravage (Jugg/Mara)', 43, '+30%'],['Ambush (Sniper)', 43, '+30%'],['Heatseeker (Merc)', 43, '+30%'],['Jugg bleeds/burns', 36, '+25%'],['Raging Burst', 29, '+20%'],['Toxic Blast (Op)', 29, '+20%'],['Stormwatch (Sorc)', 94, '−66%']]);
  const ir = $('#irbars'); if (ir) ir.innerHTML = barRows([['352 green', 18, 'start'],['356 blue', 30, ''],['362 milestone', 46, 'Shards'],['370 breakpoint', 68, 'alts'],['372 purple', 74, 'Shards'],['380 max', 100, 'stats']]);
  const hb = $('#healbars'); if (hb) hb.innerHTML = barRows([['Tank', 60, 'most'],['Group / raid', 30, ''],['Yourself', 10, 'always']]);
  document.querySelectorAll('[data-kbl]').forEach(b => b.addEventListener('click', () => { const id = b.dataset.kb; document.querySelectorAll(`[data-kb="${id}"][data-kbl]`).forEach(x => x.setAttribute('aria-pressed', x === b)); document.querySelectorAll(`.kbl[data-kb="${id}"]`).forEach(x => x.hidden = x.dataset.l !== b.dataset.kbl); }));
  const ks = h === 'kbsel-only' ? null : $('#kbsel'); if (ks) { const show = () => { const [i, f] = ks.value.split('-'); $('#kbout').innerHTML = `<h2>${specName(discOf(i), f)}</h2>` + keyboard(discOf(i), f) + `<p><a href="${specHref(discOf(i), f)}">Open the full spec guide</a></p>`; after('kbsel-only'); }; let saved = null; try { saved = localStorage.getItem('ht-kbspec'); } catch (e) {} if (saved && [...ks.options].some(o => o.value === saved)) ks.value = saved; ks.addEventListener('change', () => { try { localStorage.setItem('ht-kbspec', ks.value); } catch (e) {} show(); }); show(); }
  const q = $('#q'), list = $('#list');
  if (q && list) q.addEventListener('input', () => { const v = q.value.toLowerCase().trim(); list.querySelectorAll('[data-s]').forEach(el => el.style.display = !v || el.dataset.s.includes(v) ? '' : 'none'); });
  document.querySelectorAll('.fac button:not([data-kbl])').forEach(b => b.addEventListener('click', () => { faction = b.dataset.f; try { localStorage.setItem('ht-faction', faction); } catch (e) {} route(); }));
  document.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', () => { navigator.clipboard?.writeText(b.nextElementSibling.textContent).then(() => b.textContent = 'Copied', () => b.textContent = 'Select and copy'); }));
  document.querySelectorAll('.sub a').forEach(a => a.addEventListener('click', e => { e.preventDefault(); document.getElementById(a.getAttribute('href').slice(1))?.scrollIntoView({behavior: 'smooth'}); }));
  document.querySelectorAll('[data-vclass]').forEach(b => b.addEventListener('click', () => { try { localStorage.setItem('ht-vclass', b.dataset.vclass); } catch (e) {} const y = window.scrollY; route(); window.scrollTo(0, y); }));
  document.querySelectorAll('[data-vk]').forEach(cb => cb.addEventListener('change', () => { const id = vClass().id, set = vProg(id); cb.checked ? set.add(cb.dataset.vk) : set.delete(cb.dataset.vk); try { localStorage.setItem('ht-vprog-' + id, JSON.stringify([...set])); } catch (e) {} const n = $('#vcount'); if (n) n.textContent = set.size; }));
  document.querySelectorAll('[data-vreset]').forEach(b => b.addEventListener('click', () => { try { localStorage.removeItem('ht-vprog-' + b.dataset.vreset); } catch (e) {} route(); }));
  if (h === 'quiz') { const ans = []; document.querySelectorAll('.opts button').forEach(b => b.addEventListener('click', () => { const i = +b.dataset.q; ans[i] = +b.dataset.a; b.parentElement.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#res').innerHTML = scoreQuiz(ans); })); }
}
addEventListener('hashchange', () => { curHash = location.hash || '#home'; route(); });
addEventListener('popstate', () => { curHash = location.hash || '#home'; route(); });
addEventListener('claude:export', e => { const l = document.querySelectorAll('#list [data-s]'); if (l.length) e.detail.setRows('#list', [...l].map(el => ({Item: el.textContent.trim().slice(0, 300)}))); });
route();
}
