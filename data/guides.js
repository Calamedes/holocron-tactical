/* Long-form guide pages, stored as HTML strings. */
window.GUIDES = {};

GUIDES.changes = {title:'Everything that changed in 8.0', kicker:'Masters of the Force, December 15, 2026', html:`
<div class="stats"><div class="stat"><b>85</b><span>New level cap (from 80)</span></div><div class="stat"><b>352 → 380</b><span>Item rating range</span></div><div class="stat"><b>48</b><span>New level-83 abilities</span></div><div class="stat"><b>40+</b><span>Ryloth Dynamic Encounters</span></div></div>
<h2>Story and world</h2>
<p>"Galaxy in Chaos" continues right after Legacy Reborn. Darth Malgus has broadcast a message to every Force-sensitive being, and Darth Jadus, who fled Khar Shian, is the main antagonist. You level from 80 to 85 on <b>Ryloth</b>, where three zones of Dynamic Encounters start in Konanat City and move outward, ending with three world-style bosses and a raid on a flying Hutt Sky Palace that doubles as a vault you can pillage before a poison-gas failsafe triggers.</p>
<div class="note">French and German players get the new story with English voice acting and subtitles at launch, because those voice contracts were not signed in time.</div>
<h2>Level 83 abilities</h2>
<p>Every discipline gets one new active and one new passive at level 83. Most actives are upgraded versions of an existing button (for example {Force Lightning} becomes Lightning Torrent for Lightning Sorcerers). Most passives are a popular 7.x tactical moved into the tree, which frees your tactical slot. <a href="#lookup">See every one in the lookup</a>.</p>
<h2>Gearing, rebuilt</h2>
<ul><li>Gear is bought from the <b>Kalikoran Gear Vendor</b> and upgraded at the <b>Gear Upgrade Station</b> on each Fleet, with two new currencies: <b>Force Imbued Fragments</b> and <b>Force Harnessing Shards</b>.</li>
<li>Vendor gear is <b>Bind on Pickup</b>, starts at item rating 352 and caps at 380, where you can choose each piece's tertiary stat.</li>
<li>When one character hits a breakpoint (380 is the official example), every alt can buy at that rating.</li>
<li>Children of Nul is the only source of gear drops, which upgrade your lowest slot.</li>
<li>Conquest Commendations and the old FP/OP/WZ upgrade materials are gone. <a href="#gearing">Full gearing guide</a>.</li></ul>
<h2>Children of Nul</h2>
<p>A new three-boss, eight-player Operation aboard Darth Nul's flagship, the Enigma. Story and Veteran at launch; Master Mode is planned for 2027. Martin Smith is back as the Operations designer. <a href="#op-children-of-nul">Guide</a>.</p>
<h2>Difficulty Modes and Ventures</h2>
<p>The open world, including class stories, can be set to Story, Veteran or Master. Only damage taken, healing received and XP change; enemy health does not. Flashpoints and Operations keep their own difficulty. Subscribers also get <b>Classic Ventures</b> (Veteran, levels 1 to 50, 8 origin stories) and <b>Expert Ventures</b> (Master, focused on heroics, rare enemies and exploration), each with its own armor sets, weapons, crowns and flairs. Venture characters are locked to their difficulty and origin's advanced classes.</p>
<h2>Class balance at a glance</h2>
<div class="bars" id="balbars"></div>
<p class="small mute">Largest single-ability damage changes from the 8.0 patch notes. Juggernaut/Guardian bleeds and burns gained 25% across the board.</p>
<h2>Tech Fragments everywhere</h2>
<table class="stack"><thead><tr><th>Source</th><th>8.0</th><th>Was</th></tr></thead><tbody>
<tr><td>PvP weekly</td><td>5,000</td><td>2,000</td></tr><tr><td>PvP daily</td><td>900</td><td>300</td></tr><tr><td>GSF weekly</td><td>2,500</td><td>850</td></tr><tr><td>Personal Conquest</td><td>1,000</td><td>500</td></tr><tr><td>Master FP weekly</td><td>600</td><td>200</td></tr><tr><td>Operations Group Finder</td><td>350</td><td>175</td></tr><tr><td>Veteran FP Group Finder</td><td>200</td><td>125</td></tr><tr><td>Story Flashpoints</td><td>100</td><td>0</td></tr><tr><td>Most World Bosses</td><td>100</td><td>25</td></tr></tbody></table>
<p>RPM and OEM now cost 600 Tech Fragments (from 1,600), and the CM-1337 recipe needs 3 of each plus 5 Legendary Embers. Disassembling gear gives three times the fragments.</p>
<h2>Quality of life</h2>
<ul><li>Toys, holostatues and Rest and Recharge items become abilities and leave your bags.</li><li>500+ items join Collections, including Galactic Season and login rewards.</li><li>Stronghold decoration states persist.</li><li>Legacy: 10 more levels and two perks, Medical Probe Affinity and Improved Rest and Recharge.</li><li>Outfitter costs are lower, and subscribers get 50% off.</li><li>Leveling XP is smoothed out; free-to-play XP is now the baseline.</li><li>Heroics on Korriban, Ord Mantell, Ilum, Hutta, Makeb, Tatooine and Tython changed from weekly to daily reset.</li><li>Character slots: 26 per server for subscribers, up to 116 purchasable.</li></ul>
<h2>PvP</h2>
<p>No new warzone or arena. Expertise returns through PvP augments from the vendor Reazeki in Combat Training on the Fleet; you upgrade them there too. Reward Tech Fragments for PvP more than doubled.</p>
<p class="small mute">Sources: <a href="https://www.swtor.com/patchnotes/game-update-8-0-masters-of-the-force/">8.0 patch notes</a>, <a href="https://www.swtor.com/info/news/game-update-8-0-masters-of-the-force-is-now-live/">launch news</a>, <a href="https://www.swtor.com/patchnotes/game-update-8-0a/">8.0a</a>, <a href="https://www.swtor.com/patchnotes/game-update-8-0b/">8.0b</a> and <a href="https://www.swtor.com/patchnotes/game-update-8-0c/">8.0c</a> patch notes.</p>`};

