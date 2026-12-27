/* Flashpoints. Boss mechanics summarised from Vulkk's per-flashpoint guides (2017-2024; encounters unchanged in 8.0 apart from level scaling). */
(() => {
const STD = mm => [['sm','Story/Solo: scaled for a companion or a relaxed group; most mechanics can be out-healed.'],['vm','Veteran: the standard 4-player version. Mechanics matter but are forgiving; 370 gear is plenty.'],['mm','Master: ' + (mm || 'the same mechanics hit much harder; respect every telegraph and use defensive cooldowns.')]];
const VMO = mm => [['vm','Veteran: the standard 4-player version.'],['mm','Master: ' + (mm || 'everything hits harder.')]];
const F = (id, name, setting, faction, rel, diffs, intro, bosses, mm, tips, extra) => ({id, name, setting, faction, rel, diffs, intro,
  diffNotes: diffs.length === 1 ? [['vm','Veteran only: a 4-player run with no Story or Master version.']] : diffs.includes('Story') || diffs.includes('Solo') ? STD(mm) : VMO(mm),
  bosses: bosses.map(([n, m, d, diag]) => ({n, m, d: d ? {mm: d} : null, diag})), tips, ...extra});
const FP = window.FLASHPOINTS = [];

FP.push(F('black-talon','The Black Talon','Imperial transport Black Talon, en route to Dromund Kaas','Empire only','Launch',['Solo','Veteran','Master'],
 'The Empire\'s tutorial flashpoint. Your choice about Captain Orzik changes which second boss you face.',
 [['GXR-5 Sabotage Droid (dark route)',['Interrupt Full Auto.','Kite the probe droids it releases.']],
  ['Republic Boarding Party (light route)',['Four enemies: kill the medic Doc Simon first, then Keemos, then Hattak, and the tank Sgt Boran last.']],
  ['Commander Ghulil',['Kill his two medics first.','Kite him around the plasma probes; the tank keeps aggro.'],'He stops pushing his target, so the burn lasts about 15 seconds.'],
  ['GXR-7 (optional)',['Tank it in a corner and re-taunt after Power Punch.']],
  ['Yadira Pan',['Interrupt Cyclone Nova.'],'Immune to interrupts: get out of range of the Nova instead.']],
 'droids hit harder and Yadira Pan cannot be interrupted.'));

FP.push(F('esseles','The Esseles','Republic transport Esseles, en route to Coruscant','Republic only','Launch',['Solo','Veteran','Master'],
 'The Republic\'s tutorial flashpoint aboard a transport under Imperial attack.',
 [['Lt. Isric (mini)',['A short warm-up fight.']],
  ['Ironfist',['Missile Salvo is a 12-second channel that hits everyone: stack for area heals while the tank mitigates.','Avoid the flamethrower add.'],'Missile Salvo is deadly: plan defensive cooldowns.'],
  ['ISS-7 Guardian Battledroid',['Its knockback can throw you down a shaft: the tank keeps its back to a power transformer, not the blue console.','Re-taunt after the stun.']],
  ['ISS-994 Power Droid (optional)',['While Overcharged it ignores taunts, so kite it.']],
  ['Vokk',['Dodge the small purple Lightning Storm rings.'],'One Lightning Storm hit can take about 30% of your health.']],
 'no new mechanics, but Missile Salvo and Lightning Storm hurt a lot.'));

FP.push(F('hammer-station','Hammer Station','An asteroid battle station held by the Advozse','Both','Launch',['Veteran','Master'],
 'A classic starter Veteran flashpoint, started from the mission terminal.',
 [['DN-314 Tunneler',['Its laser is a tech attack: tanks use tech-negating defensives.','Taunt the probe droids together; leave the red rings.']],
  ['Asteroid Beast (optional)',['Keep ranged players far away from its rampage stun.']],
  ['Riflor\'s Champions',['Kill 2R-CH "Torch" first, then Sawbones Gjonfs, then Vorgan.'],'Vorgan gets four shield stacks.'],
  ['Battlelord Kreshan',['Tank stands with the terminal behind them and Kreshan facing away.','Leave grenade rings; AoE taunt the Columnbreakers.','His push after summoning can knock people off the ledge.'],'An extra bonus phase appears.', {shape:'rect', items:[{t:'zone',x:6,y:8,w:20,h:84,c:'#3a4658',l:'ledge'},{t:'boss',x:58,y:48,l:'KRESHAN'},{t:'tank',x:76,y:48,l:'tank, terminal behind'},{t:'haz',x:40,y:26,r:6,l:'grenade'},{t:'add',x:60,y:22,l:'Columnbreaker'},{t:'add',x:60,y:76},{t:'dps',x:42,y:62,n:2},{t:'heal',x:38,y:82}]}]],
 'everything hits harder, Vorgan has four shield stacks, and there is a Master-only bonus phase.'));

FP.push(F('athiss','Athiss','Vodal Kressh\'s sanctuary on Athiss','Both','Launch',['Veteran','Master'],
 'A short Sith tomb run with a memorable fire-kiting final boss.',
 [['Professor Ley\'arsha',['Taunt the adds and avoid purple rings that stack poison.','Afterwards, disable the ray shield at the computer.']],
  ['Beast of Vodal Kressh',['Face it toward the door so its fling throws people somewhere safe.']],
  ['Ancient Abomination (Master only)',['Keep DPS out of its clap cone.']],
  ['Prophet of Vodal',['Living Fire cannot be damaged: kite it around the room.','The Soul Rend target runs away from the group.'],'Living Fire hits far harder, and purple rings spawn under the tank, so lure the Prophet to the room\'s edge.']],
 'Living Fire is much deadlier and the Prophet drops rings under the tank.'));

FP.push(F('mandalorian-raiders','Mandalorian Raiders','The hijacked Republic warship Allusis','Both','Launch',['Veteran','Master'],
 'Retake a warship from Mandalorian raiders.',
 [['Braxx the Bloodhound',['Keep his two hounds out of his Inspire Loyalty circle.','Save your taunt for Braxx after his stun.']],
  ['Boarding Party',['Pull them into the left corner and kill the leaper and the pusher (Rotham or Ezeraline) first.'],'Each death empowers the others: bring all of them to 10-20% before killing.'],
  ['Gil (Master only)',['Put your back to a wall against the knock-up.']],
  ['Mavrix Varad',['Kill the turrets (2 to 6 at a time) while the tank AoE taunts.','Keep his flame burst away from the group.'],'Turrets and flame burst hit much harder: never skip the turrets.']],
 'the Boarding Party must die together and turrets are lethal if ignored.'));

FP.push(F('cademimu','Cademimu','The planet Cademimu','Both','Launch',['Veteran','Master'],
 'An Imperial-occupied world with a droid duo and a rocket-flame finale.',
 [['Officer Xander and EN-4C',['On Veteran, killing Xander makes EN-4C self-destruct.','Avoid sticky-grenade rings; lure EN-4C into a red ring to cage it (Carbonize stuns).'],'EN-4C gains a shield and a 200% damage buff instead of self-destructing.'],
  ['Captain Grimyk',['Tank keeps him facing away and kills the Ugnaught summons.','Everyone except the tank clears out when he blows up.'],'The Ugnaughts are much tankier.'],
  ['Garold the Dark One (Master only)',['His Force Storm pulls you in: leave fast.']],
  ['General Ortol',['Avoid the rocket flame jets; keep the tank away from his push.'],'Rocket flames are near-instant death.']],
 'EN-4C enrages instead of exploding and the rocket flames can one-shot you.'));

FP.push(F('red-reaper','Red Reaper','A Sith facility ending at Darth Ikoral\'s throne','Both','Launch',['Veteran','Master'],
 'A Sith lab run where the trash pulls can be more dangerous than the bosses.',
 [['Lord Kherus',['Interrupt Soul Drain on the hostages.','Chase him when he leaps after an interrupt.']],
  ['SV-3 Eradicator',['Avoid the red and blue beams and manage the pillar stacks.']],
  ['Darth Ikoral',['Phase 2: stand behind Ikoral\'s Chosen to redirect Force Lightning, and interrupt Ancient Terror.','During Force Scream, walk through the red Ancient Knowledge clouds.'],'Pureblood Sith Zealots join in phase 2 (interrupt Chains of Corruption), and Force Scream hits much harder.']],
 'extra Zealots join the final fight and the trash is genuinely dangerous.'));

FP.push(F('directive-7','Directive 7','The moon of Zadd','Both','Launch',['Veteran','Master'],
 'A droid factory with many mini-bosses and a big final machine.',
 [['Detector (mini)',['Kill the turrets first.']],
  ['Theta, Beta and Zeta (mini)',['An orange Reflection shield punishes weapon hits, so use Force or tech attacks.','A blue Absorption shield makes a droid immune: focus the unshielded one.']],
  ['Interrogator',['Kill the cyborg copies first, then return to the boss.'],'Its shield is much stronger.'],
  ['Bulwark',['Destroy the shield-generator panels; kill repair droids before they restore them.']],
  ['Assembler (mini)',['Tank the turrets and focus the Assembler, which repairs them.']],
  ['Replicator (optional)',['AoE the clones.']],
  ['Mentor',['Destroy the Processor Cores, dodge rockets and taunt the Articulated Claw.','Then damage the exposed chassis.']]],
 'no new mechanics, but everything hits harder.'));

FP.push(F('battle-of-ilum','The Battle of Ilum','Ilum\'s Adegan crystal mines and Fort Barrow','Both','Launch',['Veteran','Master'],
 'Fight through Ilum\'s crystal mines to Darth Severin.',
 [['Gark the Indomitable (mini)',['AoE the Gamorrean adds, then Gark.']],
  ['Drinda-Zel and Velasu Graege',['Kill Drinda-Zel first (stuns); interrupt Velasu\'s lightning.','Handle the turrets at 50%.']],
  ['Krel Thak',['Kill the two sharpshooters first.','Use ranged attacks while his shield probe is up.']],
  ['Guid Patriarch (optional)',['Back to a wall against the knock-up, then taunt.']],
  ['Commander Folex (mini)',['Kill the Forsaken Marauder first (it chokes).']],
  ['Darth Severin',['Taunt him as soon as he reappears from cloak.','Interrupt Force Explosion, which stuns the group.'],'He cloaks more often.']],
 'Severin cloaks more often and everything hits harder.'));

FP.push(F('false-emperor','The False Emperor','Darth Malgus\'s command station','Both','Launch',['Veteran','Master'],
 'The finale of the Ilum arc, with HK-47 and Darth Malgus.',
 [['Tregg the Destroyer (mini)',['Kill the adds and stay under the canopies.']],
  ['Jindo Krey',['Use the middle turret to push his ship back.','Interrupt Flame Sweep and watch Target Lock stacks.'],'Target Lock becomes lethal faster.'],
  ['HK-47',['At 50% he cloaks and stabs a random player: healer heals, tank guards.'],'His rockets hit very hard and his turrets appear at half health.'],
  ['Condrus Berani (mini)',['Kill the guards first; avoid the yellow knock-up rectangle.']],
  ['Sith Entity (optional)',['Kill the ghost copies first and interrupt heals.']],
  ['Darth Malgus',['Pull him behind the throne and interrupt Unlimited Power.']]],
 'HK-47 and Jindo Krey become serious damage checks.'));

FP.push(F('boarding-party','Boarding Party','The captured Republic ship Dorin\'s Sky','Empire only','Launch',['Veteran','Master'],
 'Board a Republic ship and defeat Storm Squadron.',
 [['HXI-54 Juggernaut',['Avoid the generator drain and arcs; re-taunt after aggro resets.']],
  ['Major Alvena (mini)',['Point Full Auto away from the group; kill one battle droid before the adds open.']],
  ['Sakan Do\'nair',['Interrupt Healing Trance on the Jedi healers; use defensives for Disturbance.']],
  ['Chief Engineer Kels (optional)',['Kill the droids first, or use defensives for their self-destruct about 26s after Kels dies.'],'Three generators explode at once.'],
  ['Storm Squadron Veterans',['Interrupt Alon\'s heal, then break Massey\'s shield; kill Jorland last.'],'The squad has more health.']],
 'more generator explosions and a tankier final squad.'));

FP.push(F('the-foundry','The Foundry','A Rakatan droid factory inside an asteroid','Empire only','Launch',['Veteran','Master'],
 'Destroy Revan\'s droid factory, with HK-47 and Revan himself.',
 [['The Foundry Guardian',['Back off from Molten Burst\'s 4m cone during its charge.']],
  ['Master Sorolis (mini)',['Never fight with your back to the ledge.']],
  ['HK-47',['Destroy the Generator Objects during Engage Core or he empowers.','Avoid being crushed.'],'Only two Generator Objects are needed, but everything hits harder.'],
  ['Burrower Matriarch (optional)',['Avoid the acid spit.']],
  ['Revan',['Interrupt Power of the Force above 50%.','Step out of Force Storm and asteroid rings.']]],
 'Molten Burst and acid hit much harder.'));

FP.push(F('kaon-under-siege','Kaon Under Siege','Kaon, Tion Cluster, during a rakghoul outbreak','Both','Launch',['Veteran','Master'],
 'Survive a rakghoul plague on Kaon.',
 [['Infected Swarm',['One DPS mans the turret; the tank holds aggro.']],
  ['Rakghoul Behemoth',['Lure it to the Explosive Fuel Canisters to strip Absorb Damage.','Kite it during frenzy.']],
  ['KR-82 Expulser (optional)',['Kill the probe droids during the Energy Surge shield.']],
  ['Rakghoul Super Soldiers',['Kill Commander Lk\'graagth, then Chak\'aghakh, then G\'klarg, who grows at a third health.']]],
 'tougher enemies only.'));

FP.push(F('lost-island','Lost Island','A research lab island off Ord Mantell','Both','Launch',['Veteran','Master'],
 'A mad-science lab with a bonus boss behind six recordings.',
 [['Putrid Shaclaw (mini)',['Kill the three Vile Shaclaw first; avoid yellow circles.']],
  ['LR-5 Sentinel Droid',['Interrupt Incinerate first, keep it in a corner and move lightning spheres away.']],
  ['Transgenic Sample Seven (mini)',['Interrupt Roar; re-taunt after the aggro drop.']],
  ['Projekt Sav-Rak',['Stack under the boss for Sav-Rak Smash.','Players with the green DoT keep 5-6m apart.']],
  ['Transgenic Sample Eleven (bonus)',['Unlocked by six recordings. Keep moving through Icicle Smash.']],
  ['Doctor Lorrick',['Interrupt Flurry of Bolts and Ravage; keep him facing away.','Tank his frontal Satchel Charge from behind.']]],
 'identical mechanics, harder hits.'));

FP.push(F('maelstrom-prison','Maelstrom Prison','The Telos, in the Maelstrom Nebula','Republic only','Launch',['Veteran','Master'],
 'Chase Grand Moff Kilran through a prison ship.',
 [['X-37 Oppressor Droid',['Run away from Punishment when grappled.'],'Punishment hits much harder.'],
  ['Colonel Daksh',['Kill his two combat droids first.','Kite him around the power transformers to block his Eye Lasers.'],'Each Eye Laser can take about 25% of a tank\'s health.'],
  ['Ancient Maelstrom Flayer (bonus)',['Tank and spank, away from the ledge.']],
  ['Grand Moff Kilran',['Melee him to break his Defense Screen; kill the adds.']]],
 'Punishment and Eye Lasers become very dangerous.'));

FP.push(F('taral-v','Taral V','An Imperial jungle base on Taral V','Republic only','Launch',['Veteran','Master'],
 'Rescue a Jedi from an Imperial base.',
 [['Captain Shivanek and Ripper',['Tank both: whichever survives enrages.','Ripper\'s Roar incapacitates within 4m.']],
  ['Lord Hasper (bonus)',['After 10 terminal slices. Get out of Force Storm.']],
  ['PD-44',['Walk around him and step out of orbital-strike circles.']],
  ['General Edikar',['Kill the turrets (four), then him; he summons droids while reloading.']]],
 'no mechanical differences.'));

FP.push(F('czerka-corporate-labs','Czerka Corporate Labs','The CZ-198 Czerka facility','Both','2.3',['Veteran','Master'],
 'Czerka\'s research labs, with a colour-matching boss pair and a tank-swap finale.',
 [['CZ-8X Eradicator Droid',['Leave the electrified water during Charged Plating; kill the CZ-2X snipers.']],
  ['Chief Zokar',['Dodge cryo-grenade and rocket circles; face him toward a wall.','Use tech/Force-resist defensives against his tech attacks.'],'A single rocket can take half a DPS\'s health.'],
  ['Projects EK-8 and TG-5',['Pair a red EK-8 with a blue TG-5.'],'Damage TG-5 a little first.'],
  ['Rasmus Blys',['Tank and spank; the matching tank swaps when a project breaks free (four times).'],'Rasmus is tankier.']],
 'rockets are deadly and Rasmus has more health.'));

FP.push(F('czerka-core-meltdown','Czerka Core Meltdown','The CZ-198 Czerka facility','Both','2.3',['Veteran','Master'],
 'The second half of the CZ-198 story: three enhanced creatures and a security AI.',
 [['Enhanced Vrblther',['Use the Poisonous Spores while it is Climatized; kill the Bogwings.']],
  ['Enhanced Duneclaw',['Tank stays within arm\'s reach; lure it to the glowing Sandstorm Activator.','DPS stay behind it.']],
  ['The Vigilant',['Destroy Data Integration Points (removes 2 stacks on Veteran, 1 on Master).','Kill Berserkers; run from the blue ring to the edge; back off the sweep.'],'Each Integration Point only removes one stack.']],
 'the Vigilant\'s stacks are harder to clear.'));

FP.push(F('assault-on-tython','Assault on Tython','Tython','Faction-specific versions','3.0 (Forged Alliances)',['Solo','Veteran','Master'],
 'The Empire attacks the Jedi homeworld. Each faction fights different bosses with the same structure.',
 [['Major Travik (Republic) / Major Imos (Empire)',['Kill the summoned adds and step out of Orbital Strikes.'],'Summons four adds and needs four shields down.'],
  ['Lt. Kreshin (Republic) / Master Liam Dentiri (Empire)',['Hit her while visible; sidestep the droid telegraphs.']],
  ['Lord Goh (Republic) / Master Oric Traless (Empire)',['Kill the datacron he leaps to within 15 seconds; run from falling debris.'],'His lightning or wave stuns.'],
  ['Opposing commander (Master bonus)',['Resets aggro often; be ready to taunt.']]],
 'more adds, more shields and stunning attacks.'));

FP.push(F('korriban-incursion','Korriban Incursion','Korriban','Faction-specific versions','3.0 (Forged Alliances)',['Solo','Veteran','Master'],
 'The Republic strikes the Sith Academy. Same structure, different bosses per faction.',
 [['Lord Renning (Republic) / Master Riilna (Empire)',['Kill the tuk\'ata released from cages and watch the broken cells.']],
  ['I5-T1 (Republic) / R-9XR (Empire)',['Tank the Acquiring Target; step out of missile circles.'],'A DPS-check enrage.'],
  ['Darth Soverus (Republic) / Commander Jensyn (Empire)',['Step out of interrogation-droid AoEs; watch for the group lift.']],
  ['Opposing commander (Master bonus)',['A channel-taunt tank fight.']]],
 'Force Push near cells, a Mind Crush DoT, slug adds and an enrage on the second boss.'));

FP.push(F('depths-of-manaan','Depths of Manaan','Manaan','Both','3.0 (Forged Alliances)',['Solo','Veteran','Master'],
 'An underwater Selkath facility.',
 [['Sairisi',['Bait him into the riot droids\' grapple; kill shielded droids to remove his shield.'],'Droids regenerate.'],
  ['Ortuno',['Stay out of water pools (lightning stuns); kill Sha\'sa adds after Confluence.']],
  ['Foreman (Master bonus)',['Never attack Demolition Probes; cleanse the Endothermic Grenade slow.']],
  ['Stivastin',['Tank him away from Spin Kick; lure him under flames to strip his shield.'],'His bleed stacks: use the kolto stations.']],
 'regenerating droids, stacking bleeds and stunning electrostaff adds.'));

FP.push(F('legacy-of-the-rakata','Legacy of the Rakata','Rakata Prime','Both','3.0 (Forged Alliances)',['Solo','Veteran','Master'],
 'The finale of the Forged Alliances arc.',
 [['War Chief Rehkta and Savage War Beast',['Kill Rehkta first (fire AoEs); tank the rancor near walls.'],'Hunting Trap immobilizes.'],
  ['Infinite Army Prototype (Master bonus)',['Use defensives during Unstable Barrier or Field Scavenger adds spawn.']],
  ['Commander Rand',['Kill the adds during the hover phase; avoid red circles and rectangles.']],
  ['Darok and Arkous',['Kill Darok first (cannot be taunted); tank Arkous; watch Empowered Force Choke.'],'Darok\'s Impale circles damage linked targets.']],
 'traps immobilize and Impale links targets.'));

FP.push(F('blood-hunt','Blood Hunt','Rishi','Both','3.0 (Shadow of Revan)',['Solo','Veteran','Master'],
 'Hunt and be hunted by Shae Vizla\'s Mandalorians.',
 [['Kyramla Gemas\'rugam',['Kill the Hunter adds fast; avoid boulders and blue AoEs.','Watch the knockback near edges.'],'Hunters throw electro-nets.'],
  ['Torch\'s Challenge',['Three of six random beasts; tank and spank around the fling and stun.']],
  ['Jos and Valk Beroya',['Fight Jos first, away from edges (Execute stacks); Valk swaps in at 50%.'],'Stronger pushback; they swap at 70%. Kill Jos first.'],
  ['Shae Vizla',['Tank faces her flamethrower away; leave lava and orange AoEs.','Run to the edge when the Grapple Droid targets you.']]],
 'stronger pushback, earlier swaps and netting Hunters.'));

FP.push(F('battle-of-rishi','Battle of Rishi','Rishi','Both','3.0 (Shadow of Revan)',['Solo','Veteran','Master'],
 'Defend Rishi from the Revanites.',
 [['Rarrook and Marko Ka',['Kill the S4-E healing droids immediately; consider killing the Wookiee first.','Avoid the shockwave and mines.']],
  ['Obai and Vodd',['Kill both together (enrage); run through lightning balls, but 5 Electrified stacks is fatal.']],
  ['Shield Squadron Unit 1',['During Electrical Megastorm you are grappled to the center: use the consoles.','Stack for Orbital Multistrike.']],
  ['Commander Mokan (bonus)',['Not well documented; treat it as a tank-and-spank with care.']]],
 'the Electrified stacks and the twins\' enrage become strict.'));

FP.push(F('crisis-on-umbara','Crisis on Umbara','Umbara (entered from Odessen)','Alliance','5.4',['Solo','Veteran','Master'],
 'An Alliance mission on a stalled train on Umbara.',
 [['Elli-Vaa and Canni',['Kill Canni first (stops the turrets).','Sweeping Slash targets one player, who moves away; taunt after Canni\'s grapple.'],'Turrets must die fast.'],
  ['Alpha Slybex (bonus)',['Keep it facing away; cleanse the Poisonous Breath DoT; taunt after its aggro reset.']],
  ['Vixian Mauler',['Face Fierce Swipe away; taunt after Ground Pound.'],'Its cone silences.'],
  ['Umbaran Spider Tank',['Keep it facing away; Turbo Cannon after 50% cannot be interrupted.','Kill the adds and clear the canisters.']]],
 'turrets and the Mauler\'s silencing cone are the main threats.'));

FP.push(F('traitor-among-the-chiss','A Traitor Among the Chiss','Copero, Chiss space (entered from Odessen)','Alliance','5.6',['Solo','Veteran','Master'],
 'Hunt a traitor through the Chiss Ascendancy.',
 [['Guardian Droid',['Step off the Incinerate cone; kill the tank droids.','Keep moving through Mortar Volley.']],
  ['Syndic Zenta',['Kill the Silver Enforcers at the start; snipers sit on the second floor.','Run from Electro-Magnetic Charge circles.']],
  ['Strike Team (bonus)',['Interrupt the Support Droid.']],
  ['Valss',['Stay in melee range; break crowd control on Master Stroke.','Phase 2 adds whirlwinds; keep moving.']]],
 'harder hits throughout; the final boss details are less documented.'));

FP.push(F('nathema-conspiracy','The Nathema Conspiracy','Nathema and Zildrog\'s ship (entered from Odessen)','Alliance','5.9',['Solo','Veteran','Master'],
 'The climax of the Jedi Under Siege era, against Vinn Atrius and Zildrog.',
 [['Voreclaw',['Stun it at the pylon circles and clear adds; avoid the burrow circle.','Rock Throw cannot be interrupted.']],
  ['Hands of Zildrog (optional)',['Debris Storm is marked on a player; kill either twin first.']],
  ['Ancient Guardian Droid',['Damage it while it stands on the blue aura near Hunter Probes; do not kill the probes.','Stay off open ground for Decimation Protocol.']],
  ['Gemini 16',['Tank faces Integration Beam away; destroy pillars to drop the clones\' shields.']],
  ['Vinn Atrius and Zildrog',['Kill the Lifeforce Syphon pylon fast; keep beam partners close.','A 60-second DPS race against Zildrog.']]],
 'the Zildrog DPS race is the real test.'));

FP.push(F('objective-meridian','Objective Meridian','The Meridian Complex, Corellia','Faction-specific bosses','6.0 (Onslaught)',['Solo','Veteran','Master'],
 'The Onslaught flashpoint, with separate first bosses per faction.',
 [['Vulture Squad 02 and 14 (Republic) / R10-X6 (Empire)',['Republic: kite Unit 14 first; spread for Unit 02\'s missiles.','Empire: kill troopers, leave the blue AoE and destroy area-denial generators fast.'],'The first boss is very hard on Master.'],
  ['Second boss (faction-specific)',['Less documented; follow standard spread-and-interrupt play.']],
  ['Final boss (Republic: Aster and Malgus line / Empire: Tau Idair line)',['Less documented; save cooldowns for the final burn.']]],
 'the opening boss is a big step up.'));

FP.push(F('spirit-of-vengeance','Spirit of Vengeance','Fortune\'s Folly and Seeker\'s Vigil','Both','6.2 (Dec 9, 2020)',['Solo','Veteran','Master'],
 'A Mandalorian civil-war flashpoint aboard two ships.',
 [['Gorga Brak',['Interrupt Full Auto (it roots: break the root or use a defensive).','Point Fire Bomb away.']],
  ['Goldie (optional)',['Needs Goldie\'s Locks (two keys). Step off the telegraphed swipe.'],'Slam stacks.'],
  ['Bask Sunn',['Kill adds first; Rocket Punch follows the knockback, so use a defensive; back to a wall.']],
  ['Troya Ajak',['Stack for Pick Off shared damage; defensive for Songbirds Volley.','Stay out of combat before the panel.']],
  ['Heta Kol',['Interrupt Lockdown (15s); tank faces Flamethrower away; kite circles.']]],
 'stacking slams and big rocket hits.'));

FP.push(F('secrets-of-the-enclave','Secrets of the Enclave','A hidden Jedi enclave on Dantooine','Both','6.3',['Solo','Veteran','Master'],
 'Explore a lost Jedi enclave.',
 [['Graul',['Kill Swarmer adds immediately (fear debuff); sidestep the conal knockback.','Leave Quaking Blows circles.'],'The cone stuns and adds stack.'],
  ['Trooper trio (faction variants)',['Cleanse grenade and bomb debuffs; kill Osonu first if your group is melee-heavy.','Leave the napalm.']],
  ['Monstrous Terentatek (bonus)',['Its droids can block interrupts on Master.']],
  ['Leeha Narezz / Barden Golah',['Kill Excavating Droids immediately; leave Remote Blasting circles.']]],
 'Graul\'s cone stuns and adds pile up.'));

FP.push(F('ruins-of-nul','Ruins of Nul','Elom','Both','7.0',['Solo','Veteran','Master'],
 'Chase Darth Malgus through Darth Nul\'s ruins: the lead-in to 8.0\'s Children of Nul.',
 [['Apex Ranphyx',['Back it away from Wild Rake; defensive for Harrowing Bellow below 50%.','Spread for Feral Pounce.']],
  ['Regnant',['Bring the Volatile Monitor to the unshielded Data Core before killing it; avoid red lines.']],
  ['Rock Paper Scissors trio (bonus)',['Kill none until all are low.']],
  ['Darth Malgus (Untethered)',['Leave the Super Speed path; Cataclysm comes at 12 stacks.'],'The Force Barrier wall is near-lethal.', {shape:'circle', items:[{t:'boss',x:50,y:48,l:'MALGUS'},{t:'tank',x:50,y:30},{t:'zone',x:10,y:44,w:80,h:10,l:'Super Speed path: step out',c:'#ff6b6b'},{t:'dps',x:36,y:70,n:2},{t:'heal',x:68,y:74}]}]],
 'Malgus\'s barrier wall becomes near-lethal.'));

FP.push(F('shrine-of-silence','Shrine of Silence','A shrine on Voss','Both','7.3',['Solo','Veteran','Master'],
 'An optional Voss story flashpoint with spirit mechanics.',
 [['Corrupted Vorantikus',['Leave the cone; for Trample rings stand outside red and inside white.','Stack in the blue Hibernate circle.']],
  ['Rada-Ki and Tem-Su',['When one dies the other gets both kits; kill Tem-Su first if your group struggles with ground effects.','Clear the spirit adds.']],
  ['Kirba (bonus)',['Needs the shrine puzzle route. Tank or use a defensive on the orange circle; don\'t press the blue panel.']],
  ['The Curse',['Avoid Forceful Slam\'s cone; a Spirit World phase starts below 50%.']]],
 'everything hits harder; the Curse\'s Spirit World phase needs clean movement.'));

FP.push(F('colicoid-war-games','Colicoid War Games','Colla IV, Colicoid war-game arenas','Both','2.x',['Veteran'],
 'A gauntlet of turret waves, droids, a hazard course and arena fights, with one true boss at the end.',
 [['Annihilator 6K-A2',['Leave the red ring under you (rockets).','Earlier phases: turret waves, shielded battle droids, a gated hazard course and an arena with a Nexu and an Acklay.']]],
 null, ['Crew skills help: 325 Scavenging opens a battle droid shortcut and 325 Slicing an Akk dog.']));

FP.push(F('kuat-drive-yards','Kuat Drive Yards','Kuat','Both','2.x',['Veteran'],
 'A randomized flashpoint: two random scenarios, then one of three bosses.',
 [['Lt. Krupp (Republic) / Maj. Benes (Empire)',['Degauss grenades; kill adds; leave Mortar Volley.']],
  ['Lord Modo / Master Khoris',['Tank faces the arcing AoE away; leave red and blue lift and choke circles.','Debris stuns after his 25% Force Barrier.']],
  ['Station Guardian One',['Face Hail of Bolts away; kill Support Droids; leave the Full Charge Volley rectangle.']]],
 null, ['You get one of the three bosses per run, chosen randomly.']));
})();
