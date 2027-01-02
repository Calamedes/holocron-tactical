/* Trainer data, one entry per discipline. Ability names are Imperial, like the rest of the data. Levels are from Jedipedia's 8.0 discipline page. */
window.TRAIN = {
  shieldtech: {
    /* level each ability is learned */
    lv:{'Rapid Shots':1,'Rocket Punch':1,'Flame Burst':1,'Rail Shot':4,'Flame Sweep':7,'Determination':10,'Quell':12,'Vent Heat':13,'Energy Yield':15,'Firestorm':15,'Energy Shield':17,'Heavy Flamethrower':23,'Neural Dart':23,'Sonic Missile':31,'Kolto Overload':32,'Heat Blast':35,'Payday':39,'Explosive Fuel':40,'Rising Phoenix':47,'Shatter Slug':47,'Shoulder Cannon':60,'Oil Slick':60,'Hydraulic Overrides':68,'Personal Heavy Ordnance':83},
    /* before you learn the first ability, its key holds the second one */
    before:{'Heavy Flamethrower':'Firestorm','Payday':'Heat Blast','Personal Heavy Ordnance':'Shoulder Cannon'},
    opener:{
      far:[['Personal Heavy Ordnance','Before the pull, so the missiles are loaded.','off'],['Rising Phoenix','Gets you in from 10 to 30m and makes your next two {Flame Burst}s free.'],['Rocket Punch','Sets off your cylinder. That gives a {Heat Screen} charge and puts damage over time on the target.'],['Flame Burst','Free after {Rising Phoenix}.'],['Rail Shot','Works now because the target has damage over time on it. Second {Heat Screen} charge.'],['Explosive Fuel','Off the GCD, just before the channel.','off'],['Heavy Flamethrower','3s channel. Then start the priority list.','ch']],
      near:[['Personal Heavy Ordnance','Before the pull, so the missiles are loaded.','off'],['Heavy Flamethrower','3s channel in a 10m cone. Good first threat.','ch'],['Rocket Punch','Sets off your cylinder. That gives a {Heat Screen} charge and puts damage over time on the target.'],['Flame Burst','Filler while your bigger hits come up.'],['Rail Shot','Works now because the target has damage over time on it. Second {Heat Screen} charge.'],['Explosive Fuel','Off the GCD, just before the channel.','off'],['Heavy Flamethrower','Only because its proc reset it. If it is still on cooldown in game, play the "Close, no reset" opener.','ch']],
      noreset:[['Personal Heavy Ordnance','Before the pull, so the missiles are loaded.','off'],['Heavy Flamethrower','3s channel in a 10m cone. This starts its 18s cooldown.','ch'],['Rocket Punch','Sets off your cylinder. That gives a {Heat Screen} charge and puts damage over time on the target.'],['Flame Burst','Filler while your bigger hits come up.'],['Rail Shot','Works now because the target has damage over time on it. Second {Heat Screen} charge.'],['Shatter Slug','{Heavy Flamethrower} is still on cooldown, so this is the next attack that is ready.'],['Flame Burst','Filler. {Rocket Punch} is back right after this.']]},
    /* rotation drill, highest first: [ability, note, needs its proc] */
    prio:[['Payday','3 charges'],['Heavy Flamethrower'],['Rocket Punch'],['Rail Shot'],['Shatter Slug'],['Heavy Flamethrower','proc',1],['Flame Sweep','2+ targets'],['Flame Burst'],['Rapid Shots','low energy']],
    absorb:[['Energy Yield','Press it as the hit comes in. With the Supercommando implant it absorbs damage for 3s.','off'],['Rocket Punch','Fills the time while the 3s shield is up.'],['Rail Shot','Fills the rest of it.'],['Payday','{Energy Yield} reset it and filled your charges. Press it once the 3s shield is gone.','off']],
    absorbLow:[['Energy Yield','Press it as the hit comes in.','off'],['Rocket Punch','Builds a {Heat Screen} charge.'],['Rail Shot','Builds another one.'],['Payday','Only once it is off cooldown and you have 3 charges. {Energy Yield} does not reset it until level 83.','off']],
    calls:[
      ['Tank buster next. You have 3 {Heat Screen} charges and {Payday} is ready.','Payday','25% more absorb for 6s. This is what you were saving it for.'],
      ['Big hit in 2 seconds. {Payday} is on cooldown.','Energy Yield','The start of your emergency absorb series.'],
      ['The boss starts 15 seconds of heavy damage on you.','Energy Shield','25% less damage for 15s, whatever the damage type.'],
      ['Your health is sliding and the next hits may take you under 35%.','Kolto Overload','It waits until you reach 35%, then heals you. Press it before you get there.'],
      ['A pack of melee adds is beating on you in one spot.','Oil Slick','15% less accuracy for everything standing in it, for 10s.'],
      ['One add breaks loose and runs at the healer.','Neural Dart','Single taunt, 30m range.'],
      ['Three adds run at the healer.','Sonic Missile','Your group taunt.'],
      ['Lots of ordinary hits are coming and your other defensives are on cooldown.','Explosive Fuel','35% more defense chance while it runs.',68],
      ['The boss is about to knock you back.','Hydraulic Overrides','Immune to knockbacks, roots and slows for 8s. Needs the level 68 pick.'],
      ['An add starts a heal you can interrupt.','Quell','Your interrupt.'],
      ['You are stunned and a big hit is coming.','Determination','Breaks the stun so you can press something else.']]
  }
};
/* reasons for abilities no priority or cooldown list explains */
window.TRAIN_WHY = {
  'Raidbuff / adrenal':'Off the GCD. Use them right before your hardest hits.', 'Force Charge':'Gets you to the target and builds {Rage}.', 'Enrage':'{Rage} at once, off the GCD.', 'Smash':'Hits everything around you. First threat on a pack.',
  'Crushing Darkness':'Worth casting only with its proc.', 'Personal Heavy Ordnance Salvo':'Fires the missiles you loaded. Off the GCD.', 'Serrated Shot':'Your bleed. Keep it up the whole fight.', 'Incendiary Missile':'Your burn. Keep it up the whole fight.',
  'Crippling Slice':'Ends the combo that {Volatile Substance} starts.', 'Corrosive Dart':'Damage over time.', 'Interrogation Probe':'Damage over time.'};