GUIDES.gearing = {title:'Gearing at level 85', kicker:'From fresh 85 to 380', html:`
<div class="note">Gearing numbers come from TodayinTOR's 8.0 gearing guide and Vulkk's PTS write-up, checked against the official patch notes. Where they disagree we say so. Confirm costs at the vendor before you spend big.</div>
<h2>The three things to know</h2>
<div class="grid">
<div class="card"><h3>Buy, then upgrade</h3><p>Buy a full 352 set from the Kalikoran Gear Vendor in Fleet Supplies, then raise it at the Item Upgrade Station next to it. Upgrades keep augments, dyes, crystals and tunings.</p></div>
<div class="card"><h3>Shards are the bottleneck</h3><p>Force Harnessing Shards are capped at 2,400 earned per week (2,000 held). Plan your week around group content that gives them.</p></div>
<div class="card"><h3>Main first, alts cheap</h3><p>Once your main reaches a breakpoint, alts buy gear at that rating. Gear your main, then catch everyone else up.</p></div>
</div>
<h2>Currencies</h2>
<table class="stack"><thead><tr><th>Currency</th><th>Hold cap</th><th>Used for</th><th>Main sources</th></tr></thead><tbody>
<tr><td>Force Imbued Fragments</td><td>10,000</td><td>Starter gear, upgrades, augments and MK-11 kits</td><td>Personal Conquest (1,000), Operation weeklies (150 / 250 / 1,000 for Story / Veteran / Master), FP weeklies (75 / 150 / 250), Searching for Allies (250)</td></tr>
<tr><td>Force Harnessing Shards</td><td>2,000 (2,400 earned per week)</td><td>Upgrade milestones, alt catch-up gear</td><td>Weekly group content: heroics, conquest, weekly Flashpoints, Veteran and Master Operations</td></tr>
<tr><td>Tech Fragments</td><td>11,000</td><td>Implants, PvP augments, small upgrade costs</td><td>Personal Conquest, Operations (~5,000 per raid), PvP weekly 5,000, GSF weekly 2,500</td></tr>
<tr><td>Credits</td><td>none</td><td>Every purchase and upgrade</td><td>Everything</td></tr></tbody></table>
<h2>Item rating ladder</h2>
<div class="bars" id="irbars"></div>
<p class="small mute">352 to 354 is green, 356 to 370 blue, 372 to 380 purple (Vulkk PTS). TodayinTOR puts the Shard-costing milestones at 362 and 372; Vulkk ties them to 356 and 372. The official notes give 380 as the breakpoint example.</p>
<h2>Step by step for a fresh 85</h2>
<ol class="steps">
<li><b>Take the quest "A Journey to Power"</b> from the commlink call at 85. It needs 50 Activity Points (weekly Conquest, Ops, Flashpoints, Warzones, Daily Area and Heroic weeklies) and unlocks the alt vendor.</li>
<li><b>Sort out implants.</b> If you have 340 Legendary implants, pay 35,000 credits and 1,500 Tech Fragments each to bring them to 352. New or returning? Do "Technological Advancements" with Lonndar Eadwinn (100 Activity Points), then buy from SN-4RK for about 25,000 credits and ~2,500 Tech Fragments each.</li>
<li><b>Buy the 352 set.</b> 50 Force Fragments and 5,000 credits per piece (12 pieces: two weapons, seven armor, earpiece, two relics). Do not optimize stats yet.</li>
<li><b>Keep your 7.x tactical</b> until you are 380, then decide whether your new tree changed what you want.</li>
<li><b>Upgrade step by step.</b> Weapons first. Example costs: 360→362 is 250 Shards, 250 Tech, 250 Force Fragments and 15,000 credits per item.</li>
<li><b>At 380, set tertiary stats</b> at the station (about 20,000 credits, 50 Tech and 250 Force Fragments per change). DPS pick Crit, Alacrity or Accuracy; healers Crit or Alacrity; tanks Shield, Absorb or Defense.</li>
<li><b>Augment last.</b> Augmented items cost more to upgrade. There is no new PvE augment tier at launch; level 80 (7.x) augments still work and blue or none is fine for Veteran Ops, Master FPs and Ryloth.</li>
<li><b>Gear alts.</b> Catch-up pieces are about 50,000 credits and 50 Shards each (TodayinTOR; one section says 25 Shards). 380 for PvP and Master content, 370 is enough for story and dailies.</li>
<li><b>Run Children of Nul</b> for drops that upgrade your lowest slot (all slots must be 352+). Up to 21 upgrades a week.</li>
</ol>
<h2>Stat targets (DPS, 380)</h2>
<table class="stack"><thead><tr><th>Stat</th><th>Target</th><th>Typical build</th></tr></thead><tbody>
<tr><td>Accuracy</td><td>110%</td><td>2 pieces + 5 augments</td></tr><tr><td>Alacrity</td><td>1.3s GCD</td><td>6 pieces + 2 augments</td></tr><tr><td>Critical</td><td>the rest</td><td>2 pieces + 7 augments</td></tr></tbody></table>
<p>For healers, TodayinTOR's 8.0 guides recommend 110% Accuracy and the 1.3s GCD (about 15.4% alacrity). The older low-alacrity setup is 7.54% (1.4s GCD). Some specs (Lightning, Carnage, IO) change these; their spec page says how.</p>
<h2>Augments</h2>
<p>MK-11 Augment Kits cost about 100,000 credits and 250 Force Fragments from the Kalikoran vendor (TodayinTOR). Sources disagree on 8.0 augment tiers: Vulkk lists blue 302, purple 310 and gold 318 level-86 augments; TodayinTOR says gold 300 and XR-53 augments remain best in slot. Augments are optional for PvE; they matter most for Nightmare/Master Ops and PvP.</p>
<h2>PvP Expertise</h2>
<p>Buy Expertise augments from Reazeki in Combat Training: blue 276 for about 100,000 credits and 2,500 Tech Fragments, upgradeable to purple 286 for about 50,000 credits, 1,000 Tech and 1,250 Force Fragments each. You can customize their stat at 286.</p>
<p class="small mute">Sources: <a href="https://todayintor.com/2026/12/03/swtor-level-85-gearing-guide/">TodayinTOR gearing guide</a>, <a href="https://vulkk.com/2026/11/07/how-gearing-will-work-in-swtor-8-0-all-the-details-from-the-november-lets-play-pts-livestream/">Vulkk gearing overview</a>, <a href="https://www.swtor.com/info/news/game-update-8-0-masters-of-the-force-is-now-live/">official launch post</a>.</p>`};

