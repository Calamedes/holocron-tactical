/* Shared definitions. Ability names are written with Imperial names; each combat style has a map to Republic names. */
window.SITE = {
  patch: '8.0',
  patchName: 'Masters of the Force',
  launch: 'December 15, 2026',
  lastChecked: 'December 20, 2026',
  todayintor: slug => `https://todayintor.com/2026/12/15/swtor-8-0-${slug}-guide-and-best-builds/`
};
window.STYLES = [];   // combat styles, filled by classes-*.js
window.DISC = [];     // disciplines, filled by classes-*.js

/* Shared 8.0 DPS stat targets (TodayinTOR 8.0 guides, Vulkk PTS tables). Pieces = enhancements/mods carrying the stat, aug = augments. */
window.STATS = {
  dps380: {acc:'2 pieces + 5 augments (110%)', alac:'6 pieces + 2 augments (1.3s GCD)', crit:'2 pieces + 7 augments', note:'Purple 380 gear with level 86 (318) augments and a Yellow Kyrprax Proficient Stim.'},
  dps370: {acc:'3 pieces + 1 augment (110%)', alac:'2 pieces + 4 augments (1.4s GCD)', crit:'5 pieces + 9 augments', note:'Budget route: blue 370 gear with 302 augments.'},
  relics: 'Relic of Focused Retribution and Relic of Devastating Vengeance',
  crystals: '2× Eviscerating (Critical) color crystals'
};
