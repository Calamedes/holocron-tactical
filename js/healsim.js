/* Practice group for the healer trainers. make() is the fight itself (no page code, so it can be run on its own); ui() draws it.
   Each healer's numbers, advice and situations are in data/healers.js. Health is in percent of each person's own maximum. */
window.HEALSIM = (() => {
  const WHO = ['tank', 'you', 'd1', 'd2'], LABEL = {tank: 'Tank', you: 'You', d1: 'Melee DPS', d2: 'Ranged DPS'};
  const QUEUE = .5, GCD = 1.5, LEN = 90, PRE = 6;
  /* steady = tank damage per second, hit = size of the announced hits, gap = seconds between them */
  const PACE = {easy: {steady: 1.9, hit: .7, gap: 13}, normal: {steady: 2.7, hit: 1, gap: 10.5}, hard: {steady: 3.4, hit: 1.25, gap: 8.5}};
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  function make(H, o = {}) {
    const rnd = o.rnd || Math.random, level = o.level || 85, P0 = PACE[o.pace] || PACE.easy, AB = H.ab, grow = 1 + clamp((level - 25) / 40, 0, 1) * .6, pace = {steady: P0.steady * grow, hit: P0.hit * (1 + (grow - 1) * .55), gap: P0.gap}; /* more tools as you level, so more damage too */
    const s = {t: -PRE, res: 100, ta: H.tokens ? H.tokens.start : 0, gcd: 0, cast: null, queue: null, cd: {}, ch: {}, buff: {}, boss: 100, ev: null, over: null, log: [],
      u: WHO.map(id => ({id, label: LABEL[id], hp: 100, hot: {}, shield: 0, bad: null, dead: false, low: 100})),
      st: {heal: 0, waste: 0, casts: {}, idle: 0, busy: 0, dry: 0, hurtTank: 0, ready: {}, cleansed: 0, badTime: 0, dmg: 0, missed: 0}};
    const has = n => !!AB[n] && level >= (AB[n].lv || 1) && !(AB[n].until && level >= AB[n].until);
    const unit = id => s.u.find(x => x.id === id), live = () => s.u.filter(x => !x.dead);
    const cd = n => AB[n].charges ? (s.ch[n] ?? AB[n].charges) > 0 ? 0 : s.cd[n] || 0 : s.cd[n] || 0;
    const cost = n => typeof AB[n].cost === 'function' ? AB[n].cost(api) : AB[n].cost || 0;
    const can = n => { const a = AB[n]; if (!has(n)) return 'You have not learned this yet at your level.'; if (cd(n) > 0) return 'on cooldown'; if (a.ta < 0 && s.ta < -a.ta) return 'token'; if (s.res < cost(n)) return 'resource'; if (a.need) { const r = a.need(api); if (r) return r; } return ''; };
    const ready = n => has(n) && !can(n);
    const buff = (n, sec) => { s.buff[n] = Math.max(s.buff[n] || 0, sec); };
    const token = k => { if (H.tokens) s.ta = clamp(s.ta + k, 0, H.tokens.max(level)); };
    function heal(x, amt, src) {
      if (!x || x.dead || amt <= 0) return; if (H.healMod) amt *= H.healMod(api, src, x);
      const got = Math.min(100 - x.hp, amt); x.hp += got; s.st.heal += got; s.st.waste += amt - got;
    }
    const near = (x, n) => [x, ...live().filter(y => y !== x).sort((a, b) => a.hp - b.hp)].slice(0, n);
    function hot(x, n) { const a = AB[n].hot, h = x.hot[n]; x.hot[n] = {n: clamp((h ? h.n : 0) + 1, 1, a.max || 1), left: a.dur, next: h ? h.next : a.every}; }
    function hurt(x, amt) { if (x.dead) return; if (s.buff.guard && x.id === 'you') amt *= .8; const a = Math.min(x.shield, amt); x.shield -= a; x.hp -= amt - a; x.low = Math.min(x.low, Math.max(0, x.hp)); if (x.hp <= 0) { x.hp = 0; x.dead = true; x.hot = {}; x.bad = null; x.shield = 0; s.log.push(`${x.label} died at ${Math.max(0, Math.round(s.t))}s.`); } }
    /* one press lands: pay, start the cooldown, and do the instant part */
    function land(n, x) {
      const a = AB[n]; if (a.amt) (a.aoe ? near(x, a.aoe) : [x]).forEach(y => heal(y, a.amt, n)); if (a.hot) (a.hotAoe ? near(x, a.hotAoe) : [x]).forEach(y => hot(y, n));
      if (a.cleanse && x.bad) { x.bad = null; s.st.cleansed++; } if (a.dmg) s.st.dmg += a.dmg; if (a.ta > 0) token(a.ta); if (a.on) a.on(api, x);
    }
    function pay(n) { const a = AB[n]; s.res = clamp(s.res - cost(n), 0, 100); if (a.ta < 0) token(a.ta); if (a.cd) { if (a.charges) { const c = s.ch[n] ?? a.charges; if (c === a.charges) s.cd[n] = a.cd; s.ch[n] = c - 1; } else s.cd[n] = a.cd; } s.st.casts[n] = (s.st.casts[n] || 0) + 1; }
    function begin(n, x) {
      const a = AB[n], t = a.cast ? (a.instant && a.instant(api) ? 0 : a.cast) : 0;
      if (!a.off) s.gcd = GCD;
      if (a.chan) { pay(n); if (a.on) a.on(api, x); if (a.ta > 0) token(a.ta); s.cast = {n, x, left: a.chan, len: a.chan, chan: true, next: a.chan / a.ticks}; return; }
      if (t) { s.cast = {n, x, left: t, len: t}; return; }
      pay(n); land(n, x);
    }
    /* returns '' when it worked or is queued, or why it did not */
    function press(n, id) {
      const a = AB[n]; if (!a) return 'none'; const x = a.self ? unit('you') : unit(id) || unit('tank');
      if (!a.enemy && x.dead) return 'That person is down.'; if (a.block && a.block(x)) return 'They had a shield a moment ago and cannot get another one yet.';
      const no = can(n); if (no && !(no === 'on cooldown' && cd(n) <= QUEUE && !a.off)) return no;
      if (a.enemy && s.t < 0) return 'The fight has not started. Use the time for heals over time.';
      if (a.off) { if (s.cast && !s.cast.chan) return 'You are casting.'; begin(n, x); return ''; }
      const wait = Math.max(s.gcd, s.cast ? s.cast.left : 0, cd(n)); if (wait > QUEUE) return 'busy';
      if (wait > 0) { s.queue = {n, id}; return ''; }
      begin(n, x); return '';
    }
    /* ---------- the boss ---------- */
    const order = ['tankhit', 'group', 'bad', 'focus']; let evN = 0, evAt = 7;
    const EV = {
      tankhit: {say: 'Big hit on the tank', lead: 3, go: () => hurt(unit('tank'), 34 * pace.hit)},
      group: {say: 'Hit on the whole group', lead: 3, go: () => live().forEach(x => hurt(x, (x.id === 'tank' ? 16 : 27) * pace.hit))},
      focus: {say: 'Heavy fire on one damage dealer', lead: 2, go: e => { const x = unit(e.who); hurt(x, 32 * pace.hit); x.burn = {left: 6, dps: 3.2 * pace.hit}; }},
      bad: {say: 'Poison on one person', lead: 1.5, go: e => { const x = unit(e.who); if (!x.dead) x.bad = {left: 14, dps: 2.6 * pace.hit}; }}
    };
    function boss(dt) {
      s.boss = clamp(100 - s.t / LEN * 100, 0, 100); const lull = s.t % 45 > 36;
      hurt(unit('tank'), pace.steady * (lull ? .35 : 1) * (.7 + rnd() * .6) * dt);
      if (!s.ev && s.t >= evAt && s.t < LEN - 5) { const k = order[evN++ % order.length]; s.ev = {k, left: EV[k].lead, lead: EV[k].lead, say: EV[k].say, who: rnd() < .5 ? 'd1' : 'd2'}; }
      if (s.ev && (s.ev.left -= dt) <= 0) { EV[s.ev.k].go(s.ev); s.ev = null; evAt = s.t + pace.gap * (.85 + rnd() * .3); if (evAt % 45 > 36) evAt += 7; }
      live().forEach(x => { if (x.burn) { hurt(x, x.burn.dps * dt); if ((x.burn.left -= dt) <= 0) x.burn = null; } if (x.bad) { s.st.badTime += dt; hurt(x, x.bad.dps * dt); if (x.bad && (x.bad.left -= dt) <= 0) x.bad = null; } });
    }
    function step(dt) {
      if (s.over) return; s.t += dt; const fight = s.t >= 0;
      s.res = clamp(s.res + H.regen(s.res, api) * dt, 0, 100);
      for (const k in s.cd) if (s.cd[k] > 0) { s.cd[k] -= dt; if (s.cd[k] <= 0) { s.cd[k] = 0; const a = AB[k]; if (a && a.charges) { s.ch[k] = Math.min(a.charges, (s.ch[k] ?? a.charges) + 1); if (s.ch[k] < a.charges) s.cd[k] = a.cd; } } }
      for (const k in s.buff) { s.buff[k] -= dt; if (s.buff[k] <= 0) delete s.buff[k]; }
      if (H.tick) H.tick(api, dt);
      live().forEach(x => { for (const n in x.hot) { const h = x.hot[n], a = AB[n].hot; h.left -= dt; h.next -= dt; if (h.next <= 0) { h.next += a.every; heal(x, a.amt * h.n, n); if (H.onHot) H.onHot(api, n, x); } if (h.left <= 0) delete x.hot[n]; } });
      s.gcd = Math.max(0, s.gcd - dt);
      const c = s.cast; if (c) { c.left -= dt; if (c.x.dead && !AB[c.n].enemy) s.cast = null;
        else if (c.chan) { c.next -= dt; if (c.next <= 1e-6) { c.next += c.len / AB[c.n].ticks; const a = AB[c.n]; (a.aoe ? near(c.x, a.aoe) : [c.x]).forEach(y => heal(y, a.tick || 0, c.n)); if (a.onTick) a.onTick(api, c.x); if (a.dmg) s.st.dmg += a.dmg / a.ticks; } if (c.left <= 1e-6) s.cast = null; }
        else if (c.left <= 0) { s.cast = null; if (!can(c.n)) { pay(c.n); land(c.n, c.x); } } }
      if (s.queue && !s.cast && s.gcd <= 0) { const q = s.queue; if (cd(q.n) <= 0) { s.queue = null; if (!can(q.n)) begin(q.n, AB[q.n].self ? unit('you') : unit(q.id) || unit('tank')); } }
      if (!fight) return;
      if (s.gcd <= 0 && !s.cast) s.st.idle += dt; if (s.res < 25) s.st.dry += dt; if (unit('tank').hp < 50) s.st.hurtTank += dt;
      if (live().some(x => x.hp < 82)) H.top.forEach(n => { if (has(n) && AB[n].cd && ready(n)) s.st.ready[n] = (s.st.ready[n] || 0) + dt; });
      boss(dt);
      if (unit('tank').dead || unit('you').dead) s.over = 'lost'; else if (s.t >= LEN) s.over = 'won';
    }
    const api = {s, level, has, ready, can, cd, cost, unit, live, heal, hot, buff, token, near, LEN, lowest: () => live().sort((a, b) => a.hp - b.hp)[0], under: p => live().filter(x => x.hp < p).length, press, step, best: () => H.best(api)};
    return api;
  }

  /* ---------- page ---------- */
  function ui(H, k) {
    const {esc, name, txt, msg, $, opts, slotOf, kbd} = k; let sel = 'tank', g = null, box = null, frames = {}, last = '';
    const res = H.res[k.fac] || H.res.imp, left = k.ctx.fac === 'imp' && H.res.heat;
    const bar = Object.keys(H.ab).filter(n => !H.ab[n].hide && slotOf(n));
    const whoName = id => id === 'you' ? 'yourself' : id === 'tank' ? 'the tank' : 'the ' + LABEL[id].replace(/^./, c => c.toLowerCase());
    function pick(id) { sel = id; for (const f in frames) { frames[f].b.setAttribute('aria-pressed', f === sel); } }
    function draw(onPick) {
      const list = bar.filter(n => g.has(n));
      $('#trstate').innerHTML = `<div class="hsim"><div class="hsev" id="hsev"><span></span><i></i></div>
        <div class="hsframes" role="group" aria-label="Your group">${WHO.map(id => `<button type="button" class="hsf" data-u="${id}" aria-pressed="${id === sel}"><span class="hsn">${LABEL[id]}</span><span class="hsp"></span><span class="hsb"><i class="hp"></i><i class="sh"></i></span><span class="hsh"></span></button>`).join('')}</div>
        <div class="hsres"><span>${esc(res)}</span><div class="hsb"><i></i></div><b></b><span class="hstok"></span></div>
        <div class="hscast"><i></i><span></span></div>
        <div class="hsbar">${list.map(n => `<button type="button" data-n="${esc(n)}"><b>${esc(slotOf(n))}</b><span>${esc(name(n))}</span><em></em></button>`).join('')}</div></div>`;
      box = $('#trstate .hsim'); frames = {};
      box.querySelectorAll('.hsf').forEach(b => { frames[b.dataset.u] = {b, p: b.querySelector('.hsp'), hp: b.querySelector('.hp'), sh: b.querySelector('.sh'), h: b.querySelector('.hsh')}; b.addEventListener('pointerdown', () => { pick(b.dataset.u); onPick?.(); }); b.addEventListener('click', e => { if (!e.detail) { pick(b.dataset.u); onPick?.(); } }); });
      box.querySelectorAll('.hsbar button').forEach(b => b.addEventListener('click', () => k.press(b.dataset.n)));
      last = '';
    }
    const set = (el, p, v) => { if (el[p] !== v) el[p] = v; };
    function paint(want) {
      const s = g.s;
      s.u.forEach(x => { const f = frames[x.id], v = Math.round(x.hp); set(f.p, 'textContent', x.dead ? 'Down' : v + '%'); f.hp.style.width = x.hp + '%'; f.sh.style.width = Math.min(100, x.shield) + '%';
        set(f.b, 'className', `hsf${x.dead ? ' dead' : x.hp < 35 ? ' crit' : x.hp < 70 ? ' low' : ''}${x.bad ? ' bad' : ''}${want && opts.help !== 'none' && want.who === x.id && !H.ab[want.n].self && !H.ab[want.n].enemy ? ' want' : ''}`);
        set(f.h, 'textContent', [x.bad ? 'Poison: cleanse it' : '', ...Object.entries(x.hot).map(([n, h]) => `${name(n)}${H.ab[n].hot.max > 1 ? ' x' + h.n : ''} ${Math.ceil(h.left)}s`), x.shield > 0 ? 'Shield' : ''].filter(Boolean).join(' · ')); });
      const r = box.querySelector('.hsres'), v = left ? 100 - s.res : s.res; r.querySelector('i').style.width = v + '%'; set(r.querySelector('b'), 'textContent', Math.round(v) + (left ? ' / 100' : '%')); r.classList.toggle('dry', s.res < 25);
      set(r.querySelector('.hstok'), 'textContent', [H.tokens && g.level >= (H.tokens.lv || 1) ? `${name(H.tokens.name)}: ${s.ta}` : '', ...Object.keys(s.buff).filter(b => H.buffs?.[b]).map(b => `${name(H.buffs[b])} ${Math.ceil(s.buff[b])}s`), H.extra ? txt(H.extra(g)) : ''].filter(Boolean).join(' · '));
      const c = box.querySelector('.hscast'); c.style.visibility = s.cast ? 'visible' : 'hidden'; if (s.cast) { c.querySelector('i').style.width = (s.cast.chan ? s.cast.left / s.cast.len : 1 - s.cast.left / s.cast.len) * 100 + '%'; set(c.querySelector('span'), 'textContent', `${name(s.cast.n)}${H.ab[s.cast.n].enemy ? '' : ' on ' + whoName(s.cast.x.id)}`); }
      box.querySelectorAll('.hsbar button').forEach(b => { const n = b.dataset.n, w = g.cd(n), no = g.can(n); set(b.querySelector('em'), 'textContent', w > 0 ? Math.ceil(w) + 's' : H.ab[n].charges ? 'x' + (s.ch[n] ?? H.ab[n].charges) : ''); set(b, 'className', `${no ? 'off' : ''}${want && opts.help === 'show' && want.n === n ? ' want' : ''}`); });
      const e = $('#hsev'); e.className = 'hsev' + (s.ev ? ' on' : ''); set(e.querySelector('span'), 'textContent', s.say || (s.ev ? `${s.ev.say} in ${Math.ceil(s.ev.left)}s` : s.t < 0 ? `Pull in ${Math.ceil(-s.t)}s` : `Boss ${Math.ceil(s.boss)}%`)); e.querySelector('i').style.width = (s.ev ? s.ev.left / s.ev.lead * 100 : s.t < 0 ? -s.t / PRE * 100 : s.boss) + '%';
    }
    const why = (no, n) => no === 'on cooldown' ? 'is still on cooldown' : no === 'token' ? `needs ${-H.ab[n].ta > 1 ? -H.ab[n].ta + ' ' : ''}${name(H.tokens.name)}, and you have ${g.s.ta || 'none'}` : no === 'resource' ? `${left ? 'makes more Heat than you have room for' : `costs more ${res} than you have`}` : '';

    /* ---------- live fight ---------- */
    function fight(done) {
      g = make(H, {level: k.level(), pace: opts.pace}); draw(); pick('tank'); let prev = performance.now(), want = null, wkey = '', acc = 0;
      const run = {hit: 0, miss: 0, quiet: true, want: () => want?.n, press(n, focus) {
        if (!H.ab[n]) return msg(`${esc(name(n))} is not part of this drill.`);
        const on = focus ? 'tank' : sel, no = g.press(n, on); if (!no) { if (!H.ab[n].enemy && !H.ab[n].self) last = on; return; } if (no === 'busy') return; g.s.st.missed++; const w = why(no, n); msg(w ? `${esc(name(n))} ${esc(w)}.` : esc(no), 'bad');
      }};
      const loop = now => {
        if (k.run() !== run || !document.contains(box)) return; let dt = Math.min(.25, (now - prev) / 1000); prev = now; if (document.hidden) dt = 0;
        for (acc += dt; acc >= .05; acc -= .05) g.step(.05);
        want = g.s.over ? null : g.best(); paint(want); const key = want ? want.n + want.who : '';
        if (key !== wkey) { wkey = key; $('#trprompt').innerHTML = advice(want); k.pad(); }
        if (g.s.over) { k.over(); return report(done); }
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop); return run;
    }
    function advice(w) {
      if (opts.help === 'none') return '<span>Watch the health bars. No hints in this mode.</span>'; if (!w) return '<span>Wait for the next moment.</span>';
      const on = H.ab[w.n].enemy ? 'the boss' : whoName(w.who);
      return opts.help === 'show' ? `<b>${esc(name(w.n))}</b><span>${H.ab[w.n].self ? '' : `on ${on} · `}${kbd(slotOf(w.n))}</span><p class="trwhy">${txt(w.why)}</p>` : `<b>${H.ab[w.n].enemy ? 'Nobody needs you right now' : H.ab[w.n].self ? 'Use one of your own buffs or group heals' : `Look at ${on}`}</b><span>Pick the right ability yourself.</span>`;
    }
    function report(done) {
      const s = g.s, st = s.st, all = st.heal + st.waste, over = all ? Math.round(st.waste / all * 100) : 0, tips = [], idle = Math.round(st.idle / Math.max(1, s.t) * 100);
      const unused = H.top.filter(n => g.has(n) && H.ab[n].cd).sort((a, b) => (st.ready[b] || 0) - (st.ready[a] || 0))[0];
      if (s.over === 'lost') tips.push(s.u[0].dead ? 'The tank died. Look at the tank before every press, and heal early: under 70% is already the time to act.' : 'You died. You cannot heal anyone when you are down, so your own bar counts too.');
      if (st.badTime > 12) tips.push(g.has(H.cleanse) ? `Poison ran for ${Math.round(st.badTime)}s. Use {${H.cleanse}} on the person with the red frame.` : `Poison hurts for its full length at your level, because you learn {${H.cleanse}} later. Heal through it.`);
      if (idle > 25) tips.push(`You were doing nothing for ${idle}% of the fight. When nobody needs a heal, keep your heals over time going or attack.`);
      if (st.dry > 12) tips.push(H.dryTip); if (unused && (st.ready[unused] || 0) > 25) tips.push(`{${unused}} sat ready for ${Math.round(st.ready[unused])}s in total. Use it more.`);
      if (over > 55) tips.push('More than half of your healing landed on full health bars. Attack, or wait, when everyone is healthy.'); if (!tips.length) tips.push(opts.pace === 'hard' ? 'Nothing to fix there. Try it with help off.' : 'Nothing to fix there. Try a harder pace, or less help.');
      paint(null); const dead = s.u.filter(x => x.dead).length;
      $('#trprompt').innerHTML = `<b>${s.over === 'won' ? dead ? 'You won, but not everyone made it' : 'Everyone lived' : 'The group wiped'}</b><span>${s.over === 'won' ? `${LEN}s fight.` : `You lasted ${Math.round(s.t)}s of ${LEN}s.`} Lowest tank health ${Math.round(s.u[0].low)}%.</span>
        <div class="trres"><span>Wasted healing: <b>${over}%</b></span><span>Idle: <b>${idle}%</b></span><span>Low on ${esc(res)}: <b>${Math.round(st.dry)}s</b></span><span>Cleansed: <b>${st.cleansed}</b></span><span>Attacks: <b>${Object.keys(st.casts).filter(n => H.ab[n].enemy && H.ab[n].dmg).reduce((a, n) => a + st.casts[n], 0)}</b></span></div><ul class="hstips">${tips.slice(0, 3).map(t => `<li>${txt(t)}</li>`).join('')}</ul>`;
      done(s);
    }

    /* ---------- who needs what: one frozen moment at a time ---------- */
    function who(finish) {
      const lv = k.level(), probe = make(H, {level: lv}), ok = H.who.map(w => ({...w, ans: w.ans.filter(a => probe.has(a[0]))})).filter(w => w.ans.length && lv >= (w.lv || 1) && lv < (w.until || 99));
      const q = ok.map(w => [Math.random(), w]).sort((a, b) => a[0] - b[0]).map(x => x[1]).slice(0, 10); let i = 0;
      const show = () => {
        const w = q[i]; g = make(H, {level: lv}); const s = g.s; s.t = 20; s.boss = 60; s.res = w.res ?? 80; if (H.tokens) s.ta = w.ta ?? 1; s.say = w.say || 'Steady damage on the tank';
        WHO.forEach(id => { const x = g.unit(id); x.hp = w.hp?.[id] ?? 97; for (const [n, [c, l]] of Object.entries(w.hot?.[id] || {})) if (g.has(n)) x.hot[n] = {n: c, left: l, next: 1}; }); if (w.bad) g.unit(w.bad).bad = {left: 10, dps: 0};
        Object.entries(w.cd || {}).forEach(([n, c]) => { s.cd[n] = c; if (H.ab[n].charges) s.ch[n] = 0; }); Object.assign(s.buff, w.buff || {}); if (w.set) w.set(g);
        draw(); pick('tank'); const a = w.ans[0]; paint(opts.help === 'none' ? null : {n: a[0], who: a[1]});
        $('#trprompt').innerHTML = `<b class="trcall">${txt(w.q)}</b><span>${i + 1} of ${q.length}${opts.help === 'show' ? ` · ${esc(name(a[0]))}${a[1] ? ' on ' + whoName(a[1]) : ''} · ${kbd(slotOf(a[0]))}` : ''}</span>${opts.help === 'show' ? `<p class="trwhy">${txt(w.why)}</p>` : ''}`; k.pad();
      };
      const run = {hit: 0, miss: 0, want: () => q[i].ans[0][0], press(n, focus) {
        const w = q[i], on = focus ? 'tank' : sel, m = w.ans.filter(a => a[0] === n);
        if (!m.length) return k.miss(`Not ${esc(name(n))}. ${opts.help === 'none' ? 'Look at the bars again.' : `${esc(name(w.ans[0][0]))} is better here. ${txt(w.why)}`}`);
        if (!m.some(a => !a[1] || a[1] === on)) return k.miss(`Right ability, wrong person. Click ${m[0][1] === 'you' ? 'your own frame' : `the frame of ${whoName(m[0][1])}`} first.`);
        k.hit(); msg(`<b>${esc(name(n))}${m[0][1] ? ' on ' + whoName(m[0][1]) : ''}:</b> ${opts.help === 'show' ? 'right.' : txt(w.why)}`, 'ok last'); if (++i >= q.length) return finish(); show();
      }};
      k.set(run); show(); return run;
    }
    return {fight, who};
  }
  return {make, ui, PACE, LEN};
})();
