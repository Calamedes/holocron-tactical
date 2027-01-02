/* Healer practice data for js/healsim.js. Ability names are Imperial, like the rest of the data.
   ab: lv = level learned · until = level it is replaced · cost in percent of the resource bar · cast / chan seconds · cd seconds · amt = heal in percent of the target's health
       hot {dur, every, amt per tick, max stacks} · aoe / hotAoe = people reached · ta = tokens gained or spent · off = off the GCD · self / enemy = who it lands on
   Costs, cooldowns, durations and heal sizes relative to each other come from the 8.0 tooltips where we have them; the ones marked est are our estimates.
   best(g) = the coach: what to press now, on whom, and why · who = frozen moments: ans = every accepted answer, the first is the one shown. */
/* Legendary implants and tacticals count from level 80 on: before that Toxic Haze and Volt Rush heal nobody. */
window.HEALERS = {};
HEALERS.medicine = (() => {
  const SP = 'Surgical Probe', KP = 'Kolto Probe', KI = 'Kolto Infusion', KJ = 'Kolto Injection', RN = 'Recuperative Nanotech', KW = 'Kolto Waves', DS = 'Diagnostic Scan', TH = 'Toxic Haze', ES = 'Experimental Stim', AP = 'Adrenaline Probe', TS = 'Toxin Scan', TA = 'Tactical Advantage';
  const H = {
    res: {imp: 'Energy', rep: 'Energy'}, tokens: {name: TA, start: 1, lv: 15, max: l => l >= 51 ? 3 : 2},
    regen: (r, g) => (r > 60 ? 5 : r > 20 ? 3 : 2) + (g.s.buff.adr ? 50 / 3 : 0), /* est */
    dryTip: 'You spent a lot of time nearly out of energy. Use {Diagnostic Scan} earlier: it is free. Energy also comes back fastest when you stay above 60%.',
    top: [KI, RN, TH], cleanse: TS, buffs: {stim: ES},
    healMod: (g, src) => (g.level >= 43 && g.s.ta > 0 ? 1.05 : 1) * (g.s.buff.stim && H.ab[src]?.hot ? 1.5 : 1),
    ab: {
      [KP]: {lv: 31, cost: 10, hot: {dur: 21, every: 3, amt: 2.9, max: 2}},
      [KI]: {lv: 19, cost: 20, cast: 1.5, cd: 9, amt: 24, ta: -1, instant: g => { if (g.s.buff.quick) { delete g.s.buff.quick; return true; } }, on: (g, x) => { refresh(g, x); if (g.level >= 78 && !g.s.cd.jolt) { g.buff('jolt', 30); g.s.cd.jolt = 18; } }},
      [SP]: {lv: 47, cost: 5, ta: -1, on: (g, x) => { g.heal(x, g.s.buff.jolt ? 19 : 11, SP); delete g.s.buff.jolt; refresh(g, x); if (g.level >= 51 && !g.s.cd.prec) { g.token(1); g.s.cd.prec = 10; } if (g.level >= 83) g.s.probes = Math.min(3, (g.s.probes || 0) + 1); }},
      [KJ]: {lv: 15, cost: 20, cast: 1.7, instant: g => { if (g.s.buff.quick) { delete g.s.buff.quick; return true; } if ((g.s.probes || 0) >= 3) { g.s.probes = 0; return true; } }, amt: 24, ta: 1, on: (g, x) => { if (x.id === 'you' && g.level >= 23) g.live().forEach(y => y !== x && g.heal(y, 9, KJ)); }}, /* the group part is est */
      [RN]: {lv: 35, cost: 15, cd: 15, hot: {dur: 9, every: 1, amt: 2.2}, hotAoe: 4},
      [KW]: {lv: 60, cost: 28, chan: 3, ticks: 3, cd: 10, aoe: 8, tick: 5.4},
      [DS]: {lv: 1, cost: 0, chan: 2.1, ticks: 3, tick: 2.6, onTick: g => { if (g.level >= 43) g.s.res = Math.min(100, g.s.res + .7); }},
      [TH]: {lv: 39, cost: 15, cd: 15, ta: -1, self: true, dmg: 2, on: g => { if (g.level >= 80) g.s.haze = {n: 3, next: 1}; }},
      [ES]: {lv: 15, young: 'Stim Boost', lvNew: 83, off: true, self: true, cd: 120, ta: 1, on: g => { if (g.level >= 83) { g.buff('stim', 15); g.buff('quick', 15); g.buff('guard', 15); } }}, /* Stim Boost's cooldown is est */
      [AP]: {lv: 15, off: true, self: true, cd: 120, on: g => { g.buff('adr', 3); if (g.level >= 64) g.s.res = Math.min(100, g.s.res + 15); }},
      [TS]: {lv: 51, cost: 10, cd: 4.5, cleanse: true, amt: 0}, /* cost and cooldown est */
      'Shiv': {lv: 1, cost: 10, cd: 6, enemy: true, dmg: 1.5, ta: 1}, 'Backstab': {lv: 10, cost: 10, cd: 6, enemy: true, dmg: 2}, 'Corrosive Dart': {lv: 5, cost: 10, cd: 18, enemy: true, dmg: 2}, 'Rifle Shot': {lv: 1, cost: 0, enemy: true, dmg: 1}},
    tick: (g, dt) => { const z = g.s.haze; if (z && (z.next -= dt) <= 0) { z.next += 3; if (--z.n <= 0) g.s.haze = null; g.near(g.unit('you'), 8).forEach(x => g.heal(x, 5.4, TH)); } },
    onHot: g => { if (g.level >= 35 && !g.s.cd.eng && Math.random() < .1) { g.token(1); g.s.cd.eng = 6; } },
    best(g) {
      const s = g.s, t = g.unit('tank'), low = g.lowest(), r = n => g.ready(n), hurt = g.under(80), bad = g.live().find(x => x.bad), pr = t.hot[KP];
      const probes = () => r(KP) && (!pr || pr.n < 2 || pr.left < 3);
      if (s.t < 0) return probes() ? {n: KP, who: 'tank', why: 'Two stacks on the tank before the pull.'} : null;
      if (low.hp < 40) {
        if (r(SP)) return {n: SP, who: low.id, why: 'Instant, so it comes before anything with a cast time.'};
        if (r(KI)) return {n: KI, who: low.id, why: 'A big heal, and it also refreshes {' + KP + '} if they have 2 stacks.'};
        if (s.ta < 1 && r(ES)) return {n: ES, who: 'you', why: 'Gives you a {' + TA + '} at once.'};
        if (r(KJ)) return {n: KJ, who: low.id, why: 'A big heal, and it gives the {' + TA + '} your next heal needs.'};
      }
      if (bad && r(TS)) return {n: TS, who: bad.id, why: 'Nobody is about to die, and every second of the poison costs you healing.'};
      if (r(AP) && s.res < 50) return {n: AP, who: 'you', why: 'Gives back about half your energy. Press it while there is room for it.'};
      if (r(ES) && g.level >= 83 && hurt >= 2 && pr) return {n: ES, who: 'you', why: 'Your heals over time are out and people are hurt, so they tick twice.'};
      if (r(TH) && g.level >= 80) return {n: TH, who: 'you', why: 'Top of the list: with the Aggressive Treatment implant it heals the group.'};
      if (hurt >= 3 && r(RN)) return {n: RN, who: low.id, why: 'The group is hurt, so this moves up.'};
      if (r(KI) && low.hp < 82) return {n: KI, who: low.id, why: 'Ready, you have a {' + TA + '}, and it does not overheal.'};
      if (r(RN) && g.under(93) >= 2) return {n: RN, who: low.id, why: 'On cooldown whenever two or more people are hurt.'};
      if (probes()) return {n: KP, who: 'tank', why: pr ? pr.n < 2 ? 'The tank needs the second stack.' : 'About to run out on the tank.' : 'Keep two stacks on the tank.'};
      if (s.res < 30 && r(DS) && low.hp < 97) return {n: DS, who: low.id, why: 'Free. Let your energy come back.'};
      if (hurt >= 3 && r(KW)) return {n: KW, who: low.id, why: 'Three or more people are hurt and stand together.'};
      if (low.hp < 75 && r(SP) && (s.ta > 1 || !g.s.cd.prec)) return {n: SP, who: low.id, why: 'Cheap and instant, and you still have a {' + TA + '} for the top of the list.'};
      if (r(KJ) && (low.hp < 75 || (s.ta < 1 && low.hp < 90))) return {n: KJ, who: hurt >= 3 && g.level >= 23 ? 'you' : low.id, why: hurt >= 3 && g.level >= 23 ? 'On yourself it heals everyone near you and gives a {' + TA + '}.' : 'Heals and gives a {' + TA + '}.'};
      if (low.hp < 85 && r(DS)) return {n: DS, who: low.id, why: 'Small and free, and that is all this needs.'};
      if (s.ta < 2 && r('Shiv') && s.res > 45 && g.level >= 15) return {n: 'Shiv', who: '', why: 'Nobody is hurt, and it gives a {' + TA + '}.'};
      for (const n of ['Backstab', 'Corrosive Dart']) if (r(n) && s.res > 65) return {n, who: '', why: 'Nobody is hurt and you have energy to spare.'};
      if (s.res < 90 && low.hp < 97 && r(DS)) return {n: DS, who: low.id, why: 'Free top-up while energy comes back.'};
      return {n: 'Rifle Shot', who: '', why: 'Free damage while nobody needs you.'};
    },
    who: [
      {q: 'The pull starts in a few seconds and everyone is at full health.', say: 'Pull in 5s', hp: {tank: 100, you: 100, d1: 100, d2: 100}, ans: [[KP, 'tank']], why: 'Two stacks on the tank before the pull is the one fixed rule in the 8.0 guide.'},
      {lv: 47, q: 'The ranged damage dealer is about to die. The tank is fine.', hp: {tank: 78, d2: 18}, ta: 1, ans: [[SP, 'd2'], [KI, 'd2']], why: '{Surgical Probe} is instant. {Kolto Infusion} heals about twice as much but takes 1.5s, so it only works if they have that long.'},
      {lv: 47, q: 'The tank is at 30%. You have no {Tactical Advantage}, and {Experimental Stim} is on cooldown.', hp: {tank: 30, d1: 80}, ta: 0, cd: {[ES]: 60}, ans: [[KJ, 'tank']], why: '{Surgical Probe} and {Kolto Infusion} both need a {Tactical Advantage}. {Kolto Injection} heals and gives you one.'},
      {q: 'The whole group just took a hit.', say: 'Everyone was hit', hp: {tank: 66, you: 64, d1: 58, d2: 61}, hot: {tank: {[KP]: [2, 14]}}, cd: {[TH]: 8}, ans: [[RN]], why: 'It reaches 4 people. When everyone is hurt it goes ahead of {Kolto Infusion}.'},
      {lv: 60, q: 'The whole group is hurt and stands together. {Recuperative Nanotech} and {Toxic Haze} are running already.', hp: {tank: 62, you: 60, d1: 55, d2: 63}, cd: {[RN]: 11, [TH]: 9}, hot: {tank: {[KP]: [2, 14]}}, ans: [[KW], [KJ, 'you']], why: '{Kolto Waves} heals everyone in its circle. {Kolto Injection} on yourself is the cheaper second choice.'},
      {q: 'The melee damage dealer is poisoned. Nobody is low.', bad: 'd1', hp: {tank: 82, d1: 76}, ans: [[TS, 'd1']], why: 'Cleanse first. It saves more health than one heal gives back. It removes tech, physical and mental effects, not Force effects.'},
      {q: 'One stack of {Kolto Probe} is left on the tank. Nobody is in danger.', hp: {tank: 90}, hot: {tank: {[KP]: [1, 9]}}, cd: {[TH]: 9, [KI]: 5, [RN]: 7}, ans: [[KP, 'tank']], why: 'Two stacks also let {Surgical Probe} and {Kolto Infusion} refresh it for you.'},
      {q: 'The tank is at 70% with 2 stacks of {Kolto Probe}, and {Toxic Haze} is on cooldown.', hp: {tank: 70}, hot: {tank: {[KP]: [2, 8]}}, ta: 2, cd: {[TH]: 8}, ans: [[KI, 'tank']], why: 'It is next on the list. It also refreshes both stacks.'},
      {lv: 80, q: 'Steady damage, nobody is in danger, and your top heals are all ready.', hp: {tank: 84, you: 90, d1: 90, d2: 92}, hot: {tank: {[KP]: [2, 15]}}, ta: 2, ans: [[TH]], why: 'First on the list. With the Aggressive Treatment implant it heals up to 8 people.'},
      {lv: 47, q: 'You have 12% energy. The tank is at 85% and nothing big is coming.', res: 12, hp: {tank: 85}, hot: {tank: {[KP]: [2, 12]}}, cd: {[AP]: 70, [TH]: 6, [KI]: 4, [RN]: 9}, ans: [[DS, 'tank']], why: 'It costs nothing, so your energy can come back while you still heal.'},
      {lv: 47, q: 'You have 25% energy, and a hard part of the fight is about to start.', res: 25, hp: {tank: 80, d1: 85}, hot: {tank: {[KP]: [2, 12]}}, ans: [[AP]], why: '50 energy over 3s, so it is best when the bar is nearly empty. Later, pair it with {Experimental Stim}.'},
      {lv: 83, q: 'A long stretch of group damage begins. Your heals over time are already on everyone.', say: 'Group damage for 15s', hp: {tank: 75, you: 70, d1: 68, d2: 72}, hot: {tank: {[KP]: [2, 14], [RN]: [1, 8]}, you: {[RN]: [1, 8]}, d1: {[RN]: [1, 8]}, d2: {[RN]: [1, 8]}}, cd: {[RN]: 13, [TH]: 12}, ans: [[ES]], why: 'Heals over time first, then this, so they tick twice for 15s.'},
      {q: 'Everyone is healthy and you have only one {Tactical Advantage}.', hp: {tank: 98, you: 100, d1: 100, d2: 100}, hot: {tank: {[KP]: [2, 15]}}, ta: 1, cd: {[TH]: 9, [RN]: 8, [KI]: 6}, ans: [['Shiv'], ['Backstab'], ['Corrosive Dart']], why: 'Use the quiet moment to attack. {Shiv} also builds a {Tactical Advantage}.'},
      {q: 'You are at 35% yourself. The tank is at 65%.', hp: {tank: 65, you: 35}, ta: 1, ans: [[SP, 'you'], [KI, 'you'], [KJ, 'you']], why: 'If you go down, everyone does. Heal the person closest to dying, even when that is you.'},
      /* before the later abilities are learned */
      {q: 'The tank is at 60% and nobody else is hurt. You have a {Tactical Advantage}.', until: 31, hp: {tank: 60}, ta: 1, ans: [[KI, 'tank'], [KJ, 'tank']], why: 'It casts a little faster, and what you spend comes back: {Kolto Injection} gives the next {Tactical Advantage}.'},
      {q: 'The tank is at 88%. Nothing else is happening.', until: 39, hp: {tank: 88}, ta: 1, ans: [[DS, 'tank']], why: 'A small, free heal for a small problem. Save your energy.'},
      {q: 'The tank is at 55%. You have no {Tactical Advantage}.', until: 47, hp: {tank: 55}, ta: 0, ans: [[KJ, 'tank']], why: 'It heals and gives you the {Tactical Advantage} that {Kolto Infusion} needs.'},
      {q: 'The melee damage dealer is at 25%. The tank is at 70%.', until: 47, hp: {tank: 70, d1: 25}, ta: 1, ans: [[KI, 'd1'], [KJ, 'd1']], why: 'The lowest person first. The tank can wait two seconds.'},
      {q: 'You have 15% energy and the melee damage dealer is at 80%.', until: 47, res: 15, hp: {d1: 80}, cd: {[AP]: 50}, ans: [[DS, 'd1']], why: 'It costs nothing, so your energy can come back.'},
      {q: 'You have 10% energy, the tank is at 60%, and the pack is only half dead.', until: 47, res: 10, hp: {tank: 60}, ans: [[AP]], why: 'You need energy for real heals, and this gives back half the bar.'}]
  };
  function refresh(g, x) { const h = x.hot[KP]; if (h && h.n === 2 && g.level >= 60) h.left = H.ab[KP].hot.dur; }
  return H;
})();
HEALERS.corruption = (() => {
  const DH = 'Dark Heal', DI = 'Dark Infusion', RS = 'Resurgence', SB = 'Static Barrier', IN = 'Innervate', RV = 'Revivification', RM = 'Roaming Mend', CD = 'Consuming Darkness', VR = 'Volt Rush', FT = 'Force Torrent', EX = 'Expunge', RK = 'Recklessness', PS = 'Polarity Shift', CR = 'Crushing Darkness', AF = 'Affliction', LS = 'Lightning Strike', FS = 'Force Speed';
  /* level 68: some casts make the next Dark Heal instant, free and 60% stronger, once per 10s */
  const conc = g => { if (g.level >= 68 && !g.s.cd.conc) { g.buff('conc', 15); g.s.cd.conc = 10; } };
  const bend = g => { const on = g.s.buff.bend > 0; delete g.s.buff.bend; return on; }, rk = g => { if (!g.s.reck) return 1; g.s.reck--; return 1.5; };
  const H = {
    res: {imp: 'Force', rep: 'Force'}, regen: (r, g) => g.level < 35 ? 3.2 : 2, /* est */
    dryTip: 'You spent a lot of time nearly out of Force. Use {Force Torrent} on cooldown and fewer heals on people who are almost full.',
    top: [VR, FT, RV, IN], cleanse: EX, buffs: {bend: 'Force Bending', conc: 'Dark Concentration', pol: PS, slow: FS},
    extra: g => g.s.reck ? `{${RK}}: ${g.s.reck}` : '', healMod: g => g.s.buff.pol ? 1.2 : 1,
    /* every Force cost, cooldown and amount here is est unless the tooltip gives it */
    ab: {
      [RS]: {lv: 23, cost: 5, amt: 7, hot: {dur: 21, every: 3, amt: 1.8}, on: g => { g.buff('bend', 15); }},
      [DH]: {lv: 7, cost: g => g.s.buff.conc ? 0 : 8, cast: 1.5, instant: g => !!g.s.buff.conc, on: (g, x) => { const c = g.s.buff.conc ? 1.6 : 1; delete g.s.buff.conc; g.heal(x, 13 * c * (bend(g) ? 1.3 : 1) * rk(g), DH); }},
      [DI]: {lv: 15, cost: 9, cast: 2, on: (g, x) => { bend(g); g.heal(x, 22 * rk(g), DI); if (g.level >= 23) { const o = g.near(x, 2)[1]; if (o) g.heal(o, 22, DI); } conc(g); }},
      [IN]: {lv: 35, cost: 10, chan: 2.7, ticks: 4, cd: 9, tick: 8, on: g => { bend(g); }},
      [RV]: {lv: 47, cost: 9, cast: 2, cd: 15, instant: g => !!g.s.buff.bend, hot: {dur: 10, every: 1, amt: 2.2}, hotAoe: 8, on: g => { bend(g); conc(g); }},
      [RM]: {lv: 60, cost: 8, cd: 10, on: g => { bend(g); g.s.mend = {n: g.level >= 83 ? 5 : 4, next: .1}; }},
      [SB]: {lv: 15, cost: 10, need: () => '', on: (g, x) => { x.shield = 20; x.ion = 15; }, block: x => x.ion > 0},
      [VR]: {lv: 68, cost: 3, cd: 10, charges: 3, enemy: true, dmg: 2, on: g => { if (g.level >= 80) g.heal(g.lowest(), 11, VR); }},
      [FT]: {lv: 4, young: 'Force Lightning', lvNew: 83, cost: g => g.level >= 83 ? 0 : 7, chan: 3, ticks: 4, cd: 6, enemy: true, dmg: 3, onTick: g => { if (g.level >= 83) g.s.res = Math.min(100, g.s.res + 1.7); }},
      [EX]: {lv: 39, cost: 5, cd: 4.5, cleanse: true},
      [CD]: {lv: 35, cost: 0, self: true, on: g => { g.s.res = Math.min(100, g.s.res + 6.7); }},
      [RK]: {lv: 19, off: true, self: true, cd: 90, on: g => { g.s.reck = 2; }}, [PS]: {lv: 43, off: true, self: true, cd: 90, on: g => { g.buff('pol', 15); }},
      [AF]: {lv: 31, cost: 4, cd: 18, enemy: true, dmg: 2}, [CR]: {lv: 23, cost: 5, cd: 15, enemy: true, dmg: 2, on: conc}, 'Shock': {lv: 1, cost: 5, cd: 6, enemy: true, dmg: 1.5}, [LS]: {lv: 1, cost: 3, cast: 1.5, enemy: true, dmg: 1, on: conc}},
    tick: (g, dt) => { const m = g.s.mend; g.s.u.forEach(x => { if (x.ion > 0) x.ion -= dt; }); if (m && (m.next -= dt) <= 0) { m.next += .8; g.heal(g.lowest(), 7, RM); if (--m.n <= 0) g.s.mend = null; } },
    best(g) {
      const s = g.s, t = g.unit('tank'), low = g.lowest(), r = n => g.ready(n), hurt = g.under(80), bad = g.live().find(x => x.bad), rs = t.hot[RS], B = s.buff;
      if (s.t < 0) return t.shield <= 0 && !(t.ion > 0) && r(SB) ? {n: SB, who: 'tank', why: 'A shield on the tank before the pull costs you nothing.'} : r(RS) && !rs ? {n: RS, who: 'tank', why: 'Running before the first hit, and it gives you {Force Bending}.'} : null;
      if (low.hp < 42) {
        if (B.conc && r(DH)) return {n: DH, who: low.id, why: 'Its proc is up: instant, free, and 60% stronger.'};
        if (r(SB) && !(low.ion > 0)) return {n: SB, who: low.id, why: 'Instant. It stops the next hits while you cast a bigger heal.'};
        if (r(IN)) return {n: IN, who: low.id, why: 'Starts healing right away and heals a lot over the channel.'};
        if (r(DI)) return {n: DI, who: low.id, why: 'Your big cast heal.'};
        if (r(DH)) return {n: DH, who: low.id, why: 'Your fastest cast heal.'};
      }
      if (bad && r(EX)) return {n: EX, who: bad.id, why: 'Nobody is about to die, and every second of the poison costs you healing.'};
      if (r(PS) && hurt >= 2) return {n: PS, who: 'you', why: 'On cooldown, when there is healing to do.'};
      if (r(RK) && !s.reck && low.hp < 70) return {n: RK, who: 'you', why: 'Your next two direct heals are very likely to crit.'};
      if (hurt >= 3) { if (!B.bend && r(RS) && g.has(RV) && r(RV)) return {n: RS, who: rs && low.hot[RS] ? 'tank' : low.id, why: 'It gives {Force Bending}, which makes {Revivification} instant.'}; if (r(RV)) return {n: RV, who: low.id, why: 'The group is hurt and stands together.'}; if (r(RM)) return {n: RM, who: low.id, why: 'Jumps to everyone who is hurt.'}; }
      if (B.conc && r(DH) && low.hp < 82) return {n: DH, who: low.id, why: 'Its proc is up: instant, free, and 60% stronger.'};
      if (r(VR) && g.level >= 80 && (low.hp < 95 || (s.ch[VR] ?? 3) >= 3)) return {n: VR, who: '', why: 'With the Storm\'s Succor tactical it heals the lowest person near the boss.'};
      if (r(RS) && (!rs || rs.left < 3)) return {n: RS, who: 'tank', why: rs ? 'About to run out on the tank.' : 'Keep it going on the tank.'};
      if (r(SB) && t.shield <= 0 && !(t.ion > 0)) return {n: SB, who: 'tank', why: 'The tank can be shielded again.'};
      if (r(IN) && low.hp < 72) return {n: IN, who: low.id, why: 'The biggest heal you have ready.'};
      if (r(RM) && g.under(88) >= 2) return {n: RM, who: low.id, why: 'Two or more people are hurt.'};
      if (r(DI) && low.hp < 68) return {n: DI, who: low.id, why: 'They need a big heal and nothing better is ready.'};
      if (r(VR) && g.level < 80 && low.hp > 85) return {n: VR, who: '', why: 'Good damage while nobody is hurt. It only heals with the Storm\'s Succor tactical.'};
      if (r(FT) && g.level >= 83 && s.res < 94) return {n: FT, who: '', why: 'It gives Force back, and nobody is in danger.'};
      if (r(DH) && low.hp < 80) return {n: DH, who: low.id, why: 'A quick heal for a small problem.'};
      if (s.res < 25 && r(CD) && low.hp > 70) return {n: CD, who: 'you', why: 'You are nearly out of Force and nobody is in danger.'};
      if (s.res > 45) for (const n of [AF, CR, 'Shock']) if (r(n)) return {n, who: '', why: n === CR ? 'Damage, and it can set up a free {Dark Heal}.' : 'Nobody is hurt and you have Force to spare.'};
      if (s.res > 30) return {n: LS, who: '', why: 'Filler damage. It can set up a free {Dark Heal}.'};
      return r(CD) ? {n: CD, who: 'you', why: 'Nothing better to do, so get Force back.'} : {n: LS, who: '', why: 'Filler damage.'};
    },
    who: [
      {q: 'The pull starts in a few seconds.', say: 'Pull in 5s', hp: {tank: 100, you: 100, d1: 100, d2: 100}, ans: [[SB, 'tank'], [RS, 'tank']], why: 'The shield takes the first hits. {Resurgence} is good before the pull too.'},
      {q: 'The ranged damage dealer is about to die. The proc for {Dark Heal} is up.', lv: 68, hp: {tank: 78, d2: 18}, buff: {conc: 10}, ans: [[DH, 'd2']], why: 'With the proc it is instant, free, and heals 60% more.'},
      {q: 'The melee damage dealer is at 20% and the next hit is a second away. {Dark Heal} has no proc.', hp: {tank: 75, d1: 20}, ans: [[SB, 'd1']], why: 'It is instant and stops the hit. Then you have time to cast a heal.'},
      {q: 'The whole group just took a hit and stands together. {Force Bending} is up.', lv: 47, say: 'Everyone was hit', hp: {tank: 66, you: 64, d1: 58, d2: 61}, buff: {bend: 12}, hot: {tank: {[RS]: [1, 18]}}, ans: [[RV]], why: '{Force Bending} makes it instant.'},
      {q: 'The whole group is hurt, and you have no {Force Bending}.', lv: 47, hp: {tank: 60, you: 62, d1: 60, d2: 58}, ans: [[RS], [RM]], why: '{Resurgence} first. It gives the {Force Bending} that makes {Revivification} instant.'},
      {q: 'Everyone is hurt and spread out over the room.', lv: 60, hp: {tank: 70, you: 72, d1: 66, d2: 68}, cd: {[RV]: 9}, ans: [[RM]], why: 'It jumps from person to person. {Revivification} only reaches people near its circle.'},
      {q: 'The melee damage dealer has a harmful Force effect. Nobody is low.', lv: 39, bad: 'd1', hp: {tank: 82, d1: 76}, ans: [[EX, 'd1']], why: 'Cleanse first. It removes Force, mental and physical effects, not tech ones.'},
      {q: '{Resurgence} has run out on the tank. Nobody is in danger.', hp: {tank: 90}, cd: {[VR]: 6}, set: g => { g.unit('tank').ion = 10; }, lv: 23, ans: [[RS, 'tank']], why: 'Keep it going on the tank. It also gives {Force Bending} for your next heal.'},
      {q: 'The tank is at 50%. {Force Bending} is up and {Innervate} is ready.', lv: 35, hp: {tank: 50}, hot: {tank: {[RS]: [1, 17]}}, buff: {bend: 12}, set: g => { g.unit('tank').ion = 9; }, ans: [[IN, 'tank'], [DI, 'tank']], why: 'It heals a lot and starts at once. {Force Bending} gives it 25% more crit chance.'},
      {q: 'The tank is at 86% and you have 3 charges of {Volt Rush}.', lv: 80, hp: {tank: 86, d1: 92}, hot: {tank: {[RS]: [1, 17]}}, set: g => { g.unit('tank').ion = 9; }, ans: [[VR]], why: 'With the Storm\'s Succor tactical, your damage heals the lowest person near the boss.'},
      {q: 'You have 40% Force. Everyone is healthy.', lv: 83, res: 40, hp: {tank: 97}, hot: {tank: {[RS]: [1, 17]}}, cd: {[VR]: 7}, ans: [[FT]], why: 'It gives Force back while it does damage.'},
      {q: 'Everyone is healthy, and nothing is happening for a moment.', lv: 31, hp: {tank: 98, you: 100, d1: 100, d2: 100}, hot: {tank: {[RS]: [1, 17]}}, cd: {[VR]: 7, [FT]: 5}, ans: [[AF], [CR], ['Shock'], [LS]], why: '{Affliction} is your first damage filler, then {Crushing Darkness}.'},
      {q: 'You are at 30% yourself. The tank is at 65%.', hp: {tank: 65, you: 30}, ans: [[SB, 'you'], [DH, 'you'], [IN, 'you'], [DI, 'you']], why: 'If you go down, everyone does. Shield yourself first, then heal.'},
      {q: 'The tank is at 55% and already had a shield a moment ago.', until: 35, hp: {tank: 55}, set: g => { g.unit('tank').ion = 11; }, ans: [[DI, 'tank']], why: 'Your big heal. The shield cannot go on the same person again yet.'},
      {q: 'The melee damage dealer is at 78%. Nothing else is happening.', until: 35, hp: {d1: 78}, ans: [[DH, 'd1'], [RS, 'd1']], why: 'A small heal for a small problem.'},
      {q: 'The tank is at 45% and the melee damage dealer is at 20%.', until: 35, hp: {tank: 45, d1: 20}, ans: [[SB, 'd1'], [DH, 'd1']], why: 'The lowest person first. The shield is instant.'}]
  };
  return H;
})();
HEALERS.bodyguard = (() => {
  const KS = 'Kolto Shell', HS = 'Healing Scan', ES = 'Emergency Scan', RS = 'Rapid Scan', PS = 'Progressive Scan', KM = 'Kolto Missile', KT = 'Kolto Shot', SG = 'Supercharged Gas', EV = 'Explosive Ventilation', CU = 'Cure', SC = 'Supercharge', EN = 'Electro Net';
  const H = {
    res: {imp: 'Heat', rep: 'Energy Cells', heat: true}, tokens: {name: SC, start: 0, lv: 15, max: () => 10},
    regen: (r, g) => (r > 60 ? 5 : r > 42 ? 4 : r > 20 ? 3 : 2) + (g.s.buff.vent ? g.level >= 83 ? 50 / 6 : 50 / 3 : 0), /* rates from an older guide */
    dryTip: 'You ran hot for a lot of the fight. Put a {Kolto Shot} between bigger heals: it costs nothing.',
    top: [PS, ES, HS], cleanse: CU, buffs: {scg: SG, inst: HS, vent: EV}, healMod: g => g.s.buff.scg || (g.s.buff.vent && g.level >= 83) ? 1.05 : 1,
    /* cooldowns, heat and amounts are est unless the tooltip gives them */
    ab: {
      [KS]: {lv: 35, cost: 8, hot: {dur: 180, every: 2.5, amt: 0, max: 7}, on: (g, x) => { x.hot[KS].n = 7; }},
      [PS]: {lv: 60, cost: 28, chan: 2.4, ticks: 4, cd: 15, aoe: 4, tick: 6, onTick: g => { if (g.level >= 80) g.token(1); }},
      [ES]: {lv: 31, cost: g => g.level >= 60 ? 0 : 12, cd: 15, on: (g, x) => { g.heal(x, g.s.buff.crit ? 26 : 16, ES); delete g.s.buff.crit; if (g.level >= 60) g.buff('inst', 15); }},
      [HS]: {lv: 15, cost: g => g.s.buff.scg ? 10 : 15, cast: 2, cd: 9, instant: g => { if (g.s.buff.inst) { delete g.s.buff.inst; return true; } }, amt: 24, on: g => { if (g.s.buff.scg) g.s.cd[HS] = 0; if (g.level >= 80 && !g.s.cd.over) { g.token(3); g.s.cd.over = 15; } }},
      [RS]: {lv: 19, cost: 17, cast: 1.5, amt: 17, on: g => g.token(g.level >= 43 ? 2 : 1)},
      [KM]: {lv: 47, cost: 15, cd: 6, on: (g, x) => { g.near(x, 8).forEach(y => g.heal(y, 9, KM)); }},
      [KT]: {lv: 7, cost: 0, amt: 4.5, on: g => { g.token(1); if (g.level >= 73) g.s.res = Math.min(100, g.s.res + 1); }},
      [SG]: {lv: 15, off: true, self: true, ta: -10, on: g => { g.buff('scg', 8); if (g.level >= 80) g.buff('crit', 20); g.s.res = Math.min(100, g.s.res + 10); g.s.cd[HS] = 0; }},
      [EV]: {lv: 12, young: 'Vent Heat', lvNew: 83, off: true, self: true, cd: 120, on: g => { if (g.level >= 83) g.s.res = Math.min(100, g.s.res + 25); g.buff('vent', g.level >= 83 ? 6 : 3); }},
      [CU]: {lv: 39, cost: 8, cd: 4.5, cleanse: true},
      [EN]: {lv: 60, cost: 15, cd: 90, enemy: true, dmg: 4}, 'Unload': {lv: 27, cost: 24, chan: 3, ticks: 3, cd: 15, enemy: true, dmg: 4}, 'Power Shot': {lv: 4, cost: 15, cast: 1.5, enemy: true, dmg: 1.5, ta: 1}, 'Rapid Shots': {lv: 1, cost: 0, enemy: true, dmg: 1, ta: 1}},
    onHot: (g, n, x) => { if (n === KS && x.hp < 99) { g.heal(x, 5.5, KS); if (--x.hot[KS].n <= 0) x.hot[KS].left = 0; } },
    best(g) {
      const s = g.s, t = g.unit('tank'), low = g.lowest(), r = n => g.ready(n), hurt = g.under(80), bad = g.live().find(x => x.bad), sh = t.hot[KS], B = s.buff;
      if (s.t < 0) return r(KS) && !sh ? {n: KS, who: 'tank', why: 'On the tank before every pull.'} : null;
      if (low.hp < 45) {
        if (r(ES)) return {n: ES, who: low.id, why: 'Instant. It also makes your next {Healing Scan} instant.'};
        if (r(HS)) return {n: HS, who: low.id, why: B.inst ? 'Instant right now.' : 'Your biggest single heal.'};
        if (r(RS)) return {n: RS, who: low.id, why: 'The others are on cooldown, and they need healing now.'};
      }
      if (bad && r(CU)) return {n: CU, who: bad.id, why: 'Nobody is about to die, and every second of the poison costs you healing.'};
      if (r(EV) && s.res < 40) return {n: EV, who: 'you', why: 'You are running hot, and this clears a lot of it.'};
      if (r(SG) && low.hp < 90) return {n: SG, who: 'you', why: '10 {Supercharge}, so use it. {Healing Scan} has no cooldown while it runs.'};
      if (r(KS) && (!sh || sh.n < 2 || sh.left < 5)) return {n: KS, who: 'tank', why: sh ? 'Nearly used up on the tank.' : 'It has run out on the tank.'};
      if (r(PS) && g.under(92) >= 1) return {n: PS, who: low.id, why: 'On cooldown, for one person or for several.'};
      if (hurt >= 4 && r(KM)) return {n: KM, who: low.id, why: 'Four people are hurt and stand together.'};
      if (r(ES) && low.hp < 86) return {n: ES, who: low.id, why: 'On cooldown, and it makes {Healing Scan} instant.'};
      if (r(HS) && (low.hp < 78 || (B.inst && low.hp < 90))) return {n: HS, who: low.id, why: B.inst ? 'Instant after {Emergency Scan}.' : 'They need a real heal and this is your biggest.'};
      if (low.hp < 62 && r(RS) && s.res > 40) return {n: RS, who: low.id, why: 'Nothing else is ready and they still need a real heal.'};
      if (low.hp < 95 || s.res < 50) return low.hp < 99 ? {n: KT, who: low.id, why: 'Free, still heals, and lets you cool down.'} : {n: 'Rapid Shots', who: '', why: 'Free damage while you cool down.'};
      for (const n of [EN, 'Unload', 'Power Shot']) if (r(n) && s.res > 65) return {n, who: '', why: 'Nobody is hurt and you are running cool.'};
      return {n: 'Rapid Shots', who: '', why: 'Free damage while nobody needs you.'};
    },
    who: [
      {q: 'The pull starts in a few seconds and everyone is at full health.', lv: 35, say: 'Pull in 5s', hp: {tank: 100, you: 100, d1: 100, d2: 100}, ans: [[KS, 'tank']], why: 'It heals the tank each time they are hit, for up to 7 hits.'},
      {q: 'The ranged damage dealer is about to die.', hp: {tank: 78, d2: 18}, lv: 31, ans: [[ES, 'd2']], why: 'Instant. Then {Healing Scan} is instant too.'},
      {q: 'The tank is at 40%. You just used {Emergency Scan}.', lv: 60, hp: {tank: 40}, hot: {tank: {[KS]: [5, 100]}}, cd: {[ES]: 14}, buff: {inst: 14}, ans: [[HS, 'tank']], why: '{Emergency Scan} made it instant. These two belong together.'},
      {q: 'Everyone is hurt and the group is spread out.', lv: 60, say: 'Everyone was hit', hp: {tank: 66, you: 64, d1: 58, d2: 61}, hot: {tank: {[KS]: [5, 100]}}, ans: [[PS]], why: 'It reaches 4 people up to 20m apart. {Kolto Missile} needs them in one spot.'},
      {q: 'Four people are hurt and stand on top of each other. {Progressive Scan} is on cooldown.', lv: 47, hp: {tank: 62, you: 60, d1: 55, d2: 63}, cd: {[PS]: 10}, hot: {tank: {[KS]: [5, 100]}}, ans: [[KM]], why: 'Four or more people in one place is exactly when it is worth it.'},
      {q: 'The melee damage dealer is poisoned. Nobody is low.', lv: 39, bad: 'd1', hp: {tank: 82, d1: 76}, ans: [[CU, 'd1']], why: 'Cleanse first. It removes tech and physical effects, not Force effects.'},
      {q: '{Kolto Shell} has run out on the tank. Nobody is in danger.', lv: 35, hp: {tank: 88}, cd: {[PS]: 7, [ES]: 6}, ans: [[KS, 'tank']], why: 'It should always be on the tank.'},
      {q: 'You have 10 {Supercharge} and a lot of healing ahead of you.', hp: {tank: 62, d1: 70}, ta: 10, hot: {tank: {[KS]: [5, 100]}}, ans: [[SG]], why: 'It clears some {Heat} and removes the cooldown of {Healing Scan}.'},
      {q: 'You have almost no {Heat} left to spend. The tank is at 85%.', res: 15, hp: {tank: 85}, hot: {tank: {[KS]: [5, 100]}}, cd: {[EV]: 70}, ta: 2, ans: [[KT, 'tank']], why: 'It costs nothing, so you cool down while you still heal.'},
      {q: 'You have almost no {Heat} left to spend, and the whole group is hurt.', res: 12, hp: {tank: 55, you: 60, d1: 50, d2: 58}, hot: {tank: {[KS]: [5, 100]}}, ta: 3, ans: [[EV]], why: 'This is the moment for it. You need room for real heals.'},
      {q: 'Everyone is healthy and you are running cool.', hp: {tank: 98, you: 100, d1: 100, d2: 100}, hot: {tank: {[KS]: [6, 120]}}, cd: {[PS]: 6}, ans: [[EN], ['Unload'], ['Power Shot'], ['Rapid Shots']], why: '{Electro Net} is the first damage choice, then {Unload}.'},
      {q: 'You are at 30% yourself. The tank is at 65%.', hp: {tank: 65, you: 30}, ans: [[ES, 'you'], [HS, 'you'], [RS, 'you']], why: 'If you go down, everyone does. Heal the person closest to dying, even when that is you.'},
      {q: 'The tank is at 55%. Nobody else is hurt.', until: 31, hp: {tank: 55}, ans: [[HS, 'tank']], why: 'Your biggest heal.'},
      {q: 'The melee damage dealer is at 90%. Nothing else is happening.', until: 60, hp: {d1: 90}, ans: [[KT, 'd1']], why: 'A small, free heal for a small problem.'},
      {q: 'The tank is at 45%. {Healing Scan} is on cooldown.', lv: 19, until: 31, hp: {tank: 45}, cd: {[HS]: 5}, ans: [[RS, 'tank']], why: 'The next best heal while the big one is on cooldown.'}]
  };
  return H;
})();