GUIDES['new-tank'] = {title:'New Tank Guide', kicker:'Your first steps as the wall', html:`
<p class="lede">Tanking is a job, not a damage meter. You decide where the fight happens, you keep enemies on you, and you take hits so your group doesn't have to. Here is everything a brand-new tank needs, current to 8.0.</p>
<h2>The four tank jobs</h2>
<div class="grid">
<div class="card"><h3>1. Hold threat</h3><p>Every attack builds threat. Your tank stance multiplies yours. Hit everything early, and use your AoE taunt the moment adds run to a healer.</p></div>
<div class="card"><h3>2. Position the boss</h3><p>Face the boss away from the group so cleaves and cones only hit you. Keep it still; DPS lose damage every time it moves.</p></div>
<div class="card"><h3>3. Survive with cooldowns</h3><p>Healers keep you alive between big hits. Your cooldowns handle the big hits. Learn when they come and press a cooldown just before.</p></div>
<div class="card"><h3>4. Lead the pace</h3><p>You pull, so you set the speed. Check that the healer has resources before pulling the next pack.</p></div>
</div>
<h2>Pick your tank</h2>
<table class="stack"><thead><tr><th>Tank</th><th>Style</th><th>Best at</th><th>Good first tank?</th></tr></thead><tbody>
<tr><td><a href="#spec-immortal-imp">Immortal Juggernaut</a> / <a href="#spec-immortal-rep">Defense Guardian</a></td><td>Shield, heavy armor</td><td>Simple kit, huge cooldowns, 8.0 stacking damage reduction on packs</td><td>Yes, the easiest</td></tr>
<tr><td><a href="#spec-shieldtech-imp">Shield Tech Powertech</a> / <a href="#spec-shieldtech-rep">Shield Specialist Vanguard</a></td><td>Shield, heavy armor</td><td>AoE threat, ranged pulls, steady mitigation</td><td>Yes</td></tr>
<tr><td><a href="#spec-darkness-imp">Darkness Assassin</a> / <a href="#spec-kinetic-combat-shadow">Kinetic Combat Shadow</a></td><td>Avoidance, self-heals</td><td>Mobility, tech/Force damage, stealth skips</td><td>After you know the basics</td></tr></tbody></table>
<h2>Threat, explained</h2>
<p>Each enemy keeps a list of who has hurt it. The top name gets attacked. Your tank stance makes your threat count for much more, so you usually stay on top just by attacking. Problems happen in the first seconds of a pull and when adds spawn.</p>
<ol class="steps">
<li><b>Pull with an AoE.</b> Charge or jump in and hit the whole pack (Smash, Wither, Flame Sweep).</li>
<li><b>Tab-target.</b> Hit anything you are not top threat on.</li>
<li><b>Single taunt</b> to grab one runaway enemy. It forces the enemy to attack you for a few seconds and puts you at the top of its list.</li>
<li><b>AoE taunt</b> when several enemies are loose, or when a fresh wave spawns.</li>
<li><b>Guard</b> your highest DPS or a healer. It moves some of their threat to you and takes part of their damage.</li></ol>
<h2>Positioning patterns</h2>
<div class="cols"><div>${'{{diag:tankface}}'}<p class="small mute">Face the boss away. Melee stand behind it, ranged and healers spread at a distance.</p></div>
<div>${'{{diag:tankpack}}'}<p class="small mute">On trash, pull ranged enemies around a corner so they come to you and cluster for AoE.</p></div></div>
<h2>Tank swaps</h2>
<p>Many operation bosses stack a debuff on the tank (for example a damage-taken increase). When it reaches a set number of stacks, the other tank taunts the boss. Watch the boss's debuffs on you, call "taunt" in voice or chat, and let the other tank take over. Never taunt off the other tank unless it is planned.</p>
<h2>Cooldown plan</h2>
<p>Write down the 2 or 3 biggest hits in a fight and assign one cooldown to each. A tank that uses defensives early and often is a tank healers love. In 8.0 the new level-83 actives differ by tank: Juggernauts and Guardians get a reactive heal (Blind to Pain / Tranquil Endurance), Powertechs and Vanguards get a missile pod that feeds their shield charges, and Assassins and Shadows get an execute (Execution / Strike Down) that stacks damage reduction once the boss is under 40%. Add yours to the plan.</p>
<h2>Stats and gear</h2>
<p>At 380 you choose tertiary stats on every piece: <b>Shield</b> (chance to block part of a hit), <b>Absorb</b> (how much a block stops) and <b>Defense</b> (chance to avoid a hit entirely). Shield tanks (Juggernaut, Powertech) lean on Shield and Absorb; Assassins and Shadows take Shield and Absorb, then a little Alacrity and Critical. Don't sweat exact ratios until 380.</p>
<h2>Flashpoint checklist</h2>
<ul><li>Mark a kill order: healers and casters first, then strong melee, then weak adds.</li><li>Pull one pack at a time, and stop if the healer is low on resources.</li><li>Use line of sight to bunch up ranged packs.</li><li>Learn the "tank buster" attacks for each boss on the <a href="#flashpoints">Flashpoint pages</a>.</li><li>Tell the group if you are new. Most players are happy to help.</li></ul>`};

