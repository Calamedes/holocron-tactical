I'm handing over my SWTOR guide website, "Holocron Tactical", to keep building it here as a real website. The code is in this folder (no git history yet: run git init and make a first commit, and once I create the GitHub repo holocron-tactical, push it there). Please read README.md, index.html, js/app.js and data/keybinds.js before changing anything, then give me a short plan for turning it into a hosted site (I'd like the simplest free option, e.g. GitHub Pages).

What it is
- A personal, unofficial static site for Star Wars: The Old Republic, with all content current to patch 8.0 "Masters of the Force" (Dec 15, 2026). Dark sci-fi theme. No build step: plain HTML/CSS/JS with hash routing (#home, #specs, #spec-<id>-<imp|rep>, #fp-<id>, #op-<id>, #keybinds, #ventures, #venture-stages, #challenge-tokens, #more…).
- js/app.js: router plus every page renderer. Links route directly via a click handler (go()), because the Claude artifact viewer didn't reliably fire hashchange. Keep that, or replace it with real routing.
- data/*.js set window globals. classes-force.js and classes-tech.js hold combat styles (S, each with an Imperial→Republic ability-name map) and disciplines (D). Ability names are written in Imperial form, and Republic pages translate them with the map (longest-first, word boundaries; {braces} = bold). Avoid words in prose that the map would wrongly translate.
- A spec entry can include: opener, priority, rot{intro, blocks[{name, when, seq, note}], rules}, execute, movement, tree{note, rows}, mistakes, srcs, and exPct (execute %; 40 for Assassin/Shadow in 8.0). Full rotations so far: Combat/Carnage, Concentration/Fury, and all Shadow/Assassin, Sniper/Gunslinger, Operative/Scoundrel and Vanguard/Powertech specs. The rest have only an opener and a priority list. chart8:'<date>' marks a spec whose rotation was read from an 8.0 chart.

Content rules
- News and patch notes come from official sources only (swtor.com). Other good sources: vulkk.com class guides (7.9 text rotations), todayintor.com 8.0 guides (their rotation charts are images), Merlyn's guides (6.x).
- One page per faction/class/spec, each linking to its mirror in the other faction.
- Every Flashpoint and Operation, with all difficulties on one page and the differences highlighted.
- Be honest about gaps. Where a rotation is built from rules rather than a published sequence, the page says so.

My keybind layout (data/keybinds.js, kbRows() in app.js). Follow these rules exactly:
- 1-5, V, R: rotation. 6: main defensive. There is NO Shift+1 to Shift+6 on any spec; the second defensive goes on Ctrl+V, the third on Ctrl+6. No Ctrl+T, Ctrl+R or upper mouse row either (Jan 2, 2027).
- F: spammable; Shift+F: a secondary spammable. G: cooldowns (Shift+G, Ctrl+G more). T: primary AoE (Shift+T, Ctrl+F more). Shift+V: battle-stealth.
- Shift/Ctrl + a key = more of that key's category.
- Mouse 3×3 side grid (Up/Mid/Low × Left/Mid/Right): Mid-Left stealth, Mid-Mid interrupt, Low-Left auto-run, Shift+Low-Left speed boost, Ctrl+Low-Left mount.
- Sentinel/Marauder: Force Leap on Mid-Left.
- Shield Specialist/Shield Tech: Sonic Round on Shift+R, Artillery Blitz on Shift+T, Adrenaline Rush on Shift+G, Impact Charge (the tank's charge; Storm is the DPS specs') on Mid-Left, Harpoon on Shift+V. Pins like these go in the spec's `set` in BINDS.
- No ability bound twice. Rotation sections show key badges next to each ability.

Known gaps and next ideas
- The specs without a full rotation still need one, like the Sentinel and Shadow pages.
- Some Operations boss notes are from general knowledge; Children of Nul mechanics are unconfirmed; venture token drop amounts are unpublished.
- I play a low-level Scrapper (Smuggler) Classic Venture.

Start by running the site locally, checking every route for console errors and mobile overflow, then propose the hosting plan.
