/* Classic Venture objectives, Stages 1-5, by stage and planet.
   Source: TodayinTOR per-class Venture guides (Sept-Dec 2026) + official 8.0b notes. */
(function(){
const S='Story', E='Exploration', C='Combat', G='General';
const DE = {tython:'#de-tython', coruscant:'#de-coruscant'};
const start = {
 tython: {name:'Tython', items:[[E,'Complete 10 Dynamic Encounters on Tython (see the Tython list below).'],[E,'Discover Bloodskin\'s Bone Pit (Flesh Raider Territory).'],[E,'Visit the Monument in the Ruins of Kaleth.'],[C,'Defeat 25 Flesh Raiders in the Gnarls.'],[C,'Defeat 25 ancient Tythonian droids.']]},
 ordmantell: {name:'Ord Mantell', items:[[E,'Complete 10 Dynamic Encounters on Ord Mantell.'],[E,'Visit the Separatist Stronghold on Mount Avilatan (on the story path).'],[E,'Visit the Separatist Base at Mannett Point (on the story path).'],[C,'Defeat 25 Separatist Forces in Drelliad Village.'],[C,'Defeat 10 Scavengers.']]}
};
const repStage1 = (startKey, companion) => ({n:1, planets:[
 {name:start[startKey].name, items:[[S,`Unlock ${companion} as a companion.`],[S,`Complete your class story on ${start[startKey].name}.`], ...start[startKey].items]},
 {name:'Republic Fleet', items:[[E,'Visit the Command Deck Bridge of the Telos.'],[E,'Visit the Republic Museum on the Gav Daragon.']]},
 {name:'The Esseles (flashpoint)', items:[[C,'Complete The Esseles on any difficulty. Story mode between your starter planet and Coruscant is quickest.']]},
 {name:'Coruscant', items:[[S,'Complete your class story on Coruscant.'],[E,'Complete 20 Dynamic Encounters on Coruscant (see the Coruscant list below).'],[E,'Reach SD-0\'s Platform in the Old Galactic Market.'],[E,'Discover Dark Sith Anev Xydes above the Jedi Temple.'],
  [C,'Black Sun Territory: defeat 10 Black Sun Thugs, 10 Minions and 10 Bruisers.'],[C,'Old Galactic Market: defeat 10 Guild Thugs, 10 Gunmen and 10 Triggermen.'],[C,'Justicar Territory: defeat 10 Justicar Militiamen, 10 Guards and 10 Riflemen.'],[C,'Jedi Temple: defeat 10 Imperial Soldiers and 10 Shock Troopers.']]},
 {name:'Anywhere', items:[[G,'Learn any crew skill.'],[G,'Equip item rating 50+ in Head, Chest, Legs and Weapon.'],[G,'Harvest 50 gathering nodes of any type.']]}]});
const shared = [
 {n:2, planets:[
  {name:'Taris', items:[[S,'Complete your class story on Taris.'],[E,'Complete the Taris planetary arc.'],[E,'Discover Ryssa Jadeonar\'s Hideout (Olaris Wilderness).'],[E,'Discover the Rakghoul Overlord\'s Lair (Abandoned Power Plant, Tularan Marsh).'],[C,'Defeat 50 Rakghouls on the Sliding Plate of the Sinking City.']]},
  {name:'Nar Shaddaa', items:[[S,'Complete your class story on Nar Shaddaa.'],[E,'Complete the Nar Shaddaa planetary arc.'],[E,'Visit the High Roller Lounge (Club Vertica).'],[E,'Discover Bruan the Durasteel Fist (Imperial Intelligence Gadget Warehouse).'],[C,'Defeat 50 Imperial Security Forces in the Industrial Sector.']]},
  {name:'Tatooine', items:[[S,'Complete your class story on Tatooine.'],[E,'Complete the Tatooine planetary arc.'],[E,'Complete 25 Dynamic Encounters on Tatooine.'],[E,'Visit the Sarlacc Pit (Dune Sea).'],[E,'Discover Kortawa the Hunt Master (Severin Mesa Windfarms, Jundland).'],[C,'Defeat 50 Geonosians.']]},
  {name:'Alderaan', items:[[S,'Complete your class story on Alderaan.'],[E,'Complete the Alderaan planetary arc.'],[E,'Find the Datacron by the Damaged Lift (Sunny Vale, Juran Mountains).'],[E,'Discover Supreme Commander Nayel (Holo Archives, Castle Panteer).'],[C,'Defeat 50 Manka Cats, Vorn Tigers or Kath Hounds (any mix).']]},
  {name:'Anywhere', items:[[C,'Complete 2 space missions.'],[G,'Sell junk through your companion 5 times.'],[G,'Equip item rating 85+ in Head, Chest, Legs and Weapon.'],[G,'Use 10 companion gifts on your companion.'],[G,'Craft any 10 items.']]}]},
 {n:3, planets:[
  {name:'Balmorra', items:[[S,'Complete your class story on Balmorra.'],[E,'Complete the Balmorra planetary arc.'],[E,'Discover Xoltyr N\'lson (Stillwater Estuary, Markaran Plains).'],[E,'Discover the Imperial Colonel (Balmorran Arms Factory, Sundari Flatlands).'],[C,'Defeat 100 Imperial Forces around Sobrik.']]},
  {name:'Hoth', items:[[S,'Complete your class story on Hoth.'],[E,'Complete the Hoth planetary arc.'],[E,'Complete 25 Dynamic Encounters on Hoth.'],[E,'Discover Zakxon Gewchi\'s Hidden Camp (Tauntaun Ridge, Icefall Plains).'],[E,'Discover the Nerf Datapad (Drossrock Mountains, Glacial Fissure).'],[C,'Defeat 25 Wampas in the Big Sink (Clabburn Tundra).']]},
  {name:'Quesh', items:[[S,'Complete your class story on Quesh. Do not abandon the Quesh planetary story: a later objective needs it.'],[E,'Complete the Quesh planetary arc (it starts on the orbital station).'],[E,'Find the Datacron in the Three Families War Camp.'],[E,'Find the Datacron in the Republic Mining Camp.'],[C,'Defeat 50 Cartel Forces.']]},
  {name:'Flashpoints', items:[[C,'Complete Taral V on any difficulty.'],[C,'Complete Maelstrom Prison on any difficulty. Tip: the Revan arc on the Fleet runs both on Story.']]},
  {name:'Anywhere', items:[[G,'Equip item rating 115+ in Head, Chest, Legs and Weapon.'],[G,'Complete 10 crew skill missions with companions.'],[G,'Earn 50,000 credits.'],[G,'Gain 50 levels across crew skills.']]}]},
 {n:4, planets:[
  {name:'Belsavis', items:[[S,'Complete your class story on Belsavis.'],[E,'Complete the Belsavis planetary arc.'],[E,'Discover the Lavaflow Traverse (The Tomb).'],[E,'Discover the Lost Cavern (High Security Section).'],[C,'Defeat 50 Gamorrean Forces in Tusker Glade (High Security Section).']]},
  {name:'Voss', items:[[S,'Complete your class story on Voss.'],[E,'Complete the Voss planetary arc.'],[E,'Visit the Tower of Prophecy (Seeker\'s Hill).'],[E,'Discover the Gormak Chief Bruiser (Fest Otur Island, Pelath-Ri Marches).'],[C,'Defeat 100 Gormak Forces.']]},
  {name:'Corellia', items:[[S,'Complete your class story on Corellia.'],[E,'Complete the Corellia planetary arc.'],[E,'Find the Datacron inside Port Pevaria (Government District).'],[E,'Discover Skrall (Containment Hills, Axial Park).'],[C,'Defeat 100 Czerka Forces.']]},
  {name:'Directive Seven (flashpoint)', items:[[C,'Complete Directive Seven on any difficulty. Start it on Story from the Fleet.']]},
  {name:'Anywhere', items:[[C,'Complete 2 space missions.'],[G,'Equip item rating 150+ in Head, Chest, Legs and Weapon.'],[G,'Claim the Login Calendar reward once (lowered from 3 in patch 8.0b).'],[G,'Place a decoration in your personal Stronghold.'],[G,'Visit another player\'s Stronghold (use the Stronghold Terminal on the Fleet).']]}]},
 {n:5, planets:[
  {name:'Ilum', items:[[S,'Complete the Ilum planetary arc (the Malgus storyline).'],[E,'Complete 25 Dynamic Encounters on Ilum.'],[E,'Visit the Gree Sphere (Circle of the Western Ice Shelf).'],[E,'Discover the White Adegan Crystal (Western Jedi Ruins, Eastern Ice Shelf).'],[C,'Defeat 50 Imperial Forces in the Southern Sleetlands (Eastern Ice Shelf).'],[C,'Complete The Battle of Ilum on any difficulty.'],[C,'Complete The False Emperor on any difficulty. Both flashpoints run on Story as part of the Ilum storyline.']]},
  {name:'The Black Hole', items:[[S,'Complete the Black Hole [Weekly] mission once.'],[E,'Visit the Communication Tower (Administration District).'],[E,'Discover the HyperMatter Engineering Facility.'],[C,'Defeat 50 Torvix Gang Forces.']]},
  {name:'Section X', items:[[S,'Complete the Section X [Weekly] mission once.'],[E,'Reach the Fatality\'s Cargo Deck. Start the HK-51 companion questline first.'],[E,'Reach the Inner Sanctum of the Aurora Cannon Facility (a Heroic 2+ mission).'],[C,'Defeat 50 Dread Guard Forces.']]},
  {name:'Anywhere', items:[[G,'Equip item rating 170+ in Head, Chest, Legs and Weapon.'],[G,'Earn 200,000 Conquest points.'],[G,'Complete any Personal Conquest once (200,000+ points in one week).'],[G,'Complete one event objective. Fastest: one regular Bounty Contract, any Relics of the Gree mission, or any Rakghoul Resurgence mission. Others: Feast of Prosperity weekly, hug a Wookiee (Life Day), spin the Emperor\'s Grace slot machine 20 times (Nar Nightlife), any Egg Hunt (Abundance Festival), 5 Swoop Rally dailies, any Pirate Incursion mission on Dantooine.']]}]}
];

const impStart = {
 korriban: {name:'Korriban', items:[[E,'Complete 10 Dynamic Encounters on Korriban (see the Korriban list below).'],[E,'Reach the Sith Academy (on the story path).'],[E,'Reach the Tomb of Naga Sadow (on the story path).'],[C,'Defeat 25 K\'lor\'slugs around the Tomb of Ajunta Pall.'],[C,'Defeat 25 Failed Acolytes and other Outcasts from the Sith Academy.']]},
 hutta: {name:'Hutta', items:[[E,'Complete 10 Dynamic Encounters on Hutta (see the Hutta list below).'],[E,'Reach the Cantina in Nem\'ro\'s Palace.'],[E,'Reach the interior of Fa\'athra\'s Palace.'],[C,'Defeat 25 Fa\'athra Forces in Jiguuna.'],[C,'Defeat 25 Fa\'athra Droids.']]}
};
const impStage1 = (startKey, companion) => ({n:1, planets:[
 {name:impStart[startKey].name, items:[[S,`Unlock ${companion} as a companion.`],[S,`Complete your class story on ${impStart[startKey].name}.`], ...impStart[startKey].items]},
 {name:'Imperial Fleet', items:[[E,'Visit the Command Deck Bridge of the White Nova.'],[E,'Visit the Imperial Museum on the Ziost Shadow.']]},
 {name:'The Black Talon (flashpoint)', items:[[C,'Complete The Black Talon on any difficulty. Story mode between your starter planet and Dromund Kaas is quickest.']]},
 {name:'Dromund Kaas', items:[[S,'Complete your class story on Dromund Kaas.'],[E,'Complete 20 Dynamic Encounters on Dromund Kaas (see the Dromund Kaas list below).'],[E,'Visit the Sith Sanctum in Kaas City.'],[E,'Reach the Monument inside the Dark Temple.'],
  [C,'Kaas City Expansion District: defeat 10 Glitched Labor Droids, 10 Haywire Precision Droids and 10 Damaged Welding Droids.'],[C,'Lord Grathan\'s Estate: defeat 10 Grathan Guardsmen, 10 Grathan Apprentices and 10 Grathan Patrol Droids.'],[C,'Initiate\'s Path: defeat 10 Mandalorian Greenhorns and 10 Mandalorian Mercenaries.'],[C,'Dark Temple Approach: defeat 10 Possessed Workers and 10 Possessed Foremen.']]},
 {name:'Anywhere', items:[[G,'Learn any crew skill.'],[G,'Equip item rating 50+ in Head, Chest, Legs and Weapon.'],[G,'Harvest 50 gathering nodes of any type.']]}]});
const pick = (stage, names) => stage.planets.filter(p => names.includes(p.name));
const impShared = [
 {n:2, planets:[
  {name:'Balmorra', items:[[S,'Complete your class story on Balmorra.'],[E,'Complete the Balmorra planetary arc.'],[E,'Discover the Corrupted Fields (Sundari Flatlands).'],[E,'Visit Level 2 of the Balmorran Arms Factory.'],[C,'Defeat 50 Colicoids around the Farnell Research Facility (Bugtown).']]},
  {name:'Nar Shaddaa', items:[[S,'Complete your class story on Nar Shaddaa.'],[E,'Complete the Nar Shaddaa planetary arc.'],[E,'Visit the Gaming Floor of the Star Cluster Casino.'],[E,'Discover the Holowan Labs Security Overseer (Network Security District, during the [Heroic 2+] Glitch).'],[C,'Defeat 50 Republic Forces in the Upper Industrial Sector.']]},
  ...pick(shared[0], ['Tatooine','Alderaan','Anywhere'])]},
 {n:3, planets:[
  {name:'Taris', items:[[S,'Complete your class story on Taris.'],[E,'Complete the Taris planetary arc.'],[E,'Find the Flesh-Eating Rakghoul inside Dynamet General Hospital (mission: Deadly Hospital).'],[E,'Find Jedi Master Berr in the Olaris Reclamation Base.'],[C,'Defeat 50 Republic Forces on the Western Shore of the Brell Sediment.']]},
  ...pick(shared[1], ['Hoth']),
  {name:'Quesh', items:[...shared[1].planets.find(p => p.name==='Quesh').items.filter(i => i[0]!==C), [C,'Defeat 25 Havraps, Lobels or Trinthan Prowlers.']]},
  {name:'Flashpoints', items:[[C,'Complete Boarding Party on any difficulty.'],[C,'Complete The Foundry on any difficulty. Tip: the Revan arc on the Fleet runs both on Story.']]},
  ...pick(shared[1], ['Anywhere'])]},
 shared[2],
 {n:5, planets:[
  {name:'Ilum', items:shared[3].planets[0].items.map(i => i[1].startsWith('Defeat 50 Imperial') ? [C,'Defeat 50 Republic Forces in the Northern Jedi Ruins (Eastern Ice Shelf).'] : i)},
  {name:'The Black Hole', items:shared[3].planets[1].items.map(i => i[0]===C ? [C,'Defeat 100 Torvix Gang Forces (100 on Imperial guides, 50 on Republic ones).'] : i)},
  ...shared[3].planets.slice(2)]}
];
window.VENTURE_CLASSES = [
 {id:'knight', name:'Jedi Knight', fac:'rep', stages:[repStage1('tython','T7-01'), ...shared]},
 {id:'consular', name:'Jedi Consular', fac:'rep', stages:[repStage1('tython','Qyzen Fess'), ...shared], note:'8.0b: Stage 4 now asks for [Deep Cradle, Dark Heart] instead of [Find the Ancient Weapon].'},
 {id:'smuggler', name:'Smuggler', fac:'rep', stages:[repStage1('ordmantell','Corso Riggs'), ...shared]},
 {id:'trooper', name:'Trooper', fac:'rep', stages:[repStage1('ordmantell','Aric Jorgan'), ...shared]},
 {id:'warrior', name:'Sith Warrior', fac:'imp', stages:[impStage1('korriban','Vette'), ...impShared]},
 {id:'inquisitor', name:'Sith Inquisitor', fac:'imp', stages:[impStage1('korriban','Khem Val'), ...impShared], note:'The Inquisitor guide\'s Stage 3 Exploration list differs from the other Imperial guides (it names the Mysterious Defeated Jedi on Taris and other targets). We could not confirm which is right, so this page shows the shared Imperial list. Check the Legacy Window (Y) for your exact Stage 3 targets.'},
 {id:'bh', name:'Bounty Hunter', fac:'imp', stages:[impStage1('hutta','Mako'), ...impShared]},
 {id:'agent', name:'Imperial Agent', fac:'imp', stages:[impStage1('hutta','Kaliyo'), ...impShared]}
];
})();
/* Dynamic Encounters per planet: TodayinTOR DE guides (2024-2025). [name, how] */
window.VENTURE_DES = [
 {id:'tython', name:'Tython', fac:'rep', need:'10 (Stage 1)', total:'7 encounters, Republic only', reward:'Zylthan Forest Schooner mount (mastery)', des:[
  ['Flesh Raider Deathcaller','Defeat it. Bring a healing companion at low level.'],
  ['Ill-Tempered Guid','Defeat it, on the island far east of the Gnarls.'],
  ['Ancient War Droid','Defeat it, at the back of the Ruins of Kaleth.'],
  ['Attack: Kalikori Village (Hard)','Defeat 20 Flesh Raiders and aid 8 injured villagers (right-click the Injured Militia Members).'],
  ['There Is Serenity','Tidy rock piles, recycle droid parts at the Recycler near the Medical Droid vendor, shoo horranth cubs south along the river, tend potted trees and meditate with the Jedi.'],
  ['Treat Them With Care','Take tools from the blue barrels near the Kalikori Naturalist; aid 3 Grimy Uxibeasts, remove 3 pollutants, clear 3 foul detritus.'],
  ['Flesh Raider Assault (Hard)','Defeat 30 Flesh Raiders, put out 8 fires, repair 10 defence fields, then the Hulking Flesh Raider.']],
  ach:[['Restoring Balance','Defeat 50 Elixir-Crazed Flesh Raiders during Attack: Kalikori Village.'],['Seeker of Wisdom','Observe Jedi training 10 times in There Is Serenity (Training Bay decoration).']]},
 {id:'ordmantell', name:'Ord Mantell', fac:'rep', need:'10 (Stage 1, Smuggler and Trooper)', total:'7 encounters, Republic only', reward:'Zylthan Foothill Clipper mount (mastery)', des:[
  ['Savrip Skullcaver','Defeat it.'],
  ['Separatist Field Commander','Defeat him; follow the dotted path past the minefield west of Fort Garnik.'],
  ['Ethen Ramek','Defeat him on the beach by the datacron at Mannett Point.'],
  ['Good Mantellian','At Oradam Village: scan 10 defectors, aid 15 injured, grapple up the ridge, defeat 20 Separatists, destroy 5 mortars.'],
  ['Inside Job','Take the Stealth Field Generator near Field Agent Burne and sabotage 5 Separatist databanks.'],
  ['Power Walking','Stand under the walker and use the hotbar ability to pilot it; defeat 20 Separatists.'],
  ['Driving the Point','Loot the 3 droid parts from blue crates at Mannett Point, build a droid at the workbench, defeat 20 Separatists with it.']],
  ach:[['Driven Home','Build all three droid types in Driving the Point.'],['Lax Security Protocols','Find the hidden Security Keycard during Inside Job.']]},
 {id:'coruscant', name:'Coruscant', fac:'rep', need:'20 (Stage 1)', total:'Republic only (shares a 48-encounter set with Dromund Kaas)', reward:'', des:[
  ['Sabotaging the Sun','Black Sun Territory: defeat 30 Black Sun and destroy 4 weapon crates.'],
  ['Black Sun Battle','Defeat 25 Black Sun, collect 15 supply crates, then the Black Sun Foreman.'],
  ['Blot Out the Sun','Clean 5 graffiti, defeat 15 Black Sun and 3 recruiters.'],
  ['Holding the Line','Old Galactic Market: defeat 15 Guild, restock 2 medical supplies, defeat 6 Guild War Droids.'],
  ['Push Comes to Shove','Defeat 15 Guild and push 8 off the catwalks with the Kinetic Displacer.'],
  ['Crane and Punishment','Defeat 15 Guild, overload 2 cranes and 2 super cranes, then the Guild Foreman.'],
  ['Breaking the Chains','Rescue 6 prisoners and defeat the Guild Taskmaster.'],
  ['Crippling the Guild','Defeat 20 Guild and destroy 4 missiles and 4 weapon crates (from at least 2m away).'],
  ['Unlevel Loading','Justicar Shipping Docks: use the blue computer at the south entrance to take control of a Loader Droid.'],
  ['Understaffed','Senate Plaza (Drunkard\'s Vote).'],
  ['They\'re Listening!','Senate Plaza: find the Imperial listening devices.'],
  ['Also in the set','A Bazaar Request, Ugnaught Engineering, Buried Secrets (Jedi Temple); Industrial Shutdown, Press Gang, Detention Is Over, Wiped Clean, Unleashed Justice (Justicar Territory); Senatorial Celebration, Lawn and Order, Vandals at the Gate (Senate Plaza).']],
  ach:[['Unusual Cargo','Black Sun bosses Finis Pellian, Nej Shif and Daro Desyk drop Secure Keycards (90 minutes; do not die, log out or leave Coruscant). Use them on the smuggling compartment in the top-right room of the Silent Sun Cantina.'],['Cleaning Up Coruscant','Remove 100 graffiti.'],['Cry Havoc!','Unlevel Loading.'],['Consumate Professional','Understaffed.'],['Right All Along','They\'re Listening!']]},
 {id:'korriban', name:'Korriban', fac:'imp', need:'10 (Stage 1, Warrior and Inquisitor)', total:'7 encounters, Imperial only', reward:'Zylthan Highland Brig mount (mastery)', des:[
  ['Battle-Scarred Tuk\'ata','Defeat it. Bring a healing companion at low level.'],
  ['Agitated K\'lor\'slug','Defeat it; take the path round from the Sith Academy.'],
  ['Unhinged Commander','Defeat him at the entrance to the Tomb of Marka Ragnos (Lower Wilds).'],
  ['Slow, Insidious Killer (Hard)','Defeat the Arrogant and Pompous Acolytes at the foot of the Academy stairs and the Overconfident Acolyte at the top.'],
  ['Never a K\'lor\'ing Day (Hard)','Defeat 33 K\'lor\'slug Foragers and Swarmers, then the 3 Agitated Broodmothers. Rare Killik Stalker Larva minipet.'],
  ['The Perfect Opportunity','Outside the Tomb of Marka Ragnos: take instruments from the blue crate, scan 5 Berserk Troopers, test 3 stims twice each on them, hand in at the computer.'],
  ['Incubation Miscalculation','Take a Slug Wrangler from the blue crate at the back of the Academy; wrangle or kill 20 K\'lor\'slug Neonates.']],
  ach:[['Willing Participant','In The Perfect Opportunity, use each experimental stim on yourself.'],['Horrible Little Guys','Wrangle Fronk (ground-floor jail), Snippy (north-east acolyte room, top floor) and Toothface twice (library side room north of Lord Samus).']]},
 {id:'hutta', name:'Hutta', fac:'imp', need:'10 (Stage 1, Bounty Hunter and Agent)', total:'7 encounters, Imperial only', reward:'Zylthan Bog Cutter mount (mastery)', des:[
  ['Escaped Rancor','Defeat Fa\'athra\'s escaped rancor.'],
  ['Vicious Swamp Snarler','Defeat it; dotted path north of the Evocii Work Camp taxi.'],
  ['Brutal Foreman','Defeat him behind the Rust Yards in the north.'],
  ['Jiguuna Cleanup','Use the terminal to control a battle droid; defeat 15 Fa\'athra Gangsters and the Obliterator Droid.'],
  ['Reverse Ecology','Loot a Toxic Blaster; puncture 1 Chem Harvester, rupture 2 pipes, douse 5 Chemilizards.'],
  ['Taking Advantage','Defeat 8 Swamp Snarlers, loot 5 blue containers, then the Bounty Hunter on the hill south of the crashed ship.'],
  ['Incubation Miscalculation (Hard)','Free restrained Evocii (green arrows) and defeat 15 Fa\'athra Forces.']],
  ach:[['Rancor Enrager','Use the "Warning Do Not Feed!" container before attacking the rancor.'],['Warning: Toxic!','Get sprayed with Chemilizard spray by another player in Reverse Ecology.']]},
 {id:'dromundkaas', name:'Dromund Kaas', fac:'imp', need:'20 (Stage 1)', total:'About 24 encounters, Imperial only', reward:'Kaas Leisure Cruiser mount (mastery)', des:[
  ['Dark Temple','Dark Omens (click 6 Sith Spirit Shrines, beat the ghost); Ritual Killing (click the ritual stones, defeat the Ritual Master); Venerated Relics (30 empowered enemies, then Nil Venerous); Purging the Cursed (12 Possessed Workers, 3 explosives, 3 drills); Assault of the Possessed: Outpost Warden.'],
  ['Grathan Estate','Power Stolen; Power Reclaimed (4 war droid terminals, 5 munitions); Power Reforged (15 Grathan, 2 turrets, 4 fuel tanks); Lord Grathan\'s Assault: The Wall; Karric Soik (Jedi on the hill above the estate).'],
  ['Kaas City','Hard Target (tracking droid; the hunter spawns in 1 of 4 places); Power to Truth (5 propaganda terminals, 3 citizens, Dissident Leader); Droid Assault: Kaas City; Sith Affairs (4 named targets, then the Sanctum Guard: do not knock him off the ledge); Rogue Droid Uprising.'],
  ['Spaceport','Wildlife Assault: Dromund Kaas Spaceport; Bad Monkey (Electro-Net, 6 monkey-lizards, 6 repairs, Escaped Krakjya).'],
  ['Unfinished Colossus','Powder Keg (can fail); Monolithic Mistake.'],
  ['Wilderness','Spire Consequences (samples from "Charged" creatures); Shocking Developments (4 waves); Shock and Awe; Kubaz Incursion; Spy Den Sweep.']],
  ach:[['Sacrifice in Vain','Click all 8 ritual stones before killing the Ritual Master.'],['Echoes in the Stone','Stand by the Obelisk for 10s during Assault of the Possessed.'],['Stunning Display','Destroy 50 droids hit by the EMP Grenade in Droid Assault.'],['Target Acquired','Find the bounty hunter on the first try in Hard Target (luck).']]},
 {id:'tatooine', name:'Tatooine', fac:'both', need:'25 (Stage 2)', total:'48 encounters: Anchorhead is Republic, Mos Ila is Imperial, Dune Sea and Jundland are shared', reward:'Desert Sands Lifter mount (mastery)', des:[
  ['Anchorhead (Republic)','Radio Silencing; Weary Travelers; Spaceport Chaos (lasso 15 banthas); Hydro Hustle; the three Road Gig encounters; Imperial Attack: Anchorhead.'],
  ['Mos Ila (Imperial)','Hydration Hazard; In Search of a Problem; Maintaining Order; Desiccation Threat; A Bad / Worse / Catastrophic Exchange; Republic Attack: Mos Ila.'],
  ['Dune Sea (both)','Brooding Season; Sarlacc Snacktime (blast 4 Gamorreans into the pit); Sand Strike; Czerka Sabotage; Dust to Dust; In the Wrong Hands; Archaeological Scramble; the three Scavengers Tale encounters; single-boss kills (Militant Jawa, Sand People Warband, Territorial Bantha, Surly Dunerill, Ancient Womp Rat, Malfunctioning Czerka Droid).'],
  ['Jundland (both)','Bug Buster; Mandalorian Menace; Raiders\' Reckoning; Tread Lightly (walk over 15 mines); Wompfestation; Breezepunks; boss kills (Geonosian Warlord, Mandalorian Battlemaster, Sun-Crazed Wraid, the Renegade Dewback, Twin Suns Brutalizer, Gamorrean Taskmaster); faction walker attacks.'],
  ['Hidden Chain Invasion','Kill 50 Hidden Chain, use a signal beacon, loot 25 containers, then summon the Lieutenant at the computer. Lasts 1 hour, every 2 hours.']],
  ach:[['Tip','The single-boss kills are the fastest way to 25: each takes a couple of minutes.']]},
 {id:'hoth', name:'Hoth', fac:'both', need:'25 (Stage 3)', total:'About 52 encounters', reward:'Frozen Peaks Lifter mount (mastery)', des:[
  ['Clabburn Tundra','Icetromper Incursion; Whitefang Woes; Icy Intervention (Hard); Wamp Womp (Hard); Blizzard Beacons.'],
  ['Glacial Fissure','Lakeside Retreat; Trial by Fire (Hard, L.A.V.A. suit); Volcanic Rumblings; Taun Fawn Fun; Fury Manifested; Pirated Radio; boss kills (The Wolf, Massive Geo Beast, Brothers Rok, Ghul and Tuk).'],
  ['Highmount Ridge','Pirate Problem; Unnecessary Repairs; Wampa Hunt; Snow Capped Delicacies; Ice Fishing; Fur, Fur Away.'],
  ['Icefall Plains (mostly Imperial)','Dud Droids; Relic Race; Scouts Honor; Shadows in the Snow; Under Fire!; Snipers!; Talz Order; Republic Attack walkers.'],
  ['Starship Graveyard','Rodent Problem; Top Shelf Ice; Spent Fuel; Valuable Data; Old Droids, New Tricks; Mining Accident; Lost Inventory; boss kills (Vi\'tash Kolk, King of the Wampas, Malfunctioning Security Droid); White Maw Assault outposts.'],
  ['Whiterock Wastes (mostly Republic)','Over and Out; Snow Grift; Sensing Trouble; A Bridge Too Close; the three "Wire" kitten encounters; Imperial Attack walkers.']],
  ach:[['White Maw Disruptor','Use the disruptor on 100 enemies in Pirated Radio.'],['Trial by Fire set','Ten achievements for L.A.V.A. suit data; five reports unlock the Fitted L.A.V.A. Armor set.']]},
 {id:'ilum', name:'Ilum', fac:'both', need:'25 (Stage 5)', total:'18 encounters: 6 Imperial, 6 Republic, 6 shared', reward:'Ilum Leisure Cruiser mount (mastery)', des:[
  ['Republic only','Cold Called; Blizzard Blitz; Shivering Stand; Frozen Front; Clear the Crystals; Troubled Tauns.'],
  ['Imperial only','Crushing Our Enemies; Foiling Their Ambushes; Deflecting Their Blows; Ensuring Our Victory; Surrounded; Lisk Frenzy.'],
  ['Shared (Western Ice Shelf, south of the Gree area)','Tauntaun Alpha, Enraged Wampa and Rampaging Guid (boss kills on the dotted roads around the Hidden Chain Invasion); Road to Fort Tonvarr; The Defense of Fort Tonvarr; The Fall of Fort Tonvarr.']],
  ach:[['Staying Frosty / Victory Ensured','Complete each of your faction\'s four main encounters 5 times.'],['Tip','Ilum has only 6 encounters per faction plus 6 shared, so the 25 means repeating them. The three boss kills respawn quickest.']]}
];
/* Point-of-interest maps: schematic, plotted from published in-game map coordinates (X east, Y south). */
window.VENTURE_MAPS = {
 'Tython': {box:[-1150, -600, 650, 1000], pts:[
  {x:338, y:-473, l:'Kalikori Village (taxi)', k:'hub'},
  {x:444, y:-244, l:'Bloodskin\'s Bone Pit', k:'goal'},
  {x:-641, y:-72, l:'Ruins of Kaleth (upper ruins)', k:'goal'},
  {x:-1050, y:122, l:'Chamber of Speech', k:'ref'},
  {x:-34, y:-102, l:'Tythos River Valley', k:'ref'},
  {x:-91, y:920, l:'The Forge', k:'ref'}],
  routes:[
   ['Bloodskin\'s Bone Pit','About (444, -244). Take the taxi to Kalikori Village, leave by the route into Flesh Raider Territory, then follow the path toward the back of the territory: the pit is a crater full of bone piles, down a hill near that entrance. Bloodskin (an elite) stands in it; you only need to discover the area, not kill him.'],
   ['Monument, Ruins of Kaleth','Take the taxi to the Elarian Trail outpost, go west out of the south gate and through the connecting tunnel into the Ruins of Kaleth (there is a medical droid just outside the tunnel). The ruins sit around (-641, -72); the datacron there is up a fallen column at (-649, 4). Walk through the ruins until the "Monument" discovery pops. The Chamber of Speech cave is further west, at the far end.']],
  note:'Schematic, not the game map: dots are plotted from coordinates published by community guides (swtor-info, TorCommunity, ddmsrealm). Open the in-game map (M) and hover to compare coordinates. No source gives the Monument\'s exact coordinates, so the Kaleth dot marks the ruins, not the monument itself.'}

 ,'Republic Fleet': {routes:[
   ['Republic Museum on the Gav Daragon', 'Interfleet Transport speeder (or quick travel) to the Gav Daragon › elevator up to the Bridge › walk to the opposite end of the Bridge › elevator to the Museum.'],
   ['Command Deck Bridge of the Telos', 'Interfleet Transport speeder (or quick travel) to the Telos › elevator up to the Bridge. The discovery pops on the command deck. This route is inferred from the Gav Daragon one, which uses the same ship layout; no guide spells it out.']],
  note:'Fleet directions from Illeva\'s Republic Fleet datacron guide (the datacron sits in the Gav Daragon museum). The Fleet ships are separate areas reached by speeder from the Interfleet Transport, so there are no map coordinates to plot.'},
 'Coruscant': {routes:[
   ['SD-0\'s Platform', 'Quick travel to the Old Galactic Market Sector point › head into the market\'s heroic area › go to about (2500, 1000) on the map (hover the map to read coordinates) › SD-0, a level-18 world boss, stands on the platform. Reaching it counts; you do not need to fight him.'],
   ['Dark Sith Anev Xydes, above the Jedi Temple', 'Quick travel to the Jedi Temple point (first visit: taxi from the Works, or the Priority Transport from [Heroic 2+] Enemies of the Republic) › in the big room, go to the north-west side and walk up the fallen stone pillar to the top floor › turn left straight away and jump onto the edge of the wall › run counter-clockwise along the wall top › Anev Xydes (a champion) stands there next to the red datacron. Discovering the spot is enough.']],
  note:'Jedi Temple route from Vulkk\'s Coruscant datacron guide and Swtorista\'s Coruscant champion guide; SD-0 coordinates from TorCommunity.'}
};