GUIDES['new-healer'] = {title:'New Healer Guide', kicker:'Keeping everyone standing', html:`
<p class="lede">Healing is triage. You keep the tank alive first, the group second, and yourself always. Good healers aren't the ones with the biggest numbers; they are the ones whose group never dies.</p>
<h2>The healer's order of care</h2>
<div class="bars" id="healbars"></div>
<p class="small mute">How much of your attention each target usually needs. Your own survival is quick but non-negotiable.</p>
<h2>Pick your healer</h2>
<table class="stack"><thead><tr><th>Healer</th><th>Style</th><th>Strength</th><th>8.0 change</th></tr></thead><tbody>
<tr><td><a href="#spec-corruption-imp">Corruption Sorcerer</a> / <a href="#spec-corruption-rep">Seer Sage</a></td><td>Ranged, Force</td><td>Raid healing, mobility, shields</td><td>Roaming Mend hits 5 players; Force Torrent restores Force</td></tr>
<tr><td><a href="#spec-medicine-imp">Medicine Operative</a> / <a href="#spec-sawbones-scoundrel">Sawbones Scoundrel</a></td><td>HoTs, energy</td><td>Single-target, mobility</td><td>Experimental Stim makes HoTs tick twice</td></tr>
<tr><td><a href="#spec-bodyguard-imp">Bodyguard Mercenary</a> / <a href="#spec-bodyguard-rep">Combat Medic Commando</a></td><td>Ranged, heavy armor</td><td>Burst healing, simple priority</td><td>Healing Scan castable while moving, +15%</td></tr></tbody></table>
<h2>Resource management</h2>
<p>Every healer has a resource (Force, Energy or Heat). Running dry in the middle of a burn phase is the number-one way new healers wipe groups. Spend freely when damage is heavy, then use your cheap heals and resource tools (Consuming Darkness, Adrenaline Probe, Kolto Shot, Force Torrent, Explosive Ventilation) in quiet moments to refill.</p>
<h2>Set up your screen</h2>
<ol class="steps"><li><b>Move your group frames</b> to the center bottom of the screen, near your character, so your eyes don't travel.</li>
<li><b>Show debuffs on frames</b> so you see cleansable effects.</li>
<li><b>Bind your cleanse</b> to an easy key. Many boss mechanics are a cleansable DoT.</li>
<li><b>Click a health bar, then press the heal.</b> That is how healing works in this game: we found no mouseover casting in its settings. To heal the tank without losing your target, set the tank as your focus target and bind the focus target modifier in the keybind settings.</li></ol>
<h2>Practise before you queue</h2>
<p>The trainer has a practice group for each healer. Start with <b>Who needs what</b>, then the <b>Practice group</b> on Gentle.</p>
<ul><li><a href="#trainer-medicine-rep-who">Sawbones Scoundrel</a> / <a href="#trainer-medicine-imp-who">Medicine Operative</a></li><li><a href="#trainer-corruption-rep-who">Seer Sage</a> / <a href="#trainer-corruption-imp-who">Corruption Sorcerer</a></li><li><a href="#trainer-bodyguard-rep-who">Combat Medic Commando</a> / <a href="#trainer-bodyguard-imp-who">Bodyguard Mercenary</a></li></ul>
<h2>Healing patterns</h2>
<div class="cols"><div><h3>Steady (most of the fight)</h3><p>Keep HoTs and shields rolling on the tank, top people off with efficient heals, and throw in damage abilities when everyone is healthy.</p></div>
<div><h3>Burst (raid-wide hits)</h3><p>Pre-shield and pre-HoT before predictable damage. Use your AoE heal and burst cooldown, then switch back to efficient heals.</p></div></div>
<h2>Positioning</h2>
<p>Stand where you can see the tank and the melee without being in cleaves. In most fights that is 20 to 25 meters away from the boss, slightly to one side. Never stand in front of a boss.</p>
<h2>Common mistakes</h2>
<ul><li>Overhealing the tank while a DPS dies. Glance at the whole raid.</li><li>Standing in mechanics. You can't heal if you're dead.</li><li>Using every big heal at once and running out of resource.</li><li>Forgetting to cleanse.</li><li>Not using your own defensive cooldowns.</li></ul>
<h2>Utility that saves runs</h2>
<p>Sorcerers/Sages can pull a teammate out of danger with Extrication / Rescue. Every healer class has a combat resurrection: learn where it is and when your group expects you to use it. In 8.0 the Legacy perk Medical Probe Affinity gives an extra Medical Probe use before the timer penalty.</p>`};

