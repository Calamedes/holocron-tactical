/* Operations. Diagram coordinates 0-100. d = per-difficulty differences (sm / vm / mm). */
const OPS_STD = [['sm','Designed for pickup and Group Finder groups. Mechanics punish less and timers are generous. Fine at 352 to 370.'],['vm','Full mechanics with real enrage timers and more damage. 370 to 380 recommended.'],['mm','Master/Nightmare: extra mechanics, much tighter enrages, one-shots. 380 with augments and a practised group.']];
window.OPERATIONS = [
{id:'children-of-nul', isNew:true, name:'Children of Nul', setting:'The Enigma, Darth Nul\'s flagship', size:'8 players', rel:'8.0', diffs:['Story','Veteran'],
 intro:'8.0\'s new Operation takes your group aboard the Enigma to face what Darth Nul left behind. It is the only source of 8.0 gear drops, which upgrade your lowest-rated slot.',
 note:'This Operation launched on December 15, 2026. Boss names come from the official notes and community coverage; detailed mechanics are not yet confirmed by sources we trust, so this page sticks to what is known and will need updating. The developers have said the first boss is harder than intended on Story Mode. In 8.0a, the Enigma became visible to anyone who finished the current story or reached 85.',
 diffNotes:[['sm','Meant for pickup groups and Group Finder. Expect the first boss to take a few attempts while people learn it.'],['vm','The launch "hard" mode.'],['mm','Not released yet. The developers list it in their plan for 2027.']],
 bosses:[
  {n:'Kenox Oro, Nul\'s Acolyte', m:['A Force-user acolyte of Darth Nul. The designer said a few players who understand the mechanics should be able to carry a group to a kill in a few attempts.','Assign one or two people to read and call the mechanics; the rest focus on staying alive and out of hazards.','Bring medpacs and stims; story-mode damage is reported to be on the high side.'], d:{sm:'Reported as overtuned at launch; a fix may follow.', vm:'Full damage and timers.'}},
  {n:'Force Experiment V-0R', m:['A Force experiment created aboard the Enigma.','Expect add or phase mechanics; watch for anything that tethers or marks players and spread if unsure.']},
  {n:'Vunsilla Akossa, Last Daughter', m:['The final encounter, listed as "Last Daughter".','Save raid cooldowns and your raid buff for her final phase until the group learns her damage pattern.']}],
 tips:['Gear drops upgrade the lowest-rated slot, and every slot must be at least 352 to qualify. Up to 21 upgrades a week.','Group Finder Operations give 350 Tech Fragments in 8.0.'],
 prompt:'Create a dark sci-fi tactical infographic poster for a Star Wars: The Old Republic operation set aboard a sinister Sith flagship called the Enigma, with dark red corridors, Force-experiment labs and an ancient throne room. Show a top-down route with three numbered boss markers: 1. Kenox Oro, Nul\'s Acolyte; 2. Force Experiment V-0R; 3. Vunsilla Akossa, Last Daughter. Holographic HUD styling, charcoal background, crimson accents, blue tank, green healer and orange DPS markers, no copyrighted logos.'},

{id:'eternity-vault', name:'Eternity Vault', setting:'Belsavis', size:'8 or 16 players', rel:'Launch', diffs:['Story','Veteran','Master'],
 intro:'The original raid: an ancient Rakatan prison holding the Infernal One, Soa. A great first Operation.', diffNotes:OPS_STD,
 bosses:[
  {n:'Annihilation Droid XRR-3', m:['Tank faces it away from the group.','Spread for Missile Barrage and get out of the red circles.','In later phases, dodge the floor flames as it walks.'], d:{mm:'Higher damage and a tight enrage.'}},
  {n:'Gharj', m:['Tank-swap on the knockback debuff.','When he leaps between platforms, follow quickly and do not fall.','Pound shakes the platform: be on the correct one.'], d:{mm:'Faster enrage, harder platform phases.'}},
  {n:'Ancient Pylons', m:['A puzzle, not a fight: two teams each solve a pylon by matching the symbols.','Kill the adds that spawn on each side.'], d:{mm:'Shorter timer; adds hit harder.'}},
  {n:'Infernal Council', m:['Four Force-users; burn one at a time.','Interrupt heals and move out of the lightning circles.','Handle the Force-choked player quickly.']},
  {n:'Soa', m:['Phase 1: dodge ball lightning and break the pillars to drop him through floors.','Mind Traps: a trapped player must be freed by DPS.','Final phase: stay off falling platforms and burn him.'], diag:{shape:'circle', items:[{t:'boss',x:50,y:45,l:'SOA'},{t:'tank',x:50,y:28},{t:'haz',x:30,y:65,r:6,l:'ball'},{t:'haz',x:72,y:62,r:6,l:'ball'},{t:'add',x:20,y:35,l:'pillar'},{t:'add',x:80,y:35,l:'pillar'},{t:'dps',x:45,y:62,n:3},{t:'heal',x:62,y:80,n:2}]}, d:{mm:'Much tighter dps checks on pillars and the final phase.'}}]},

{id:'karaggas-palace', name:'Karagga\'s Palace', setting:'Nar Shaddaa', size:'8 or 16 players', rel:'Launch', diffs:['Story','Veteran','Master'],
 intro:'Raid the Hutt crime lord Karagga in his palace. Short, approachable and great for learning tank swaps.', diffNotes:OPS_STD,
 bosses:[
  {n:'Bonethrasher', m:['A rancor. Tank swap on the stacking debuff.','Kill the small adds before they reach the healers.','Stand away from the cage doors as it charges.']},
  {n:'Jarg and Sorno', m:['Two bosses: tank them apart.','Kill Sorno first in most strategies; interrupt his heals.','Spread for Jarg\'s cleaves.']},
  {n:'Foreman Crusher', m:['Tank faces him away; he knocks back and stuns.','Burrow phase: kill adds, then step on the rubble to avoid being swallowed.','Healers watch the Devour target.']},
  {n:'G4-B3 Heavy Fabricator', m:['Platforms rotate and the floor electrifies.','Stand on the right platform at the right time; tanks swap on debuffs.','Kill the turret adds.']},
  {n:'Karagga the Unyielding', m:['Tank keeps him facing away (fire breath).','Kill the robot adds when they spawn.','Use the fire-suppression stations to cleanse burning if needed.']}]},

{id:'explosive-conflict', name:'Explosive Conflict', setting:'Denova', size:'8 or 16 players', rel:'1.1', diffs:['Story','Veteran','Master'],
 intro:'Stop Warlord Kephess on the mining world of Denova. Introduced some of the game\'s most iconic tank swaps.', diffNotes:OPS_STD,
 bosses:[
  {n:'Zorn and Toth', m:['Two bosses, two tanks, taunt swap them on a timer.','Zorn leaps to a player: everyone stacks to share the damage.','Toth\'s Fearsome Roar: get out of his frontal.'], diag:{shape:'rect', items:[{t:'boss',x:30,y:45,l:'ZORN'},{t:'boss',x:70,y:45,l:'TOTH'},{t:'tank',x:30,y:28},{t:'tank',x:70,y:28},{t:'arrow',x:36,y:28,x2:64,y2:28,l:'swap on debuff',dash:1},{t:'dps',x:50,y:70,n:4,l:'stack for Zorn leap'},{t:'heal',x:50,y:86,n:2}]}},
  {n:'Firebrand and Stormcaller', m:['Fight on a platform; avoid the bombing runs.','Move out of the fire and lightning fields.','Kill them evenly or follow your group\'s kill order.']},
  {n:'Colonel Vorgath', m:['Phase 1 is a walker: kill the probes and adds.','Phase 2: tank Vorgath, kill the droids, stand in safe spots during the bombardment.']},
  {n:'Warlord Kephess', m:['Walker phase: dodge mortars and kill adds.','Kephess on foot: tank faces him away; spread for Mortar Volley.','Final phase: burn him while the walker bombs; stand near the bombs on the correct side.']}]},

{id:'terror-from-beyond', name:'Terror From Beyond', setting:'Asation', size:'8 or 16 players', rel:'1.2', diffs:['Story','Veteran','Master'],
 intro:'Battle the Dread Masters\' Terror from Beyond on a world of the Gree. Strong mechanics, great visuals.', diffNotes:OPS_STD,
 bosses:[
  {n:'The Writhing Horror', m:['Tentacles spawn: DPS kill them before they bind players.','Tank swap on the acid debuff.','Stay out of the green pools.']},
  {n:'The Dread Guards', m:['Three bosses; kill order matters.','Run away from the marked player (Lightning) and handle the Force bubble mechanic.','Spread for the AoE leap.']},
  {n:'Operator IX', m:['Split into teams to destroy the color-coded cores; you take a color debuff.','Kill the Regulators and keep the shield down.','Final burn on the Operator.']},
  {n:'Kephess the Undying', m:['Spread for bombs; tank swap on debuff.','Kill the adds; use the purple pads in the final phase.']},
  {n:'The Terror From Beyond', m:['Tentacles slam the platform: stay out.','Kill adds and portals; use the knockback-safe positions.','Big final burn.']}]},

{id:'scum-and-villainy', name:'Scum and Villainy', setting:'Darvannis', size:'8 or 16 players', rel:'2.0', diffs:['Story','Veteran','Master'],
 intro:'Seven bosses across a pirate stronghold, ending with Dread Master Styrak. Long but rewarding.', diffNotes:OPS_STD,
 bosses:[
  {n:'Dash\'Roode', m:['Kill the adds, then burn the boss.','Dodge the bomb and the cleave.']},
  {n:'Titan 6', m:['Dodge stomps and lasers; destroy the shields.','Kill the droid adds.']},
  {n:'Thrasher', m:['Tank swap; kill the larvae.','Avoid the burrow tunnels.']},
  {n:'Operations Chief', m:['Kill the turrets and enforcers in order.','Interrupt the chief.']},
  {n:'Olok the Shadow', m:['A trading and marking minigame with crystals and adds.','Kill the enforcers; use the market to buy what the strategy needs.']},
  {n:'Cartel Warlords', m:['Kill the warlords in order (often Ortuno, Kil\'Cik, Vinnax and Sebrin).','Avoid the turrets.']},
  {n:'Dread Master Styrak', m:['Kell Dragon pets and manifestation adds; tank everything properly.','Avoid the illusion beams; kill the manifestation.']}]},

{id:'dread-fortress', name:'The Dread Fortress', setting:'Oricon', size:'8 or 16 players', rel:'2.4', diffs:['Story','Veteran','Master'],
 intro:'Storm the Dread Masters\' stronghold on Oricon.', diffNotes:OPS_STD,
 bosses:[
  {n:'Nefra, Who Bars the Way', m:['Tank swap on the debuff.','Kill the adds; avoid the tail swipe.']},
  {n:'Gate Commander Draxus', m:['Waves of adds: kill the healers, interrupters and tanks in the order the waves arrive.','Tanks pick up the big ones.']},
  {n:'Grob\'thok, Who Feeds the Forge', m:['Kite the boss through the forge; stay out of fire.','Tank swap; kill the flame adds.']},
  {n:'Corruptor Zero', m:['Gravity rings and lasers; move to the correct platforms.','Destroy the corruptor\'s parts in order.']},
  {n:'Dread Master Brontes', m:['Hands, orbs and fingers. Kill the hands, pop the orbs at the right time.','Final phase on the platform: avoid the lasers and burn.']}]},

{id:'dread-palace', name:'The Dread Palace', setting:'Oricon', size:'8 or 16 players', rel:'2.5', diffs:['Story','Veteran','Master'],
 intro:'Face each Dread Master and then the council together.', diffNotes:OPS_STD,
 bosses:[
  {n:'Dread Master Bestia', m:['Kill the monster adds quickly.','Tank swap; avoid the spit.']},
  {n:'Dread Master Tyrans', m:['Move to the correct platforms; avoid fire and lightning.','Tank swap on debuff.']},
  {n:'Dread Master Calphayus', m:['Time-shift mechanic: split teams handle past, present and future.','Interrupt and kill clones.']},
  {n:'Dread Master Raptus', m:['Kill the adds; avoid the lightning.','Spread for the jump.']},
  {n:'Dread Council', m:['All the Dread Masters at once; kill order is key.','Mechanics from each previous fight return.']}]},

{id:'ravagers', name:'The Ravagers', setting:'Ravager ship, Ziost space', size:'8 or 16 players', rel:'3.0', diffs:['Story','Veteran','Master'],
 intro:'A pirate dreadnought boarding operation.', diffNotes:OPS_STD,
 bosses:[
  {n:'Sparky', m:['A droid; tank swap.','Kill the adds; avoid the electric fields.']},
  {n:'Bulo', m:['Avoid the fire and sniper fire.','Burn him with the adds down.']},
  {n:'Torque', m:['Movement and bomb mechanics; adds spawn.','Kill the turrets.']},
  {n:'Master and Blaster', m:['Two bosses tanked apart.','Kill the adds; follow the swap.']},
  {n:'Coratanni', m:['Dread phase and add waves.','Ruugar and adds; final burn.']}]},

{id:'temple-of-sacrifice', name:'Temple of Sacrifice', setting:'Rakata Prime', size:'8 or 16 players', rel:'3.0', diffs:['Story','Veteran','Master'],
 intro:'Revan\'s last stand in a Rakatan temple.', diffNotes:OPS_STD,
 bosses:[
  {n:'Malaphar the Savage', m:['Tank swap on bleed; kill the adds.','Avoid the charge.']},
  {n:'Sword Squadron', m:['A starfighter battle against squadrons; use the guns.','Avoid incoming fire.']},
  {n:'The Underlurker', m:['Dodge the stalactites; kill the eggs.','Tank swap.']},
  {n:'Revanite Commanders', m:['Three commanders; avoid the turret beams and burn them evenly.','Interrupt casts.']},
  {n:'Revan', m:['Phase 1: kill the adds; Revan grabs players.','Phase 2: Force pull and lightning; avoid the AoEs.','Final phase: burn.']}]},

{id:'gods-from-the-machine', name:'Gods from the Machine', setting:'Iokath', size:'8 or 16 players', rel:'5.2–5.8', diffs:['Story','Veteran','Master'],
 intro:'Five machine gods on the droid world of Iokath. Among the best-designed fights in the game.', diffNotes:OPS_STD,
 bosses:[
  {n:'Tyth', m:['Tank swap on the Ravage debuff.','Spread for Overwhelming Fury; avoid the hammer slam.','Kill the Fury adds.']},
  {n:'Aivela and Esne', m:['Two sisters: balance their health.','Avoid the bound and drill mechanics.']},
  {n:'Nahut', m:['Four rotating sectors and adds; tank swap.','Avoid the circles.']},
  {n:'Scyva', m:['Dodge orbs and lasers; four corner hazards.','Kill adds; burn.']},
  {n:'Izax', m:['Four phases including space; dodge lasers.','Spread for the pulse mechanics.']}]},

{id:'nature-of-progress', name:'The Nature of Progress', setting:'Dxun', size:'8 or 16 players', rel:'6.0', diffs:['Story','Veteran','Master'],
 intro:'Hunt the Mandalorian experiments and beasts of Dxun\'s jungle.', diffNotes:OPS_STD,
 bosses:[
  {n:'Red', m:['A beast; kill the adds and avoid the charge.','Tank swap on the bleed.']},
  {n:'Breach CI-004', m:['Move between the bugs and breach doors.','Kill droids.']},
  {n:'Trandoshan Squad', m:['Kill order matters; adds move.','Stay out of traps.']},
  {n:'The Huntmaster', m:['Beasts; tank swap; avoid the grenade.','Kill the handlers.']},
  {n:'Apex Vanguard', m:['Big droid; dodge lasers and stomps.','Kill adds; burn.']}]},

{id:'r-4-anomaly', name:'R-4 Anomaly', setting:'R-4 research station', size:'8 players', rel:'7.x', diffs:['Story','Veteran'],
 intro:'A research-station Operation from the Legacy of the Sith era.', note:'Its promised Master Mode had not arrived at the time of 8.0. Boss details here are brief; verify in game.', diffNotes:[['sm','Group Finder friendly.'],['vm','Full mechanics.']],
 bosses:[
  {n:'IP-CPT', m:['A droid opener. Tank faces it away and the group spreads for its area attacks.']},
  {n:'Watchdog', m:['A security encounter with adds; kill them before they overwhelm healers.']},
  {n:'Lord Kanoth', m:['The final boss. Interrupt his Force casts and move out of red areas.']}]},

{id:'toborros-courtyard', name:'Toborro\'s Courtyard (lair)', setting:'Makeb', size:'8 or 16 players', rel:'2.0', diffs:['Story','Veteran','Master'],
 intro:'A single-boss lair against the Golden Fury, a Hutt in a giant droid. Short and a popular Group Finder pick for Tech Fragments.', diffNotes:OPS_STD,
 bosses:[{n:'Golden Fury', m:['Destroy the four pylons that make the boss invulnerable.','Kill the adds; tank swap.','Final burn once pylons are down.']}]},

{id:'colossal-monolith', name:'Colossal Monolith (lair)', setting:'Ziost', size:'8 or 16 players', rel:'3.x', diffs:['Story','Veteran','Master'],
 intro:'A single-boss lair against a giant rock monolith.', diffNotes:OPS_STD,
 bosses:[{n:'Colossal Monolith', m:['Tank swap; avoid the falling rock.','Kill the shards and adds before they reach the group.','Burn in the final phase.']}]},

{id:'xr-53', name:'Propagator Core XR-53 (lair)', setting:'Relentless Replication', size:'8 players', rel:'7.x', diffs:['Story','Veteran','Master'],
 intro:'A single-boss lair against a self-replicating droid core.', note:'8.0 fixed Relentless Replication\'s Hunger Bite so it damages players and removes stacks as intended.', diffNotes:OPS_STD,
 bosses:[{n:'Propagator Core XR-53', m:['Kill the replicating droids before they stack buffs.','Avoid the hunger and replication mechanics.','Burn the core.']}]}
];
