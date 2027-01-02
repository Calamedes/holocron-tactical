# Holocron Tactical

A personal, unofficial guide site for Star Wars: The Old Republic, current to Game Update 8.0.

Plain static site: no build step. Open `index.html` in a browser, or serve the folder with any static host (GitHub Pages, Netlify, Cloudflare Pages).

## Layout
- `index.html`: page shell; loads the data files, then `js/app.js`
- `js/app.js`: hash router and every page renderer; `js/art.js`: SVG art
- `css/site.css`: dark sci-fi theme
- `data/*.js`: content, as window globals
  - `classes-*.js`: combat styles (`S`, with an Imperial→Republic name map) and disciplines (`D`)
  - `keybinds.js`: per-spec keybind maps for the owner's layout
  - `trainer.js`: drills for the keybind trainer, all 24 specs; openers and rotation blocks come from the spec entries (`js/trainer.js`, page `#trainer-<spec>-<imp|rep>`)
  - `healers.js`: healer practice data (ability numbers, coach, situations) for `js/healsim.js`, the "Who needs what" and "Practice group" drills; estimates are marked est
  - `core.js`, `news.js`: shared helpers and the news feed
  - `flashpoints.js`, `operations.js`, `guides.js`, `ventures.js`: Flashpoints, Operations, guides, ventures

Ability names are written in Imperial form; Republic pages translate them with the style's `map`.