GUIDES.glossary = [
 ['Accuracy','A stat that reduces the chance your attacks miss. DPS aim for 110% in PvE; PvP uses less.'],
 ['Adrenal','A consumable that boosts a stat for a short time. Use it with your burst cooldowns.'],
 ['Alacrity','Speeds up casts, channels and the GCD. Targets are usually 1.4s or 1.3s GCD.'],
 ['AoE','Area of effect: abilities that hit several enemies or allies.'],
 ['Augment','An extra stat slot added to gear with an augmentation kit. Optional for most PvE in 8.0.'],
 ['Boss mechanic','Something a boss does that the group must respond to (move, interrupt, stack, spread).'],
 ['Breakpoint','An item rating your main reaches that unlocks that rating for alts on the vendor (8.0).'],
 ['Cleanse','Removing a harmful effect from an ally.'],
 ['Combat style','8.0-era term for your advanced class, chosen independently of your story class.'],
 ['Cooldown','The wait before you can use an ability again. "Pop a cooldown" means use a big buff or defensive.'],
 ['Crit','Critical hit. A stronger hit or heal; critical rating raises its chance and damage.'],
 ['Discipline','Your spec within a combat style: two DPS and one tank or healer, or three DPS.'],
 ['DoT','Damage over time. Ticks repeatedly after you apply it.'],
 ['DPS','Damage per second, and the role whose job is to deal it.'],
 ['Dynamic Encounter','Open-world group events (Ryloth has 40+ in 8.0).'],
 ['Execute','An ability usable only on low-health targets (now 40% for Assassin/Shadow Execution).'],
 ['Flashpoint (FP)','A four-player instanced dungeon.'],
 ['Force Harnessing Shards','8.0 weekly-capped currency used at upgrade milestones and for alt gear.'],
 ['Force Imbued Fragments','8.0 currency for starter gear, upgrades and augments.'],
 ['GCD','Global cooldown: the short lockout after most abilities (1.5s base).'],
 ['Group Finder','The queue tool for Flashpoints, Operations, Uprisings and PvP.'],
 ['Guard','A tank ability on an ally that reduces their damage and threat.'],
 ['HoT','Heal over time.'],
 ['Interrupt','Stops an enemy cast. Many bosses have casts that must be interrupted.'],
 ['Item rating','The power level of gear: 352 to 380 at level 85.'],
 ['Kite','Keep an enemy chasing you while you avoid its attacks.'],
 ['Lair boss','A single-boss Operation (Toborro\'s Courtyard, Colossal Monolith and others).'],
 ['Legendary implant','A special implant with a powerful effect, upgradeable to 380 in 8.0.'],
 ['LoS','Line of sight. "LoS the pull" means break line of sight so enemies come to you.'],
 ['Master Mode (MM)','The hardest Flashpoint or Operation difficulty; also called Nightmare (NiM) for Ops.'],
 ['Off the GCD','An ability that does not trigger the global cooldown, so you can weave it between others.'],
 ['Opener','The fixed sequence of abilities at the start of a fight.'],
 ['Operation (Op)','An 8 or 16-player raid.'],
 ['Parse','A recorded damage or healing test, usually on a training dummy.'],
 ['Priority','A rotation style where you press the highest-priority ability that is available.'],
 ['Proc','A random or conditional bonus effect that triggers from something you do.'],
 ['Raid buff','The class buff each group can use once per fight for 10% more damage or healing.'],
 ['Rotation','The sequence you repeat to deal damage or heal efficiently.'],
 ['Story / Veteran / Master','The three difficulty levels. In 8.0 these also apply to the open world.'],
 ['Tactical','An item slot holding a spec-defining effect. Several moved into the tree in 8.0.'],
 ['Tank','The role that takes enemy attention and damage.'],
 ['Tank swap','Two tanks trading the boss when a debuff gets too high.'],
 ['Taunt','Forces an enemy to attack you briefly and raises your threat.'],
 ['Tech Fragments','A long-standing currency used for implants, PvP augments and crafting.'],
 ['Threat','The invisible ranking that decides who an enemy attacks.'],
 ['Venture','8.0 subscriber challenge characters locked to Veteran (Classic) or Master (Expert) difficulty.']
];

/* Class picker quiz: each answer adds weight to roles and traits. */
GUIDES.quiz = [
 {q:'What role sounds most fun?', a:[['Dealing damage',{dps:3}],['Protecting the group',{tank:3}],['Keeping people alive',{heal:3}],['No idea yet',{dps:1,tank:1,heal:1}]]},
 {q:'Melee or ranged?', a:[['Up close',{melee:3}],['From a distance',{ranged:3}],['Either',{melee:1,ranged:1}]]},
 {q:'Which faction?', a:[['Empire',{imp:1}],['Republic',{rep:1}],['Show me both',{}]]},
 {q:'Force or tech?', a:[['Lightsabers and the Force',{force:2}],['Blasters and gadgets',{tech:2}],['Don\'t mind',{}]]},
 {q:'How complex should the rotation be?', a:[['Simple, I want to learn the fights',{easy:3}],['Medium',{mid:2}],['Give me a challenge',{hard:3}]]},
 {q:'Burst or damage over time?', a:[['Big hits',{burst:2}],['DoTs that tick',{dot:2}],['Area damage',{aoe:2}],['Healing or tanking, so skip',{}]]}
];