/* Every other spec plays the opener and the rotation blocks from its own page (data/classes-*.js), so those are not repeated here.
   order = the order its blocks come round in (left out: at random, because you pick the block by what you see)
   blocks = only where the page's blocks can't be played as they are · why = reason for an ability the page's priority and cooldown lists don't explain
   calls = [what is about to happen, answer, why]. Facts are from the spec page's cooldown and defense tables and the 8.0 tooltips. Only use an ability here if the page's recommended tree has it. */
(() => {
  const MEDPAC = 'A small instant heal, once per fight. Do not die holding it.';
  const C = {
    sorcerer: [
      ['A huge hit is about to land on you and you can afford to stop casting.', 'Force Barrier', 'Full immunity while you channel it. Stop as soon as the hit has landed.'],
      ['The pull starts in a few seconds and damage will reach you early.', 'Static Barrier', 'A free shield you can put up before the fight.'],
      ['You are at 60% health and nothing else is coming for a while.', 'Unnatural Preservation', 'An instant self-heal. Use it early and often, not only in an emergency.'],
      ['You have to run 30m out of a circle.', 'Force Speed', '150% more speed for a moment.'],
      ['You marked a safe spot before this phase. Now get back to it.', 'Phase Walk', 'Takes you back to your mark from up to 60m away.'],
      ['An add starts a heal you can interrupt.', 'Jolt', 'Your interrupt.'],
      ['An ally is standing in fire and cannot get out.', 'Extrication', 'Pulls them to you and lowers their threat.'],
      ['Three weak adds run at you.', 'Overload', 'Knocks them back and roots them for 5s.'],
      ['You are stunned, and nothing dangerous is coming yet.', 'Unbreakable Will', 'Breaks the stun.'],
      ['{Unnatural Preservation} is on cooldown and you are very low.', 'Medpac', MEDPAC]],
    assassin: [
      ['An add starts a heal you can interrupt.', 'Jolt', 'Your interrupt.'],
      ['You are stunned and a big hit is coming.', 'Unbreakable Will', 'Breaks the stun so you can press something else.'],
      ['You have to run 20m out of a circle.', 'Force Speed', 'A short burst of speed.']],
    assassinDps: [
      ['Adds start hitting you with their sabers and blasters.', 'Deflection', '50% more defense against melee and ranged attacks for 12s.'],
      ['The boss is about to hit you with a big Force attack.', 'Force Shroud', 'Close to immune to Force and tech for a few seconds, and it cleanses you. It does nothing against melee and ranged.'],
      ['You are about to pull the boss off the tank.', 'Mass Mind Control', 'Lowers your threat.'],
      ['The boss has turned on you, and {Mass Mind Control} is on cooldown.', 'Force Cloak', 'Takes you out of combat and drops your threat.'],
      ['The boss has moved 25m away from you.', 'Phantom Stride', 'Puts you back next to it.'],
      ['You are very low and every defensive is on cooldown.', 'Medpac', MEDPAC]],
    juggernaut: [
      ['The boss fires a single-target Force or ranged attack at you.', 'Saber Reflect', 'Sends it back for a few seconds. It does not work on melee hits or area attacks.'],
      ['You took a beating and you are down to 50% health. More hits are coming.', 'Blind to Pain', 'Each hit you take uses up a charge and heals you. It works even while you are stunned.'],
      ['You are stunned, at full health, and need to move.', 'Unleash', 'Breaks the stun.'],
      ['The whole room is about to take area damage.', 'Threatening Scream', 'With {Hardened Defense}, 60% less damage from area attacks for 15s.'],
      ['An add starts a heal you can interrupt.', 'Disruption', 'Your interrupt.'],
      ['{Blind to Pain} is on cooldown and you are very low.', 'Medpac', MEDPAC]],
    marauder: [
      ['Lots of ordinary hits are coming for the next half minute.', 'Cloak of Pain', '20% less damage. It keeps going for up to 30s while you are being hit.'],
      ['Two hard melee swings are about to land on you.', 'Saber Ward', '50% more defense against melee and ranged attacks, and 25% less Force and tech damage.'],
      ['One big hit is coming, and you can stop attacking for it.', 'Force Camouflage', 'Half damage while it lasts. Attacking ends it early.'],
      ['The whole group has to run across the room.', 'Predation', 'The group moves 80% faster and slows are cleared. It costs 30 {Fury}.'],
      ['An add starts a heal you can interrupt.', 'Disruption', 'Your interrupt.'],
      ['You are stunned and a big hit is coming.', 'Unleash', 'Breaks the stun so you can press something else.'],
      ['The boss has moved 25m away from you.', 'Force Charge', 'Puts you back next to it and builds {Rage}.'],
      ['You are very low and every defensive is on cooldown.', 'Medpac', MEDPAC]],
    sniper: [
      ['One big hit is about to land on you.', 'Shield Probe', 'Absorbs damage for up to 10s. Press it just before the hit.'],
      ['Heavy area damage is coming and you can stay in cover.', 'Entrench', '60% less area damage for 20s, but only in cover.'],
      ['The boss is about to knock everyone back.', 'Entrench', 'You cannot be moved or stunned while you stay in cover.'],
      ['The whole group is about to take heavy damage in one spot.', 'Ballistic Shield', '20% less damage for everyone inside the bubble. Tell them where it is.'],
      ['You are about to pull the boss off the tank.', 'Countermeasures', 'Lowers your threat.'],
      ['{Shield Probe} and {Entrench} are both on cooldown, and the hard part starts now.', 'Meticulous Preparation', 'Resets them. Pressing it while they are ready wastes it.'],
      ['You have to get out of a circle right now.', 'Covered Escape', 'A quick roll.'],
      ['An add starts a heal you can interrupt.', 'Distraction', 'Your interrupt.'],
      ['You are stunned and a big hit is coming.', 'Escape', 'Breaks the stun so you can press something else.'],
      ['You are very low and every defensive is on cooldown.', 'Medpac', MEDPAC]],
    operative: [
      ['Adds start hitting you with melee and ranged attacks.', 'Evasion', 'You dodge almost everything for a few seconds. It does not dodge Force or tech.'],
      ['A big tech hit is about to land on you.', 'Shield Probe', 'Absorbs damage for up to 10s. {Evasion} would not help here.'],
      ['Damage you cannot avoid keeps ticking on you for 15 seconds.', 'Experimental Stim', 'It heals you and lowers the damage you take for 15s.'],
      ['A circle appears under you and you need to be out now.', 'Exfiltrate', 'A roll that avoids everything for 1.5s. Keep one charge for this.'],
      ['The boss has turned on you, and {Evasion} is on cooldown.', 'Cloaking Screen', 'Takes you out of combat and drops your threat. Do not do this while solo: the fight may reset.'],
      ['You have one harmful tech effect on you and nothing else is wrong.', 'Toxin Scan', 'Removes up to 2 effects and leaves {Evasion} ready.'],
      ['An add starts a heal you can interrupt.', 'Distraction', 'Your interrupt.'],
      ['You are stunned and a big hit is coming.', 'Escape', 'Breaks the stun so you can press something else.'],
      ['You are very low and every defensive is on cooldown.', 'Medpac', MEDPAC]],
    mercenary: [
      ['Steady damage is coming for the next 10 seconds.', 'Energy Shield', '25% less damage. With {Trauma Regulators}, every direct hit you take meanwhile heals you when it ends.'],
      ['Your health is sliding and a hit may take you very low.', 'Kolto Overload', 'It waits until you are low, then heals you. Press it before you get there.'],
      ['The boss aims one big single-target attack at you.', 'Responsive Safeguards', 'Absorbs direct single-target damage for 6s, sends half back and heals you. It does not stop area damage.'],
      ['The boss is about to knock you back.', 'Hydraulic Overrides', 'You cannot be slowed or knocked around while it runs, and you move 60% faster.'],
      ['Three adds jump on you in melee.', 'Jet Boost', 'Blasts everything near you away and slows it.'],
      ['An add starts a heal you can interrupt.', 'Disabling Shot', 'Your interrupt.'],
      ['You are stunned and have to run.', 'Determination', 'Breaks the stun.'],
      ['{Kolto Overload} is on cooldown and you are very low.', 'Medpac', MEDPAC]],
    powertech: [
      ['Steady damage is coming for the next 10 seconds.', 'Energy Shield', '25% less damage before armor. The hits you take also bring it back sooner.'],
      ['Your health is sliding and a hit may take you very low.', 'Kolto Overload', 'It waits until you are low, then heals you. Press it before you get there.'],
      ['You are about to pull the boss off the tank.', 'Sonic Missile', 'Lowers your threat.'],
      ['The boss is about to knock you back.', 'Hydraulic Overrides', 'You cannot be slowed or knocked around while it runs.'],
      ['The boss has moved 25m away from you.', 'Jet Charge', 'Puts you back next to it.'],
      ['An add starts a heal you can interrupt.', 'Quell', 'Your interrupt.'],
      ['You are stunned and a big hit is coming.', 'Determination', 'Breaks the stun so you can press something else.'],
      ['Four weak adds surround you and you need a few seconds.', 'Carbonize', 'Stuns everything around you.'],
      ['You are very low and every defensive is on cooldown.', 'Medpac', MEDPAC]]
  };
  const CLOAKS = [['You are about to pull an add off the tank.', 'Cloud Mind', 'Lowers your threat and cuts damage taken by 25% for 6s.']];
  const WARD = [
    ['Adds start hitting you with their sabers and blasters.', 'Saber Ward', '50% more defense against melee and ranged attacks, all of them for the first 2s.'],
    ['A long stretch of heavy damage starts, and your healers know about it.', 'Endure Pain', '30% more maximum health for a while, and it cleanses you. That health goes away at the end.'],
    ['The boss has moved 25m away from you.', 'Force Charge', 'Puts you back next to it and builds {Rage}.']];
  const UNDYING = [['A hit is coming that would kill you, and everything else is on cooldown.', 'Undying Rage', '99% less damage for a few seconds.']];
  const FLARE = [['You are about to pull the boss off the tank.', 'Chaff Flare', 'Lowers your threat. You also avoid more attacks for 6s.']];
  Object.assign(TRAIN, {
    /* ---------- tanks ---------- */
    darkness: {
      why:{'Force Pull':'Brings a loose enemy to you, and gives you threat from the first second.'},
      calls:[...C.assassin,
        ['{Dark Ward} has 2 charges left.', 'Dark Ward', 'Never let it run out. Press it on cooldown, whatever else is going on.'],
        ['The boss starts a fast series of saber hits on you.', 'Deflection', '50% more defense against melee and ranged attacks for 12s.'],
        ['One big Force blast is coming, and it will also leave a debuff.', 'Force Shroud', '3s of near immunity to Force and tech, and it cleanses you.'],
        ['Heavy damage is coming, and you do not know what type it is.', 'Overcharge Saber', '25% less damage for 15s plus a 15% heal. It works on everything.'],
        ['Twenty seconds of energy damage is coming. {Deflection} and {Overcharge Saber} are on cooldown.', 'Recklessness', '30% more shield absorption for 20s. Your shield works on energy and kinetic hits.'],
        ['One add breaks loose and runs at the healer.', 'Mind Control', 'Single taunt.'],
        ['Three adds run at the healer.', 'Mass Mind Control', 'Your group taunt.'],
        ['A ranged add stands 25m away and will not come closer.', 'Force Pull', 'Pulls it into your pack.'],
        ['{Overcharge Saber} is on cooldown and you are very low.', 'Medpac', MEDPAC]]},
    immortal: {
      calls:[...C.juggernaut.filter(c => c[1] !== 'Threatening Scream'), ...WARD,
        ['A big hit of internal or elemental damage is coming.', 'Invincible', '40% less damage of every type for 10s. Your shield and armor do not stop this kind.'],
        ['One add breaks loose and runs at the healer.', 'Taunt', 'Single taunt. It has to attack you for 6s.'],
        ['Three adds run at the healer.', 'Threatening Scream', 'Your group taunt. With {Hardened Defense} it also cuts area damage by 60% for 15s.'],
        ['The healer has a hard hitter on them, 20m away from you.', 'Intercede', 'You leap to them. They take 20% less damage and lose threat.']]},
    /* ---------- healers ---------- */
    corruption: {
      calls:[...C.sorcerer, ...CLOAKS,
        ['The tank has no shield and the next hit is theirs.', 'Static Barrier', 'Shield the tank as often as you can.'],
        ['The whole group is hurt and stands in one place.', 'Revivification', 'Heals everyone who stays in the circle.'],
        ['A harmful Force effect is ticking on the tank. Nobody is low.', 'Expunge', 'Your cleanse. It removes Force, mental and physical effects.'],
        ['Light damage is ticking on five people who are spread out.', 'Roaming Mend', 'It bounces to up to 5 people.'],
        ['Group damage starts in 3 seconds and will last a while.', 'Polarity Shift', 'Faster casts, and nobody can interrupt you.']].filter(c => c[0] !== C.sorcerer[1][0])},
    medicine: {
      calls:[...C.operative,
        ['A DPS is dead and the boss has half its health left.', 'Resuscitation Probe', 'Revives them in the fight. It shares a 5-minute limit.'],
        ['One ally is about to die. You have a {Tactical Advantage}.', 'Surgical Probe', 'Instant heal.'],
        ['The whole group just took a big hit.', 'Recuperative Nanotech', 'Move it to the top when everyone is hurt.'],
        ['A heal over time is missing on the tank and nobody is in danger.', 'Kolto Probe', 'Keep 2 stacks on each tank.']]},
    bodyguard: {
      why:{'Kolto Missile':'Put it where the group will stand. It leaves a healing pool.'},
      calls:[...C.mercenary,
        ['{Kolto Shell} has run out on the tank. Nobody is in danger.', 'Kolto Shell', 'Put it back. It heals them each time they are hit.'],
        ['A harmful tech effect is ticking on the tank. Nobody is low.', 'Cure', 'Your cleanse. It removes tech and physical effects.'],
        ['One ally is about to die.', 'Emergency Scan', 'Instant heal. It also makes your next {Healing Scan} instant.'],
        ['The whole group is hurt and stands in one place.', 'Kolto Missile', 'Heals up to 8 people and leaves a healing pool.'],
        ['You have 10 Supercharge stacks and a long burst of healing ahead.', 'Supercharged Gas', 'More healing, less Heat, and {Healing Scan} has no cooldown while it runs.']]},
    /* ---------- damage ---------- */
    madness: {order:[1,0], why:{'Force Speed':'Just before {Death Field}. It sets off the Gathering Storm implant bonus.'}, calls:C.sorcerer},
    lightning: {why:{'Force Speed':'Right after {Thundering Blast}. It sets off the Gathering Storm implant bonus and makes two {Lightning Bolt}s instant.'}, calls:[...C.sorcerer, ...CLOAKS]},
    hatred: {why:{'Phantom Stride':'Gets you to the boss and lights up {Eradicate}.','Stealth':'Before the pull.'}, calls:[...C.assassin, ...C.assassinDps]},
    deception: {why:{'Phantom Stride':'Gets you to the boss and opens your burst window.','Stealth':'Before the pull.','Lacerate':'Before the pull.'}, calls:[...C.assassin, ...C.assassinDps]},
    vengeance: {order:[0,1,2,3], calls:[...C.juggernaut, ...WARD]},
    rage: {order:[0,1,0,1,2], calls:[...C.juggernaut, ...WARD]},
    annihilation: {why:{'Berserk':'Just before {Force Rend}, so its first hit uses a {Berserk} charge.','Rabid':'30 {Fury} at once, so {Berserk} is ready.'}, calls:[...C.marauder, ...UNDYING]},
    carnage: {why:{'Berserk':'Your biggest window. It gives extra {Ferocity} stacks.','Rabid':'30 {Fury} at once, so {Berserk} is ready again.'}, calls:[...C.marauder, ...UNDYING]},
    fury: {order:[0,1], why:{'Berserk':'Buffs the block that follows.','Rabid':'30 {Fury} at once, so {Berserk} is ready.'}, calls:[...C.marauder,
      ['A hit you can dodge is a moment away, and you have room in front of you.', 'Mad Dash', 'You avoid melee and ranged attacks completely during the dash. The timing is tight.']]},
    marksmanship: {order:[0,1], why:{'Crouch':'Get into cover before the pull.','Corrosive Dart':'Damage over time. Put it on once, early.'}, calls:C.sniper},
    engineering: {order:[0,1], why:{'Crouch':'Get into cover before the pull.','Interrogation Probe':'{EMP Discharge} needs it on the target.','Snipe':'Filler.'}, calls:C.sniper},
    virulence: {why:{'Crouch':'Get into cover before the pull.'}, calls:C.sniper},
    concealment: {order:[1,2], why:{'Stealth':'Before the pull.'}, calls:C.operative},
    lethality: {why:{'Stealth':'Before the pull.','Cloaking Screen':'{Lethal Strike} hits harder from stealth. Only do this in a group.'}, calls:C.operative},
    arsenal: {calls:[...C.mercenary, ...FLARE]},
    io: {order:[0,3,1,2], why:{'Unload':'Brings {Mag Shot} straight back.'}, calls:[...C.mercenary, ...FLARE]},
    ap: {why:{'Flame Sweep':'Before the pull.'}, calls:C.powertech},
    pyrotech: {order:[0,1], why:{'Flame Sweep':'Before the pull.'}, calls:C.powertech,
      /* the page's blocks with each filler slot filled the way its opener fills them */
      blocks:[
        {name:'First half (GCD 1 to 10)', when:'{Scorch} needs to be applied. {Flaming Fist} and {Flame Burst} fill the gaps.', seq:[['Scorch'],['Flame Burst'],['Incendiary Missile'],['Flaming Fist'],['Rail Shot'],['Flame Burst'],['Searing Wave'],['Flame Burst'],['Immolate'],['Flaming Fist']]},
        {name:'Second half (GCD 11 to 20)', when:'Straight after the first half. Then start again.', seq:[['Flame Burst'],['Flame Burst'],['Incendiary Missile'],['Flame Burst'],['Rail Shot'],['Flaming Fist'],['Searing Wave'],['Flame Burst'],['Immolate'],['Flame Burst']]}]}
  });
})();
