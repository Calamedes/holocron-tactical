/* Original SVG artwork: ability-kind icons, spec motifs, hero art and boss diagrams. */
window.ART = (() => {
  const P = {
    // ability kinds -> 24x24 icon paths (stroke-based)
    dot: '<path d="M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z"/><path d="M9 15a3 3 0 0 0 3 3"/>',
    burst: '<path d="M12 2l2.2 6.3L21 9l-5 4.3L17.5 21 12 17.3 6.5 21 8 13.3 3 9l6.8-.7z"/>',
    filler: '<path d="M4 20 20 4"/><path d="M14 4h6v6"/>',
    aoe: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="10.5" stroke-dasharray="2 3"/>',
    buff: '<path d="M12 21V5"/><path d="M6 11l6-6 6 6"/><path d="M5 21h14"/>',
    proc: '<path d="M13 2 5 14h6l-1 8 8-12h-6z"/>',
    heal: '<path d="M12 5v14M5 12h14"/><circle cx="12" cy="12" r="10"/>',
    hot: '<path d="M12 5v14M5 12h14"/><path d="M3 12a9 9 0 0 1 15-6.7M21 12a9 9 0 0 1-15 6.7"/>',
    def: '<path d="M12 2 4 5v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V5z"/>',
    taunt: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><circle cx="12" cy="12" r="5"/>',
    exec: '<path d="M5 19 19 5"/><path d="M5 5l3 3M16 16l3 3"/><circle cx="12" cy="12" r="9"/>',
    probe: '<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/>',
    missile: '<path d="M4 20l5-5"/><path d="M14 4l6 6-8 8-6-6z"/><path d="M14 10l-2 2"/>',
    stealth: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><path d="M4 20 20 4"/>',
    channel: '<path d="M3 12h4l2-5 3 10 2-5h7"/>',
    gap: '<path d="M3 12h13"/><path d="M12 6l6 6-6 6"/><path d="M21 4v16"/>',
    vent: '<path d="M8 20c0-4 4-4 4-8s-4-4-4-8M16 20c0-4-4-4-4-8s4-4 4-8"/>',
    resource: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>'
  };
  const icon = (k, col='currentColor') => `<svg viewBox="0 0 24 24" fill="none" stroke="${col}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[k]||P.filler}</svg>`;

  // Spec motif glyphs (64x64), drawn in the spec colours
  const M = {
    lightning: '<path d="M36 4 14 36h14l-6 24 28-36H34z"/>',
    sabers: '<path d="M10 54 46 18M18 54 54 18" stroke-width="5"/><path d="M6 58l6-6M14 58l6-6"/>',
    flame: '<path d="M32 4c8 12 18 18 18 32a18 18 0 0 1-36 0c0-8 4-12 8-18 0 8 4 10 6 10 0-10 0-16 4-24z"/>',
    poison: '<path d="M32 6c8 12 16 20 16 30a16 16 0 0 1-32 0c0-10 8-18 16-30z"/><circle cx="26" cy="38" r="3"/><circle cx="36" cy="44" r="2"/>',
    shield: '<path d="M32 4 10 12v16c0 14 10 26 22 32 12-6 22-18 22-32V12z"/>',
    heal: '<path d="M26 8h12v18h18v12H38v18H26V38H8V26h18z"/>',
    crosshair: '<circle cx="32" cy="32" r="20"/><circle cx="32" cy="32" r="6"/><path d="M32 2v14M32 48v14M2 32h14M48 32h14"/>',
    missile: '<path d="M10 54l14-14"/><path d="M40 6l18 18-24 24-18-18z"/><path d="M8 40l6 2 2 6"/>',
    shadow: '<path d="M32 6a26 26 0 1 0 26 26A20 20 0 0 1 32 6z"/>',
    blood: '<path d="M14 50 50 14" stroke-width="5"/><path d="M44 30c3 5 6 8 6 12a6 6 0 0 1-12 0c0-4 3-7 6-12zM24 44c2 3 4 5 4 8a4 4 0 0 1-8 0c0-3 2-5 4-8z"/>',
    vortex: '<path d="M32 32m-4 0a4 4 0 1 0 8 0 10 10 0 1 0-20 0 16 16 0 1 0 32 0 22 22 0 1 0-44 0"/>',
    gear: '<circle cx="32" cy="32" r="10"/><path d="M32 4v10M32 50v10M4 32h10M50 32h10M12 12l7 7M45 45l7 7M12 52l7-7M45 19l7-7"/>',
    blade: '<path d="M8 56 44 20l12-12-4 16-36 36z"/><path d="M8 56l8-8"/>',
    plasma: '<circle cx="32" cy="32" r="12"/><path d="M32 4v12M32 48v12M4 32h12M48 32h12M14 14l8 8M42 42l8 8M14 50l8-8M42 22l8-8"/>',
    bolt: '<path d="M6 40h30l-6 14 28-26H28l6-14z"/>'
  };
  const motif = (k, c1, c2) => `<svg viewBox="0 0 64 64" fill="${c2}" fill-opacity=".55" stroke="${c1}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${M[k]||M.sabers}</svg>`;

  // Large spec hero emblem: motif inside a holo ring with orbiting ticks
  const emblem = (k, c1, c2, label) => {
    const ticks = Array.from({length:36},(_,i)=>{const a=i*10*Math.PI/180, r1=i%3?132:124, r2=140;return `<line x1="${200+r1*Math.cos(a)}" y1="${200+r1*Math.sin(a)}" x2="${200+r2*Math.cos(a)}" y2="${200+r2*Math.sin(a)}"/>`}).join('');
    return `<svg class="art" viewBox="0 0 400 400" role="img" aria-label="${label} emblem">
      <defs><radialGradient id="eg" cx="50%" cy="45%" r="55%"><stop offset="0" stop-color="${c1}" stop-opacity=".55"/><stop offset=".6" stop-color="${c2}" stop-opacity=".25"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>
      <circle cx="200" cy="200" r="190" fill="url(#eg)"/>
      <g stroke="${c1}" stroke-width="2" opacity=".7">${ticks}</g>
      <circle cx="200" cy="200" r="112" fill="#07090d" fill-opacity=".7" stroke="${c1}" stroke-width="2.5"/>
      <circle cx="200" cy="200" r="150" fill="none" stroke="${c1}" stroke-opacity=".35" stroke-dasharray="4 10"/>
      <g transform="translate(120 120) scale(2.5)" fill="${c2}" fill-opacity=".8" stroke="${c1}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">${M[k]||M.sabers}</g>
    </svg>`;
  };

  // Home hero: Ryloth from orbit with the Hutt Sky Palace silhouette
  const hero = () => `<svg class="art" viewBox="0 0 560 420" role="img" aria-label="Illustration of Ryloth from orbit with a floating palace">
    <defs>
      <radialGradient id="pl" cx="38%" cy="35%" r="70%"><stop offset="0" stop-color="#f3c27a"/><stop offset=".45" stop-color="#b86a33"/><stop offset=".8" stop-color="#4a2314"/><stop offset="1" stop-color="#160a06"/></radialGradient>
      <radialGradient id="gl" cx="50%" cy="50%" r="50%"><stop offset=".78" stop-color="#e8b75a" stop-opacity="0"/><stop offset=".86" stop-color="#e8b75a" stop-opacity=".35"/><stop offset="1" stop-color="#e8b75a" stop-opacity="0"/></radialGradient>
      <clipPath id="pc"><circle cx="300" cy="240" r="170"/></clipPath>
    </defs>
    <g fill="#fff">${Array.from({length:70},(_,i)=>`<circle cx="${(i*97)%560}" cy="${(i*61)%420}" r="${i%7?0.8:1.6}" opacity="${0.3+(i%5)/8}"/>`).join('')}</g>
    <circle cx="300" cy="240" r="200" fill="url(#gl)"/>
    <circle cx="300" cy="240" r="170" fill="url(#pl)"/>
    <g clip-path="url(#pc)" fill="none" stroke="#2a130a" stroke-opacity=".45" stroke-width="3">
      <path d="M130 200c60-20 120 10 180-5s110-30 170-10"/><path d="M140 260c70 10 120-20 190-10s90 25 150 10"/><path d="M160 320c50-10 100 15 160 5s80-20 120-10"/>
      <path d="M200 150c40 10 70-10 120 0" stroke="#f6d29a" stroke-opacity=".25"/>
    </g>
    <path d="M300 70a170 170 0 0 1 0 340 120 170 0 0 0 0-340z" fill="#000" opacity=".5"/>
    <g transform="translate(70 70)">
      <ellipse cx="110" cy="70" rx="100" ry="14" fill="#0d1118" stroke="#e8b75a" stroke-width="1.5"/>
      <path d="M40 66 60 30h100l20 36z" fill="#121822" stroke="#e8b75a" stroke-width="1.5"/>
      <path d="M80 30 92 8h36l12 22z" fill="#18202d" stroke="#e8b75a" stroke-width="1.5"/>
      <circle cx="110" cy="20" r="5" fill="#e8b75a"/>
      <g fill="#e8b75a" opacity=".8">${[60,80,100,120,140,160].map(x=>`<rect x="${x}" y="46" width="6" height="8" rx="1"/>`).join('')}</g>
      <path d="M60 84l-14 40M110 84v46M160 84l14 40" stroke="#e8b75a" stroke-opacity=".5" stroke-dasharray="3 5"/>
    </g>
    <g stroke="#3d9bff" stroke-width="2" fill="none" opacity=".75"><path d="M470 90l40-8M474 100l34-2"/></g>
    <g stroke="#e0473c" stroke-width="2" fill="none" opacity=".75"><path d="M60 330l-40 10M66 342l-36 4"/></g>
  </svg>`;

  // Boss diagram from a tiny spec. Coordinates 0-100.
  // d = {shape:'circle'|'rect'|'ring', items:[...]} items: {t:'boss'|'tank'|'heal'|'dps'|'add'|'haz'|'safe'|'arrow'|'txt'|'zone', ...}
  let nDiag=0;
  const diagram = (d, label) => {
    const ah='ah'+(++nDiag); // one arrowhead id per diagram, so two can share a page
    const W=560,H=d.h||380,s=x=>x*W/100,t=y=>y*H/100;
    let g='';
    const fl = d.shape==='circle'||d.shape==='ring' ? `<ellipse cx="${W/2}" cy="${H/2}" rx="${W*.46}" ry="${H*.44}" fill="#121822" stroke="#3a4658" stroke-width="2"/>${d.shape==='ring'?`<ellipse cx="${W/2}" cy="${H/2}" rx="${W*.16}" ry="${H*.15}" fill="#05070a" stroke="#ff6b6b" stroke-dasharray="6 6"/>`:''}`
      : `<rect x="${W*.04}" y="${H*.06}" width="${W*.92}" height="${H*.88}" rx="10" fill="#121822" stroke="#3a4658" stroke-width="2"/>`;
    const col={tank:'#3d9bff',heal:'#5fd39a',dps:'#ffb648'};
    for (const it of d.items||[]) {
      const x=s(it.x??50), y=t(it.y??50);
      if (it.t==='haz'||it.t==='safe'||it.t==='zone') {
        const c=it.t==='haz'?'#ff6b6b':it.t==='safe'?'#5fd39a':(it.c||'#a98bff');
        g+= it.w ? `<rect x="${x}" y="${y}" width="${s(it.w)}" height="${t(it.h)}" rx="6" fill="${c}" fill-opacity=".16" stroke="${c}" stroke-dasharray="5 5"/>`
                 : `<circle cx="${x}" cy="${y}" r="${s(it.r||8)}" fill="${c}" fill-opacity=".16" stroke="${c}" stroke-dasharray="5 5"/>`;
        if (it.l) g+=`<text x="${it.w?x+s(it.w)/2:x}" y="${it.w?y+t(it.h)/2+5:y+5}" fill="${c}" font-size="13" text-anchor="middle" font-family="Inter,sans-serif">${it.l}</text>`;
      } else if (it.t==='arrow') {
        const x2=s(it.x2), y2=t(it.y2);
        g+=`<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="${it.c||'#e8b75a'}" stroke-width="2.5" marker-end="url(#${ah})" stroke-dasharray="${it.dash?'6 5':'0'}"/>`;
        if (it.l) g+=`<text x="${(x+x2)/2}" y="${(y+y2)/2-7}" fill="${it.c||'#e8b75a'}" font-size="12.5" text-anchor="middle" font-family="Inter,sans-serif">${it.l}</text>`;
      } else if (it.t==='txt') {
        g+=`<text x="${x}" y="${y}" fill="${it.c||'#9aa7b8'}" font-size="${it.fs||13}" text-anchor="middle" font-family="Inter,sans-serif">${it.l}</text>`;
      } else if (it.t==='boss') {
        g+=`<circle cx="${x}" cy="${y}" r="${it.r||22}" fill="#3a1512" stroke="#e0473c" stroke-width="3"/><text x="${x}" y="${y+5}" fill="#fff" font-size="13" font-weight="700" text-anchor="middle" font-family="Chakra Petch,sans-serif">${it.l||'BOSS'}</text>`;
      } else if (it.t==='add') {
        g+=`<rect x="${x-10}" y="${y-10}" width="20" height="20" rx="4" fill="#2b1d3d" stroke="#a98bff" stroke-width="2"/>${it.l?`<text x="${x}" y="${y+26}" fill="#c8b8ff" font-size="12" text-anchor="middle" font-family="Inter,sans-serif">${it.l}</text>`:''}`;
      } else {
        const c=col[it.t]||'#ccc', letter={tank:'T',heal:'H',dps:'D'}[it.t]||'?';
        const n=it.n||1;
        for(let i=0;i<n;i++){const ox=(i-(n-1)/2)*22;g+=`<circle cx="${x+ox}" cy="${y}" r="10" fill="${c}" fill-opacity=".25" stroke="${c}" stroke-width="2"/><text x="${x+ox}" y="${y+4.5}" fill="${c}" font-size="12" font-weight="700" text-anchor="middle" font-family="Inter,sans-serif">${letter}</text>`}
        if (it.l) g+=`<text x="${x}" y="${y+26}" fill="${c}" font-size="12" text-anchor="middle" font-family="Inter,sans-serif">${it.l}</text>`;
      }
    }
    return `<svg class="diagram" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}"><defs><marker id="${ah}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="#e8b75a"/></marker></defs>${fl}${g}</svg>`;
  };

  return {icon, motif, emblem, hero, diagram};
})();