GUIDES.sources = `
<p>Holocron Tactical is built from official sources for news and patch facts, and from established community theorycrafting for rotations and gearing. News, patch facts, gear picks and links were last checked on December 27, 2026, against Game Update 8.0c. The Kinetic Combat Shadow and Darkness Assassin rotation was updated from the 8.0 chart on December 27, 2026. All other rotations were written on December 20, 2026, and have not been revised since.</p>
<h2>Official (used for all news and patch facts)</h2>
<ul><li><a href="https://www.swtor.com/patchnotes/game-update-8-0-masters-of-the-force/">Game Update 8.0 patch notes</a></li><li>Hotfix patch notes: <a href="https://www.swtor.com/patchnotes/game-update-8-0a/">8.0a</a>, <a href="https://www.swtor.com/patchnotes/game-update-8-0b/">8.0b</a>, <a href="https://www.swtor.com/patchnotes/game-update-8-0c/">8.0c</a></li><li><a href="https://www.swtor.com/info/news/a-letter-from-executive-producer-keith-kanneg-celebrating-swtors-15th-anniversary/">15th Anniversary letter (news)</a></li><li><a href="https://www.swtor.com/info/news/game-update-8-0-masters-of-the-force-is-now-live/">8.0 is now live (news)</a></li><li><a href="https://www.swtor.com/info/news/game-update-8-0-features-difficulty-modes-and-two-new-ventures/">Difficulty Modes and Ventures (news)</a></li></ul>
<h2>Community (rotations, gearing, analysis)</h2>
<ul><li>TodayinTOR 8.0 discipline guides (linked on every spec page) and <a href="https://todayintor.com/2026/12/03/swtor-level-85-gearing-guide/">8.0 gearing guide</a></li><li>Vulkk: <a href="https://vulkk.com/2026/12/15/swtor-8-0-masters-of-the-force-patch-notes/">8.0 patch notes coverage</a>, <a href="https://vulkk.com/2026/11/07/how-gearing-will-work-in-swtor-8-0-all-the-details-from-the-november-lets-play-pts-livestream/">gearing overview</a>, and per-class 8.0 PTS analyses</li></ul>
<h2>Accuracy notes</h2>
<div class="note"><b>Rotations.</b> TodayinTOR publishes its 8.0 rotations as charts that show only icons. We match each icon to its ability, and the explanations are ours. Twenty of the 24 specs follow the 8.0 guide this way. The three healers follow its written priority lists, because it has no chart for them. Hatred / Serenity, Deception / Infiltration, Carnage / Combat and Fury / Concentration are still built from older text guides plus the 8.0 changes, so on those pages follow the chart where the two differ. The Marksmanship / Sharpshooter and Virulence / Dirty Fighting charts are still 7.x placeholders in the source guides, and those pages say so. Every spec page links its source guide so you can compare.</div>
<div class="note"><b>Gearing.</b> Pre-launch sources disagree on some costs and milestones (noted on the gearing page). Check the vendor in game.</div>
<div class="note"><b>Flashpoints and Operations.</b> Encounters did not change in 8.0 apart from level scaling, so these guides come from long-standing encounter knowledge. Children of Nul launched with 8.0 on December 15, 2026; its page is an early guide and will need updating as groups learn it. Master Mode is planned for 2027.</div>
<div class="note info"><b>Art.</b> All icons, emblems and diagrams are original SVG artwork, not game assets. Where a diagram would need real map art, the page offers a ready-to-paste Gemini prompt instead.</div>`;

