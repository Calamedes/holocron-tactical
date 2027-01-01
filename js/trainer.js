/* Keybind trainer. app.js calls TRAINER.html() for the page and TRAINER.init() once it is on screen, and passes its helpers in ctx. */
window.TRAINER = (() => {
  const GCD = 1.5, MAX = 85;
  const KEYS = ['1','2','3','4','5','6','R','T','F','G','V'], SLOTS = ['Up','Mid','Low'].flatMap(r => ['Left','Mid','Right'].map(c => r + '-' + c));
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem('ht-tr-' + k)) ?? d; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem('ht-tr-' + k, JSON.stringify(v)); } catch (e) {} };
  const DRILLS = {opener:['Opener','Press the opener in order.'], rot:['Rotation','A practice boss. Press the best ability for what you see, 30 times.'], absorb:['Emergency absorb','A big hit is coming and your main absorb is on cooldown.'], calls:['Defense calls','Read what is about to happen and press the right answer.']};
  const opts = {drill:'opener', help:'show', start:'far', level:MAX};
  let run = null;

  function html(ctx) {
    Object.assign(opts, load('opts', {}));
    const {d, fac, esc, name, title, href} = ctx, seg = (key, label, list) => `<fieldset class="trseg"><legend>${label}</legend>${list.map(([v, l]) => `<button type="button" data-tro="${key}" data-v="${v}" aria-pressed="${String(opts[key]) === v}">${l}</button>`).join('')}</fieldset>`;
    return `<div class="wrap trainer"><div class="crumbs"><a href="${href}">${esc(title)}</a> / Trainer</div>
     <h1>${esc(title)} trainer</h1>
     <p class="lede">Practise on your own keys. Press them on your keyboard and mouse, or tap the pad.</p>
     <div class="trset">${seg('drill', 'Drill', Object.entries(DRILLS).map(([k, v]) => [k, v[0]]))}
      ${seg('help', 'Help', [['show','Show ability and key'],['name','Ability only'],['none','From memory']])}
      <div id="trstart">${seg('start', 'Opener starts', [['far','At range'],['near','Close, cooldown reset'],['noreset','Close, no reset']])}</div>
      <label class="trlv">Your level <input type="number" id="trlv" min="15" max="${MAX}" value="${opts.level}" inputmode="numeric"></label></div>
     <section class="trstage" id="trstage" tabindex="-1" aria-label="Practice area"><div class="trhint" id="trhint"></div>
      <div id="trstate"></div><div class="trprompt" id="trprompt"></div>
      <p class="trmsg" id="trmsg" role="status"></p>
      <div class="tracts"><button type="button" class="btn" id="trgo">Start</button><span class="mute" id="trscore"></span></div></section>
     <div class="trpads" id="trpad"></div>
     <details id="trteach"><summary>Set up mouse side buttons</summary><p>These are already set: Mid-Left (F4), Mid-Mid (F5), and Low-Left, Low-Mid and Low-Right (7, 8 and 9). F5 won't reload the page while a drill is running. To set another button, pick a position, then press that button on your mouse. If nothing happens, the browser can't see that button, so tap the pad instead.</p>
      <div class="mgrid" id="trslots"></div><p class="small" id="trteachmsg" role="status"></p><button type="button" class="btn ghost" id="trforget">Reset mouse setup</button></details>
     <details><summary>What the practice boss simplifies</summary><p>Cooldowns and procs follow the 8.0 tooltips where we have them. Energy costs, energy regeneration, how often you shield, and the ${esc(name('Shatter Slug'))} cooldown are estimates, and alacrity is left out. It trains what to press next; it does not predict damage or survival.</p></details></div>`;
  }

  function init(ctx) {
    stop();
    const T = TRAIN[ctx.d.id], $ = s => document.querySelector(s), {esc, name, fill, binds} = ctx;
    const stage = $('#trstage');
    const lvOf = n => T.lv[n] ?? 1, has = n => lvOf(n) <= opts.level;
    /* the ability actually on this key at your level, or null */
    const own = n => has(n) ? n : T.before[n] && has(T.before[n]) ? T.before[n] : null;
    const slotOf = n => { const base = Object.keys(T.before).find(k => T.before[k] === n) || n; return Object.keys(binds).find(k => binds[k].ab === name(base)) || null; };
    /* text that names an ability you do not have yet names the one you do */
    const txt = s => fill(s.replace(/\{([^}]+)\}/g, (m, n) => own(n) ? '{' + own(n) + '}' : m));
    const keyAbility = key => { const r = binds[key]; if (!r || !r.ab) return null; for (const n of Object.keys(T.lv)) if (name(n) === r.ab) return own(n); return undefined; };
    const label = key => { const a = keyAbility(key); return a ? name(a) : a === null ? '' : binds[key]?.ab || ''; };
    const steps = list => list.map(([n, why, kind]) => ({n: own(n), why, kind})).filter(s => s.n);
    const msg = (t, c = '') => { const m = $('#trmsg'); m.className = 'trmsg ' + c; m.innerHTML = t; };
    /* The prompt has already moved on when this shows, so it always says which press it is about. With full help the reason sits under the current prompt instead. */
    const right = (n, why) => msg(`<b>Last press, ${esc(name(n))}:</b> ${opts.help === 'show' ? 'right.' : txt(why)}`, 'ok last');
    const reason = why => opts.help === 'show' && why ? `<p class="trwhy">${txt(why)}</p>` : '';
    const kbd = k => `<kbd>${esc(k || 'no key')}</kbd>`;

    function pad() {
      const want = run && opts.help === 'show' ? run.want?.() : null, wk = want && slotOf(want), names = !run || opts.help === 'show';
      const b = key => { const l = label(key); return `<button type="button" class="key c-${binds[key]?.ab ? binds[key].cat : 'free'}${wk === key ? ' want' : ''}" data-trk="${key}" ${binds[key]?.ab ? '' : 'disabled'}><span class="kk">${esc(key)}</span><span class="ka">${names ? esc(l) || '<i>free</i>' : ''}</span></button>`; };
      const shift = [...KEYS.slice(0, 6), 'R','T','F','G','V'].map(k => 'Shift+' + k), ctrl = ['6','F','G','T','V'].map(k => 'Ctrl+' + k);
      const mx = ['Shift+', 'Ctrl+'].flatMap(m => SLOTS.map(x => m + x));
      $('#trpad').innerHTML = `<div><h2>Keyboard</h2><div class="kbgrid">${[...KEYS, ...shift, ...ctrl].filter(k => binds[k]?.ab).map(b).join('')}</div></div><div><h2>Mouse side buttons</h2><div class="mgrid">${SLOTS.map(b).join('')}</div><div class="mgrid trmx">${mx.filter(k => binds[k]?.ab).map(b).join('')}</div></div>`;
    }
    /* buttons the person taught, on top of the keys their mouse is known to send */
    const taught = () => load('mouse', {}), mouse = () => ({...KB_LAYOUT.mouse, ...taught()});
    function slots(active) { const m = mouse(), t = Object.values(m); $('#trslots').innerHTML = SLOTS.map(s => `<button type="button" class="key" data-trs="${s}" aria-pressed="${s === active}"><span class="kk">${s}</span><span class="ka">${s === active ? 'Press it now' : t.includes(s) ? 'Set' : 'Not set'}</span></button>`).join(''); }
    let teaching = null;

    const score = () => { $('#trscore').textContent = run ? `${run.hit} right, ${run.miss} missed` : ''; };
    function hit() { run.hit++; score(); }
    function miss(t) { run.miss++; msg(t, 'bad'); score(); }
    function finish(extra = '') {
      const r = run, key = [ctx.d.id, opts.drill, opts.drill === 'opener' ? opts.start : '', opts.help, opts.level].join('|'), best = load('best', {}), old = best[key]?.m;
      run = null; if (old == null || r.miss < old) { best[key] = {m: r.miss}; save('best', best); }
      $('#trgo').textContent = 'Go again'; $('#trstate').innerHTML = ''; chain();
      $('#trprompt').innerHTML = `<b>${r.miss ? `${r.miss} missed` : 'Clean run'}</b><span>${r.hit} right. ${old == null ? 'First result saved.' : r.miss < old ? 'New best for these settings.' : `Best: ${old} missed.`}</span>`;
      const tip = r.miss ? '' : opts.help === 'show' ? 'Next, set Help to Ability only.' : opts.help === 'name' ? 'Next, try it from memory.' : 'You know this one.';
      msg(extra + tip, 'ok'); $('#trscore').textContent = ''; pad();
    }
    const ask = (n, count) => opts.help === 'none' ? `<b>${count}</b><span>What do you press?</span>` : `<b>${esc(name(n))}</b><span>${count}${opts.help === 'show' ? ` · ${kbd(slotOf(n))}` : ''}</span>`;

    /* ---------- fixed sequences: opener and emergency absorb ---------- */
    function sequence(list, o = {}) {
      let i = 0, shieldEnd = 0;
      const show = () => { const s = list[i]; $('#trprompt').innerHTML = ask(s.n, `Step ${i + 1} of ${list.length}`) + reason(s.why); chain(i); pad(); };
      run = {hit: 0, miss: 0, want: () => list[i].n, press(n) {
        const s = list[i];
        if (n !== s.n) return miss(opts.help === 'none' ? `Not ${esc(name(n))}. Try again.` : `That was ${esc(name(n))}. You want ${esc(name(s.n))} on ${kbd(slotOf(s.n))}.`);
        const left = shieldEnd - performance.now();
        if (o.hold === i && left > 0) return miss(`Too early. The 3s shield still has ${(left / 1000).toFixed(1)}s, so the two absorbs overlap. Wait for it.`);
        hit(); right(n, s.why);
        if (o.hold && i === 0) { const ms = 3000; shieldEnd = performance.now() + ms; $('#trstate').innerHTML = `<div class="trshield"><span>3s absorb shield</span><i style="animation:trbar ${ms}ms linear forwards"></i></div>`; }
        if (++i >= list.length) return finish(txt(o.done || '') + ' ');
        show();
      }};
      show();
    }

    /* ---------- defense calls ---------- */
    function calls() {
      const all = T.calls.filter(c => own(c[1]) && opts.level >= (c[3] || 0)), list = all.map(c => [Math.random(), c]).sort((a, b) => a[0] - b[0]).map(x => x[1]).slice(0, 10);
      let i = 0; const cur = () => own(list[i][1]);
      const show = () => { $('#trprompt').innerHTML = `<b class="trcall">${txt(list[i][0])}</b><span>${i + 1} of ${list.length}${opts.help === 'none' ? '' : ` · ${esc(name(cur()))}`}${opts.help === 'show' ? ` · ${kbd(slotOf(cur()))}` : ''}</span>${reason(list[i][2])}`; pad(); };
      run = {hit: 0, miss: 0, want: cur, press(n) {
        if (n !== cur()) return miss(`Not ${esc(name(n))}.${opts.help === 'none' ? ' Try again.' : ` Use ${esc(name(cur()))}.`}`);
        hit(); right(n, list[i][2]); if (++i >= list.length) return finish(); show();
      }};
      show();
    }

    /* ---------- rotation: a small simulation of the priority list ---------- */
    function rotation() {
      const PD = own('Payday'), FT = own('Heavy Flamethrower'), PHO = own('Personal Heavy Ordnance'), big = opts.level >= 83, total = 30;
      const s = {cd: {}, cells: 100, scr: 0, absorb: 0, proc: false, engine: 0, free: 0, reset: 0, adds: 0, miss: PHO ? (big ? 6 : 4) : 0, n: 0, shot: false};
      const cd = n => s.cd[n] || 0, ready = (n, cost = 0) => own(n) === n && cd(n) <= 0 && s.cells >= cost;
      const screen = () => { if (opts.level < 35) return; s.scr = Math.min(big ? 6 : 3, s.scr + 1); if (PD) s.cd[PD] = cd(PD) - 1; };
      const best = () => {
        if (PD && s.scr >= 3 && cd(PD) <= 0 && s.absorb <= 0) return [PD, `3 charges, off cooldown, and the last buff has ended.`];
        if (FT && !s.proc && ready(FT, 28)) return [FT, 'Ready without its proc, so use it now. That starts the cooldown the proc can reset.'];
        if (ready('Rocket Punch', 15)) return ['Rocket Punch', 'Off cooldown, and it builds a {Heat Screen} charge.'];
        if (ready('Rail Shot', 15)) return ['Rail Shot', 'Off cooldown, and it builds a {Heat Screen} charge.'];
        if (ready('Shatter Slug', 15)) return ['Shatter Slug', 'Off cooldown, and nothing above it is ready.'];
        if (FT && s.proc) return [FT, 'Its proc makes it free, and the attacks above it are on cooldown.'];
        if (s.adds > 0 && own('Flame Sweep') && (s.free || s.cells >= 50)) return ['Flame Sweep', 'Two or more targets, so it replaces {Flame Burst}.'];
        if (s.free || s.cells >= 50) return ['Flame Burst', s.free ? 'It is free, and nothing above it is ready.' : 'Filler: nothing above it is ready.'];
        return ['Rapid Shots', 'Under half energy, so use the free attack.'];
      };
      const pass = sec => {
        for (const k in s.cd) s.cd[k] = Math.max(0, s.cd[k] - sec);
        s.absorb = Math.max(0, s.absorb - sec); s.engine = Math.max(0, s.engine - sec); s.reset = Math.max(0, s.reset - sec); s.shot = false;
        s.cells = Math.min(100, s.cells + sec * (s.cells > 60 ? 5 : s.cells > 20 ? 3 : 2)); if (s.adds > 0) s.adds--; else if (own('Flame Sweep') && Math.random() < .06) s.adds = 5;
        if (Math.random() < .5) { screen(); if (opts.level >= 51 && s.reset <= 0 && Math.random() < .5 && cd('Rocket Punch') > 0) { s.cd['Rocket Punch'] = 0; s.reset = 7.5; } }
      };
      const use = n => {
        let sec = GCD;
        if (n === PD) { s.scr = Math.max(0, s.scr - 3); s.cd[n] = 15; s.absorb = 6; return; }
        if (n === FT) { s.cd[n] = 18; if (!s.proc) s.cells -= 28; s.proc = false; if (n === 'Heavy Flamethrower') sec = 3; }
        else if (n === 'Rocket Punch') { s.cd[n] = 9; s.cells -= 15; if (opts.level >= 23) screen(); }
        else if (n === 'Rail Shot') { s.cd[n] = 15; s.cells -= 15; if (opts.level >= 23) screen(); }
        else if (n === 'Shatter Slug') { s.cd[n] = 9; s.cells -= 15; }
        else if (n === 'Flame Burst' || n === 'Flame Sweep') { if (s.free) s.free--; else s.cells -= 18; }
        if (n !== FT && opts.level >= 43 && s.engine <= 0 && Math.random() < .75) { s.proc = true; s.cd[FT] = 0; s.engine = 15; }
        s.n++; pass(sec);
      };
      const show = () => {
        const [w, why] = best(), track = [PD, FT, 'Rocket Punch', 'Rail Shot', own('Shatter Slug')].filter(Boolean);
        $('#trstate').innerHTML = `<div class="trres"><span>${esc(name('Heat Screen'))}: <b>${s.scr}</b>${PD ? '' : ' (from level 35)'}</span><span>Energy: <b>${Math.round(s.cells)}%</b></span><span>Absorb buff: <b>${s.absorb > 0 ? s.absorb.toFixed(1) + 's' : 'off'}</b></span><span>Targets: <b>${s.adds > 0 ? '3' : '1'}</b></span>${s.free ? `<span>Free ${esc(name('Flame Burst'))}: <b>${s.free}</b></span>` : ''}${PHO ? `<span>Missiles: <b>${s.miss}</b></span>` : ''}</div>
         <div class="trcds">${track.map(n => `<span class="${cd(n) > 0 ? '' : n === PD && s.scr < 3 ? '' : 'up'}">${esc(name(n))} <b>${cd(n) > 0 ? Math.ceil(cd(n)) + 's' : n === PD && s.scr < 3 ? 'needs 3' : n === FT && s.proc ? 'proc' : 'ready'}</b></span>`).join('')}</div>`;
        $('#trprompt').innerHTML = ask(w, `${s.n + 1} of ${total}`) + reason(why); chain(Math.max(0, rotList().findIndex(x => x.n === w && (w !== FT || !!x.proc === s.proc)))); pad();
      };
      if (own('Rising Phoenix')) s.free = 2;
      run = {hit: 0, miss: 0, want: () => best()[0], press(n) {
        const [w, why] = best();
        if (n === PHO && n !== w) {
          if (!s.miss) return msg('No missiles left. They reload on a long cooldown.');
          if (s.shot) return msg('One missile per GCD. Press your next attack.');
          s.miss--; s.shot = true; if (big) { screen(); if (PD) s.cd[PD] = Math.max(0, cd(PD) - 3.5); } msg(big ? txt('Missile away: one {Heat Screen} charge, and {Payday} comes back 3.5s sooner.') : 'Missile away.', 'ok'); return show();
        }
        if (n !== w) return miss(opts.help === 'none' ? `Not ${esc(name(n))}. Look at what is ready.` : `${esc(name(w))} comes first. ${txt(why)}`);
        hit(); right(n, why); use(n); if (s.n >= total) return finish(); show();
      }};
      show();
    }

    /* the whole chain, kept above the drill; the rotation shows its priority order. From memory hides it while you play. */
    /* the reset proc is learned at 43, so before that a close opener never has it */
    const startKey = () => opts.start === 'near' && opts.level < 43 ? 'noreset' : opts.start;
    const rotList = () => T.prio.map(([n, note, proc]) => ({n: own(n), note, proc})).filter(x => x.n && (!x.proc || opts.level >= 43));
    function chain(at = -1) {
      const list = opts.drill === 'opener' ? steps(T.opener[startKey()]) : opts.drill === 'absorb' ? steps(opts.level >= 83 ? T.absorb : T.absorbLow) : opts.drill === 'rot' ? rotList() : [];
      const hide = run && opts.help === 'none', keys = !run || opts.help === 'show', rot = opts.drill === 'rot';
      $('#trhint').innerHTML = hide || !list.length ? '' : `<span class="trlead">${rot ? 'Priority, highest first' : 'Full chain'}</span><ol>${list.map((x, i) => `<li class="${i === at ? 'now' : !rot && i < at ? 'done' : ''}"${i === at ? ' aria-current="step"' : ''}>${esc(name(x.n))}${x.note ? ` (${x.note})` : ''}${keys ? ' ' + kbd(slotOf(x.n)) : ''}</li>`).join('')}</ol>`;
    }

    function idle() {
      stop(); const dr = DRILLS[opts.drill]; $('#trstart').hidden = opts.drill !== 'opener'; $('#trgo').textContent = 'Start'; $('#trstate').innerHTML = ''; $('#trscore').textContent = '';
      $('#trprompt').innerHTML = `<b>${dr[0]}</b><span>${dr[1]}</span>`;
      chain();
      msg(opts.drill === 'opener' && opts.start !== 'far' ? txt(opts.level < 43 ? 'The {Heavy Flamethrower} reset is a level 43 passive, so below that it stays on its 18s cooldown.' : opts.start === 'near' ? 'For when {Heavy Flamethrower} lights up again after your first few attacks.' : 'For when {Heavy Flamethrower} is still on cooldown after {Rail Shot}.') : opts.drill === 'absorb' && opts.level < 83 ? txt('Below level 83, {Energy Yield} does not reset {Payday}, so the last step waits for its own cooldown.') : ''); pad();
    }
    function start() {
      stop(); chain(); $('#trgo').textContent = 'Stop'; msg('');
      if (opts.drill === 'opener') sequence(steps(T.opener[startKey()]), {done: startKey() === 'noreset' && own('Explosive Fuel') ? 'Go to the priority list. Save {Explosive Fuel} for the moment {Heavy Flamethrower} is back.' : 'Now go to the priority list.'});
      else if (opts.drill === 'absorb') { const l = steps(opts.level >= 83 ? T.absorb : T.absorbLow); sequence(l, {hold: l.length === 4 ? 3 : 0, done: l.length === 4 ? '{Payday} now covers you for 6s.' : ''}); }
      else if (opts.drill === 'calls') calls(); else rotation();
      score(); stage.focus({preventScroll: true}); const r = stage.getBoundingClientRect(); if (r.top < 62 || r.top > innerHeight * .6) stage.scrollIntoView({block: 'start'});
    }

    /* ---------- input ---------- */
    const pressKey = key => { if (!run) return; const a = keyAbility(key); if (a) run.press(a); else if (binds[key]?.ab) miss(`${kbd(key)} is ${esc(binds[key].ab)}. Not this time.`); };
    const mods = e => (e.ctrlKey ? 'Ctrl+' : '') + (e.shiftKey ? 'Shift+' : '');
    const fromCode = (e, code) => { const m = mouse(), p = mods(e), s = m[p + code] || (m[code] && p + m[code]); if (s) return s; const k = code.replace(/^(Digit|Key)/, ''); return KEYS.includes(k) && k !== code ? p + k : null; };
    function teach(e, code) {
      const p = mods(e), k = code.replace(/^(Digit|Key)/, ''); if (/^(Shift|Control|Alt|Meta)/.test(code)) return;
      e.preventDefault(); const say = $('#trteachmsg');
      if (KEYS.includes(k) && !p && k !== code) { say.textContent = `That button sends ${k}, which is already one of your keyboard keys, so the trainer can't tell them apart. Tap the pad for this one.`; teaching = null; return slots(); }
      const m = taught(); for (const x in m) if (m[x] === teaching) delete m[x]; m[p + code] = teaching; save('mouse', m); say.textContent = `${teaching} is set.`; teaching = null; slots();
    }
    const live = () => { if (document.contains(stage)) return true; off(); return false; };
    const onKey = e => { if (!live() || e.repeat || e.metaKey || e.altKey) return;
      if (teaching) { if (e.key === 'Escape') { teaching = null; return slots(); } return teach(e, e.code); }
      if (!run || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
      if (e.key === 'Escape') return idle();
      const k = fromCode(e, e.code); if (k) { e.preventDefault(); pressKey(k); } };
    /* side buttons 4 and 5 are Back and Forward in a browser, so hold those while a drill runs */
    const onMouse = e => { if (!live() || e.button < 3) return; if (!teaching && !run) return; e.preventDefault(); if (e.type !== 'mousedown') return; const c = 'Btn' + e.button; if (teaching) return teach(e, c); const k = fromCode(e, c); if (k) pressKey(k); };
    const EV = ['mousedown', 'mouseup', 'auxclick'];
    function off() { stop(); removeEventListener('keydown', onKey, true); EV.forEach(x => removeEventListener(x, onMouse, true)); }
    TRAINER.off?.(); TRAINER.off = off;
    addEventListener('keydown', onKey, true); EV.forEach(x => addEventListener(x, onMouse, true));

    document.querySelectorAll('[data-tro]').forEach(b => b.addEventListener('click', () => { opts[b.dataset.tro] = b.dataset.v; save('opts', opts); document.querySelectorAll(`[data-tro="${b.dataset.tro}"]`).forEach(x => x.setAttribute('aria-pressed', x === b)); idle(); }));
    $('#trlv').addEventListener('change', e => { const v = Math.max(15, Math.min(MAX, Math.round(+e.target.value) || MAX)); e.target.value = v; opts.level = v; save('opts', opts); idle(); });
    $('#trgo').addEventListener('click', () => run ? idle() : start());
    $('#trpad').addEventListener('click', e => { const b = e.target.closest('[data-trk]'); if (b) pressKey(b.dataset.trk); });
    $('#trslots').addEventListener('click', e => { const b = e.target.closest('[data-trs]'); if (!b) return; if (run) idle(); teaching = b.dataset.trs; $('#trteachmsg').textContent = ''; slots(teaching); });
    $('#trforget').addEventListener('click', () => { save('mouse', {}); teaching = null; $('#trteachmsg').textContent = 'Mouse setup is back to the default.'; slots(); });
    slots(); idle();
  }
  function stop() { run = null; }
  return {html, init};
})();