GUIDES.ventures = {title:'Ventures: Classic and Expert', kicker:'New in 8.0 for subscribers', html:`
<p class="lede">Ventures are challenge characters. A Classic Venture plays an origin story from level 1 on Veteran difficulty; an Expert Venture plays on Master difficulty and roams the galaxy. Both pay out armor, weapons and crowns you can't get anywhere else.</p>
<div class="stats"><div class="stat"><b>5</b><span>Classic stages</span></div><div class="stat"><b>8</b><span>Expert stages</span></div><div class="stat"><b>8</b><span>Origin stories each</span></div><div class="stat"><b>Y</b><span>Legacy Window key for progress</span></div></div>
<div class="grid"><a class="card" href="#venture-stages"><h3>Classic Venture checklist</h3><p class="mute">Every Stage 1-5 objective for all eight origins, by planet, with Dynamic Encounter lists. Tick them off as you go.</p></a>
<a class="card" href="#challenge-tokens"><h3>Challenge Token farming</h3><p class="mute">Where Venture tokens come from, how to get more, and what to spend them on.</p></a></div>
<h2>Starting a Venture</h2>
<ol class="steps"><li>You need an active subscription and one free character slot on the server.</li>
<li>On Character Select, click the Classic or Expert diamond button below the Campaign buttons.</li>
<li>Pick an origin. Each origin can only use its own two combat styles: Jedi Knight (Guardian, Sentinel), Jedi Consular (Shadow, Sage), Trooper (Vanguard, Commando), Smuggler (Scoundrel, Gunslinger), Sith Warrior (Juggernaut, Marauder), Sith Inquisitor (Assassin, Sorcerer), Bounty Hunter (Powertech, Mercenary), Imperial Agent (Operative, Sniper).</li>
<li>Venture characters show a silver (Classic) or gold (Expert) border on Character Select. The Veteran Status and Master Status buttons there show which origins you have finished.</li></ol>
<h2>Classic vs Expert</h2>
<table class="stack"><thead><tr><th></th><th>Classic Venture</th><th>Expert Venture</th></tr></thead><tbody>
<tr><td>Difficulty</td><td>Veteran (launch-era pace)</td><td>Master (hardest; stims and medpacs recommended)</td></tr>
<tr><td>Stages</td><td>5</td><td>8</td></tr>
<tr><td>Objective categories</td><td>Story, Exploration, Combat, General, grouped by planet</td><td>Exploration, Heroic Missions, High Value Targets; later stages add Eras, Flashpoints, Dynamic Encounters, Daily Areas and optional Operations (draws on KotFE, KotET, Onslaught and Legacy of the Sith)</td></tr>
<tr><td>Solo?</td><td>Yes, all of it</td><td>Stages 1-6 solo; Stages 6 and 8 are hard without a group</td></tr>
<tr><td>Rewards by stage</td><td>A Monarch armor piece every stage; Monarch weapon(s) at Stage 4; two Monarch Trophy decorations at Stage 5</td><td>Grand Monarch armor across all 8 stages; weapons at Stage 5; minipet at Stage 7; throne mount and decorations at Stage 8</td></tr>
<tr><td>All eight origins</td><td>The Monarch's Crown and Classic flair</td><td>The Grand Monarch's Crown, the title "&lt;Name&gt; the Great" and Expert flair</td></tr></tbody></table>
<p>Finishing Act 3 of the class story also earns "The Legendary: Veteran &lt;Class&gt;" (Classic) or "The Legendary: Master &lt;Class&gt;" (Expert). Rewards are bound to your Legacy and unlock in Collections (Ctrl+C), so every character can use them. Once you finish, you can keep or delete the Venture character.</p>
<h2>Rules to know before you start</h2>
<ul><li><b>Locked difficulty.</b> You pick Classic or Expert when you create the character, and you can't change it. Leaving a Venture is permanent.</li>
<li><b>No shortcuts.</b> No XP boosts, character boosts or most XP consumables, and Master's Datacrons don't work.</li>
<li><b>Planetary arcs run in order.</b> In 8.0, planetary arc missions have their own Mission Log category and must be done in sequence once started; Venture characters can't abandon them.</li>
<li><b>Subscription needed</b> to play one, but progress is kept if your sub lapses (the character locks until you resubscribe), and there is no deadline.</li>
<li><b>Each Venture is separate.</b> Doing Smuggler on Classic doesn't count toward Expert Smuggler.</li>
<li><b>Grouping is allowed</b>, even with players on other difficulties.</li>
<li><b>Only the open world is harder.</b> The difficulty penalties don't apply in Flashpoints, Operations or PvP.</li></ul>
<h2>Venture gear</h2>
<ul><li><b>Venture Gear vendors</b> on each planet sell gear equal to that planet's Story and Heroic green and blue rewards, for <a href="#challenge-tokens">Challenge Tokens</a> plus credits, from level 1. Upgrade it at any gear upgrade station.</li>
<li>Gear starts as purple (Artifact) with no set bonus. Each Venture you finish unlocks one slot of Legendary (gold) gear with a set bonus that speeds up later Ventures.</li>
<li>The Grand Venturer's set (a stat boost for Expert) is spread across Classic Ventures: Knight earpiece, Trooper headgear, Consular chest, Bounty Hunter bracers, Warrior gloves, Smuggler legs, Agent belt, Inquisitor boots.</li></ul>
<h2>Venture power-ups</h2>
<p>Venture enemies glow (the community calls them "Shiny"). Shiny enemies always drop several Venture items; normal enemies sometimes drop one.</p>
<div class="grid">
<div class="card"><h3>Grenades</h3><p class="mute">Regenerating, 60s cooldown: Electro-Stun (15s stun), Freeze Bomb (10s freeze), Pyro (fire DoT), Seismic (knock-up and shock DoT), Waste (poison DoT). One Venture grenade module at a time.</p></div>
<div class="card"><h3>Challenges</h3><p class="mute">Survival (hard): 15 kills in 3 min without dying, +20% healing received. Gladiator (medium): 5 kills in 5s, −10% damage taken. Kill (easy): 25 kills in 3 min, −10% damage taken and +99% crit. AoE kills and companion kills don't count for Gladiator and Kill.</p></div>
<div class="card"><h3>Modifiers (1 hour)</h3><p class="mute">Survivor: once per 30s heal when under 20%, but +10% damage taken. Unstable Shielding: chance of a reflect shield that explodes. Hunter: +15% crit chance, +30% damage taken.</p></div>
<div class="card"><h3>Travel</h3><p class="mute">Expedient Insight (5 min speed, stacks to 3) and Shrouded Path (5 min stealth while moving): ride the arrows on yellow map paths. Quick Travel Passes add a one-use Venture quick travel point into wild areas.</p></div>
<div class="card"><h3>Mysterious Map</h3><p class="mute">Needs a free Mission Log slot. Gives the Mysterious Challenger mission (8 hours) on Tython, Ord Mantell, Coruscant or Taris (Republic) or Korriban, Hutta, Dromund Kaas or Balmorra (Imperial). Pays a Challenge Loot Box.</p></div>
<div class="card"><h3>Hidden vendors</h3><p class="mute">Pulsing Communicator summons the Grenade Vendor, Blinking Communicator the Mysterious Vendor. Rest areas only, 45 seconds, buy 2 of 5 items. 1 token + 250 credits per item on Tython and Hutta; prices scale by planet.</p></div></div>
<h2>"I need to progress further"</h2>
<div class="note"><b>Example: a level-15 Scrapper who can't continue a conversation with Risha.</b> Companion conversations unlock at points in your class story, not just by level or influence. When the game says you need to progress further, the next conversation is waiting on a later class mission. At level 15 a Smuggler is usually finishing the Coruscant class arc; keep following the purple class mission (the next stop is usually Taris or Nar Shaddaa), and Risha's conversation will light up with an orange icon on your ship once you pass that point. Raising her influence with gifts and missions helps the conversation choices but won't skip the story gate.</div>
<p>On a Venture this matters more, because the Classic Story category counts "gaining class companions", and planetary arcs must be done in order. If a class mission seems blocked, check the Mission Log's planetary-arc section for an unfinished earlier arc.</p>
<h2>A good Classic plan</h2>
<ol class="steps"><li>Pick an origin you know well; Classic is Veteran difficulty and early fights hurt.</li><li>Open the <a href="#venture-stages">checklist</a> for your origin and clear each planet's list before leaving.</li><li>Kill every Shiny enemy you see on the starter planets; they get rarer as you level.</li><li>Do Dynamic Encounters as you pass; the single-boss ones are fastest.</li><li>Queue Story flashpoints from the Fleet when Combat stalls.</li><li>Spend tokens on Venture gear at each item-rating goal (50, 85, 115, 150, 170).</li><li>Raise your companion's influence: they are your healer or tank on Veteran. Set them to heal for the Survival challenge.</li></ol>
<p class="small mute">Sources: <a href="https://www.swtor.com/info/news/game-update-8-0-features-difficulty-modes-and-two-new-ventures/">Difficulty Modes and Ventures (official)</a>, <a href="https://help.ea.com/en/articles/star-wars/star-wars-the-old-republic/ventures-and-difficulty-modes-guide/">EA Ventures guide</a>, <a href="https://www.swtor.com/patchnotes/game-update-8-0-masters-of-the-force/">8.0</a>, <a href="https://www.swtor.com/patchnotes/game-update-8-0a/">8.0a</a> and <a href="https://www.swtor.com/patchnotes/game-update-8-0b/">8.0b</a> patch notes, <a href="https://todayintor.com/2026/11/29/swtor-venture-guide/">TodayinTOR Venture guide</a>.</p>`};

GUIDES['challenge-tokens'] = {title:'Challenge Token farming', kicker:'Ventures currency', html:`
<p class="lede">Challenge Tokens are the Venture currency. Only Venture characters earn them, and they buy the Venture gear and power-ups that make Veteran and Master difficulty manageable.</p>
<div class="stats"><div class="stat"><b>0</b><span>Weekly cap (removed in 8.0b)</span></div><div class="stat"><b>1</b><span>Token + 250 cr per hidden-vendor item (Tython, Hutta)</span></div><div class="stat"><b>8h</b><span>Mysterious Challenger timer</span></div></div>
<h2>Where tokens come from</h2>
<table class="stack"><thead><tr><th>Source</th><th>What you get</th><th>Notes</th></tr></thead><tbody>
<tr><td><b>Shiny (glowing) enemies</b></td><td>Always several Venture drops, tokens among them</td><td>Any hostile or neutral enemy can spawn Shiny (orange or yellow sheen). Most common on starter planets, rarer as you level.</td></tr>
<tr><td>Normal enemies</td><td>Low chance of one Venture item</td><td>Adds up while you do kill objectives anyway.</td></tr>
<tr><td><b>Hidden Treasure chests</b></td><td>Venture loot</td><td>Found with a Treasure Locator (warmer or colder buff; a blue beam marks the chest, which vanishes after about a minute).</td></tr>
<tr><td><b>Mysterious Challenger</b></td><td>Challenge Loot Box: tokens, grenades, challenges, modifiers, communicators, quick travel passes or Treasure Locators</td><td>Use a Mysterious Map (free Mission Log slot needed); defeat the Challenger within 8 hours.</td></tr></tbody></table>
<h2>Farming plan</h2>
<ol class="steps">
<li><b>Front-load on the starter planet.</b> Shiny enemies are most common there. Detour for every one you see before you leave for Coruscant or Dromund Kaas.</li>
<li><b>Never skip a Shiny.</b> They are guaranteed drops and they thin out with level, so a detour is always worth it.</li>
<li><b>Stack kills with objectives.</b> Do the Combat kill counts (25 Flesh Raiders, 50 Rakghouls, 100 Gormak and so on) in the densest spots; every kill is a token roll. Pair them with the Kill challenge (25 kills in 3 min) for its crit buff.</li>
<li><b>Use Treasure Locators and Mysterious Maps straight away.</b> The Map's Challenger is rated easy, and its loot box can give more Locators and Maps, so it feeds itself.</li>
<li><b>Move faster.</b> Expedient Insight, Shrouded Path and Quick Travel Passes cut travel time between packs and objectives.</li>
<li><b>Spend before you hit the on-hand cap.</b> 8.0b removed the weekly cap but kept a cap on how many you can hold. The number isn't published; check your Currency tab, and spend as you go.</li></ol>
<h2>What to spend them on</h2>
<ul><li><b>Venture gear</b> from the Venture Gear vendor on each planet: buy at each General item-rating goal (50, 85, 115, 150 and 170 in Head, Chest, Legs and Weapon) to tick those objectives off, and upgrade at a gear station.</li>
<li><b>Grenades</b> (Pulsing Communicator) and <b>consumables</b> (Blinking Communicator) from hidden vendors: 1 token + 250 credits each on Tython and Hutta, more on later planets. You can buy 2 of the 5 items before the vendor leaves.</li></ul>
<h2>Patch history</h2>
<ul><li><b>8.0a (Dec 17):</b> fixed Venture enemies dropping slightly fewer Challenge Tokens than intended.</li>
<li><b>8.0b (Dec 21):</b> removed the weekly Challenge Token cap; the on-hand cap remains.</li>
<li><b>8.0c (Dec 23):</b> no token changes. It fixed the Bounty Hunter mission The Heart of Darkness.</li></ul>
<div class="note">No source we found publishes exact drop amounts, drop rates or the on-hand cap. Treat any number you see quoted elsewhere with care until a datamine or official note confirms it.</div>
<p class="small mute">Sources: <a href="https://www.swtor.com/patchnotes/game-update-8-0a/">8.0a</a>, <a href="https://www.swtor.com/patchnotes/game-update-8-0b/">8.0b</a> and <a href="https://www.swtor.com/patchnotes/game-update-8-0c/">8.0c</a> patch notes (official), <a href="https://www.swtor.com/info/news/game-update-8-0-developer-livestream-recap/">8.0 livestream recap</a> (official), <a href="https://todayintor.com/2026/11/29/swtor-venture-guide/">TodayinTOR Venture guide</a>, <a href="https://todayintor.com/2026/09/12/swtor-jedi-knight-venture-guide/">TodayinTOR Jedi Knight Venture guide</a>.</p>`};
