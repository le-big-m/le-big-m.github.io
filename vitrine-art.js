// =====================================================================
//  LE BIG M – rsoumat n9iyin dyal l'produits f l'vitrine (SVG)
//  Ila l'produit 3ando "image", l'vitrine kat-affichi t-tswira.
//  Ila ma 3andouch, kayban had r-rasm (casquette ola lunettes).
//  Bach tbeddel l'loun dyal chi produit, bddel-o f VITRINE_COLORS.
// =====================================================================

const VITRINE_COLORS = {
    'snap-c-bandana':  { crown: '#c4c4c4', brim: '#151515', accent: '#ffffff', under: '#151515', logo: 'C' },
    'ne-sox-roses':    { crown: '#111111', brim: '#111111', accent: '#ffffff', under: '#3a5a2a', logo: 'SOX', patch: '#c8102e' },
    'dad-dragon-gold': { crown: '#111111', brim: '#111111', accent: '#c9a227' },
    'ne-pirates-steel-city': { crown: '#111111', brim: '#111111', accent: '#d4a72c', logo: 'P' },
    // casquettes: crown (l'ras), brim (l'visière), accent (logo / détails)
    'cp-snap-logo':  { crown: '#151515', brim: '#151515', accent: '#8d2929' },
    'cp-snap-neon':  { crown: '#ff3d8b', brim: '#ffe14d', accent: '#111111' },
    'cp-snap-palm':  { crown: '#1f5e4a', brim: '#e9dcc0', accent: '#e9dcc0' },
    'cp-snap-graff': { crown: '#f2f2f2', brim: '#e2252b', accent: '#e2252b' },
    'cp-kids':       { crown: '#3b82f6', brim: '#ffffff', accent: '#ffffff' },
    'ft-flat':       { crown: '#1c2a6e', brim: '#1c2a6e', accent: '#ffffff' },
    'ft-curve':      { crown: '#6b6b6b', brim: '#2a2a2a', accent: '#ffffff' },
    'ft-crown':      { crown: '#111111', brim: '#111111', accent: '#8d2929' },
    'ft-stretch':    { crown: '#f1ede4', brim: '#f1ede4', accent: '#151515' },
    'cp-dad':        { crown: '#8a9a7b', brim: '#8a9a7b', accent: '#f1ede4' },
    'dad-smile':     { crown: '#f3d34a', brim: '#f3d34a', accent: '#151515' },
    'dad-cord':      { crown: '#7a4a2a', brim: '#7a4a2a', accent: '#f1ede4' },
    'dad-leather':   { crown: '#f1ede4', brim: '#f1ede4', accent: '#7a4a2a' },
    'tr-classic':    { crown: '#ffffff', brim: '#151515', accent: '#151515', mesh: '#151515' },
    'tr-sunset':     { crown: '#ff7a3c', brim: '#ff7a3c', accent: '#ffffff', mesh: '#ffc72c' },
    'tr-flames':     { crown: '#151515', brim: '#151515', accent: '#ff5a1f', mesh: '#151515' },
    'tr-party':      { crown: '#2bb3a3', brim: '#ffffff', accent: '#ffffff', mesh: '#ffffff' },
    'fp-camp':       { crown: '#2f3b2f', brim: '#2f3b2f', accent: '#8d2929' },
    'fp-print':      { crown: '#c9542e', brim: '#c9542e', accent: '#f1ede4' },
    'fp-rope':       { crown: '#1c2a6e', brim: '#1c2a6e', accent: '#f1ede4' },
    'sc-run':        { crown: '#f4f4f4', brim: '#f4f4f4', accent: '#151515' },
    'sc-perf':       { crown: '#151515', brim: '#151515', accent: '#9a9a9a' },
    'sc-reflect':    { crown: '#3a3a3a', brim: '#3a3a3a', accent: '#e8e8e8' },

    // New Era 59FIFTY: logo = l'7rouf li kayban 3la l'casquette, under = loun dyal t7t l'visière
    'ne-la-burgundy': { crown: '#7d1a26', brim: '#7d1a26', accent: '#f1e4c8', under: '#f4b6c8', logo: 'LA', patch: '#c9a24a' },
    'ne-ny-black':    { crown: '#121212', brim: '#121212', accent: '#ffffff', under: '#f4b6c8', logo: 'NY' },
    'ne-tor-maroon':  { crown: '#6e1f2e', brim: '#6e1f2e', accent: '#1f3f7a', under: '#8f8f8f', logo: 'T', patch: '#8d2929' },
    'ne-ny-brown':    { crown: '#4a2e22', brim: '#4a2e22', accent: '#e9e3d6', under: '#9a9a9a', logo: 'NY' },
    'ne-la-green':    { crown: '#1f4f3a', brim: '#1f4f3a', accent: '#ffffff', under: '#8f8f8f', logo: 'LA' },
    'ne-as-burgundy': { crown: '#7a1c2a', brim: '#7a1c2a', accent: '#9fd3ff', under: '#f4b6c8', logo: "A's" },
    'ne-ny-allblack': { crown: '#0f0f0f', brim: '#0f0f0f', accent: '#2a2a2a', under: '#d4232b', logo: 'NY' },
    'ne-ny-white':    { crown: '#f3f1ea', brim: '#1b2a4a', accent: '#1b2a4a', under: '#8fc3ea', logo: 'NY' },
    'ne-la-cream':    { crown: '#efe6d2', brim: '#6a4a32', accent: '#ffffff', under: '#6a4a32', logo: 'LA', patch: '#a3141b' },
    'ne-ny-red':      { crown: '#c8161e', brim: '#c8161e', accent: '#ffffff', under: '#8f8f8f', logo: 'NY' },
    'ne-ny-paisley':  { crown: '#141414', brim: '#141414', accent: '#f28ab2', under: '#f4b6c8', logo: 'NY' },
    'ne-red-angel':   { crown: '#c8161e', brim: '#c8161e', accent: '#f1e4c8', under: '#8f8f8f', logo: '✦', patch: '#f1e4c8' },

    // lunettes: frame (l'cadre), lens (jouj louan dyal l'verre)
    'sh-flamingo':   { frame: '#f4f4f4', lens: ['#ff5fa2', '#7a2cff'] },
    'sh-laser':      { frame: '#151515', lens: ['#ff3d3d', '#ffd23f', '#2ec4ff'] },
    'sh-midnight':   { frame: '#151515', lens: ['#2a2a2a', '#000000'] },
    'sh-ice':        { frame: '#e8eef5', lens: ['#9fe6ff', '#2b6fff'] },
    'sh-goggle':     { frame: '#151515', lens: ['#ffb347', '#ff3d8b'] },
    'rt-round':      { frame: '#8d2929', lens: ['#6b4a2a', '#2a1a0e'] },
    'rt-y2k':        { frame: '#c0c0c0', lens: ['#ff8bd0', '#a35cff'] },
    'rt-square':     { frame: '#5a3a1e', lens: ['#3a2a1e', '#0e0a06'], tortoise: true },
    'rt-cateye':     { frame: '#c4161c', lens: ['#2a2a2a', '#000000'] },
    'rt-heart':      { frame: '#ff3d8b', lens: ['#ff8fb8', '#c4161c'] },
    'sp-bike':       { frame: '#f4f4f4', lens: ['#ffd23f', '#ff5a1f'] },
    'sp-run':        { frame: '#151515', lens: ['#3ee6c1', '#1c6dff'] },
    'sp-beach':      { frame: '#2bb3a3', lens: ['#2a3a5a', '#0a0f1a'] }
};

let _vaN = 0;

function _shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    const c = v => Math.max(0, Math.min(255, Math.round(v + amt * 255)));
    const r = c(n >> 16), g = c((n >> 8) & 255), b = c(n & 255);
    return '#' + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
}

function _capSvg(p, c) {
    const id = 'va' + (++_vaN);
    const s = p.section;
    const flat = s === 'snapbacks' || s === 'fitted' || p.id === 'ft-flat';
    const low = s === 'dad' || s === 'fivepanel';
    const top = low ? 22 : 15;                    // 3ollou dyal l'ras
    const crown = `M26 60 C26 ${top + 14} 44 ${top} 66 ${top} C90 ${top} 104 ${top + 16} 104 60 Z`;
    const brim = flat
        ? `M30 57 L3 60.5 Q1 64 4 65.5 L34 63.5 Z`
        : `M30 56 C18 56 6 60 3 66 C8 71 24 70 40 63.5 Z`;
    let extra = '';
    if (s === 'trucker') {
        let dots = '';
        for (let y = top + 4; y < 60; y += 5) for (let x = 70 + ((y / 5) % 2) * 2.5; x < 106; x += 5) dots += `<circle cx="${x}" cy="${y}" r="1.25"/>`;
        extra += `<g clip-path="url(#${id}c)"><rect x="68" y="0" width="40" height="62" fill="${c.mesh || c.crown}" opacity=".9"/><g fill="#000" opacity=".35">${dots}</g></g>`;
    }
    if (s === 'sportcap') {
        let holes = '';
        for (let i = 0; i < 5; i++) holes += `<circle cx="${76 + i * 5}" cy="${40 + (i % 2) * 5}" r="1.4"/>`;
        extra += `<g fill="#000" opacity=".35">${holes}</g>`;
    }
    if (s === 'dad') extra += `<path d="M98 54 h7 v5 h-7z" fill="${c.accent}" opacity=".9"/>`;
    if (p.id === 'fp-rope') extra += `<path d="M30 57.5 Q50 54 70 57" fill="none" stroke="${c.accent}" stroke-width="2.2" stroke-dasharray="3 2"/>`;
    if (s === 'fitted' || p.id === 'cp-snap-logo') extra += `<circle cx="17" cy="61.5" r="4" fill="#8d2929"/><circle cx="17" cy="61.5" r="1.6" fill="#fff" opacity=".6"/>`;
    // logo dyal l'9eddam
    const logo = p.id === 'dad-smile'
        ? `<circle cx="47" cy="44" r="7" fill="none" stroke="${c.accent}" stroke-width="1.8"/><path d="M43.5 45.5 q3.5 3.5 7 0" fill="none" stroke="${c.accent}" stroke-width="1.6" stroke-linecap="round"/>`
        : `<text x="47" y="49" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="${(c.logo || "M").length > 2 ? 11 : (c.logo || "M").length > 1 ? 13 : 14}" letter-spacing="-.5" fill="${c.accent}">${c.logo || "M"}</text>${c.patch ? `<circle cx="88" cy="46" r="5.5" fill="${c.patch}" stroke="#000" stroke-opacity=".25"/>` : ""}`;
    return `<svg viewBox="0 0 110 86" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
            <linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${_shade(c.crown, .1)}"/><stop offset=".55" stop-color="${c.crown}"/><stop offset="1" stop-color="${_shade(c.crown, -.22)}"/></linearGradient>
            <linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${_shade(c.brim, .06)}"/><stop offset="1" stop-color="${_shade(c.brim, -.25)}"/></linearGradient>
            <radialGradient id="${id}h" cx=".35" cy=".25" r=".6"><stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
            <clipPath id="${id}c"><path d="${crown}"/></clipPath>
        </defs>
        <ellipse cx="56" cy="78" rx="46" ry="4.5" fill="#000" opacity=".45"/>
        <path d="${crown}" fill="url(#${id}g)"/>
        ${extra}
        <g fill="none" stroke="#000" stroke-opacity=".22" stroke-width="1.2">
            <path d="M66 ${top} C59 ${top + 14} 57 ${top + 30} 58 60"/><path d="M66 ${top} C77 ${top + 14} 83 ${top + 30} 85 60"/>
        </g>
        <path d="${crown}" fill="url(#${id}h)"/>
        ${logo}
        <path d="M26 60 Q65 56 104 60 L104 62 Q65 58.5 26 62 Z" fill="#000" opacity=".25"/>
        ${c.under ? `<path d="${brim}" transform="translate(0 2.4)" fill="${c.under}"/>` : ""}
        <path d="${brim}" fill="url(#${id}b)"/>
        <path d="${brim}" fill="none" stroke="#000" stroke-opacity=".25" stroke-width=".8"/>
        <ellipse cx="66" cy="${top + 0.5}" rx="4.5" ry="2" fill="${_shade(c.crown, -.15)}"/>
    </svg>`;
}

function _lensPath(kind, cx) {
    switch (kind) {
        case 'round':  return `M${cx - 16} 30 a16 16 0 1 0 32 0 a16 16 0 1 0 -32 0`;
        case 'oval':   return `M${cx - 19} 30 a19 10 0 1 0 38 0 a19 10 0 1 0 -38 0`;
        case 'square': return `M${cx - 19} 15 h38 q3 0 3 3 v20 q0 10 -10 10 h-24 q-10 0 -10 -10 v-20 q0 -3 3 -3z`;
        case 'cateye': {
            const d = cx < 60 ? -1 : 1;
            return `M${cx - 18 * d} 20 Q${cx} 14 ${cx + 22 * d} 12 Q${cx + 18 * d} 36 ${cx} 42 Q${cx - 18 * d} 40 ${cx - 18 * d} 20z`;
        }
        case 'heart':  return `M${cx} 46 C${cx - 26} 30 ${cx - 18} 10 ${cx} 22 C${cx + 18} 10 ${cx + 26} 30 ${cx} 46z`;
        default:       return `M${cx - 18} 18 h36 q4 0 4 5 q0 20 -20 20 q-24 0 -24 -20 q0 -5 4 -5z`;
    }
}

function _glassesSvg(p, c, bare) {
    const id = 'va' + (++_vaN);
    const stops = c.lens.map((col, i) => `<stop offset="${i / Math.max(1, c.lens.length - 1)}" stop-color="${col}"/>`).join('');
    const frame = c.frame;
    const frameDark = _shade(frame, -.25);
    let body;
    if (p.section === 'shields' || p.section === 'sport') {
        const wide = p.id === 'sh-goggle';
        const lens = wide
            ? 'M10 14 Q60 6 110 14 Q114 30 104 44 Q60 50 16 44 Q6 30 10 14z'
            : p.section === 'sport'
                ? 'M10 18 Q60 10 110 18 Q108 38 88 42 Q72 44 64 34 Q60 30 56 34 Q48 44 32 42 Q12 38 10 18z'
                : 'M8 16 Q60 4 112 16 Q112 36 92 44 Q74 48 64 36 Q60 32 56 36 Q46 48 28 44 Q8 36 8 16z';
        body = `
            ${wide ? `<path d="M2 26 h8 M110 26 h8" stroke="${frame}" stroke-width="8" stroke-linecap="round"/>` : ''}
            <path d="${lens}" fill="url(#${id}l)"/>
            <path d="${lens}" fill="none" stroke="${frame}" stroke-width="${wide ? 4.5 : 3}"/>
            <path d="M${wide ? 12 : 10} ${wide ? 14 : 17} Q60 ${wide ? 6 : 6} ${wide ? 108 : 110} ${wide ? 14 : 17}" fill="none" stroke="${frame}" stroke-width="${p.section === 'sport' ? 6 : 5}" stroke-linecap="round"/>
            <path d="M22 20 Q40 15 52 16 L30 38 Q20 32 22 20z" fill="#fff" opacity=".28"/>`;
    } else {
        const kind = { 'rt-round': 'round', 'rt-y2k': 'oval', 'rt-square': 'square', 'rt-cateye': 'cateye', 'rt-heart': 'heart' }[p.id] || 'square';
        const L = _lensPath(kind, 36), R = _lensPath(kind, 84);
        const thick = kind === 'round' || kind === 'oval' ? 2.4 : 4.5;
        const pattern = c.tortoise ? `stroke-dasharray="5 3"` : '';
        body = `
            <path d="M3 22 L14 22 M106 22 L117 22" stroke="${frameDark}" stroke-width="3" stroke-linecap="round"/>
            <path d="${L}" fill="url(#${id}l)"/><path d="${R}" fill="url(#${id}l)"/>
            <path d="${L}" fill="none" stroke="${frame}" stroke-width="${thick}"/><path d="${R}" fill="none" stroke="${frame}" stroke-width="${thick}"/>
            ${c.tortoise ? `<path d="${L}" fill="none" stroke="#c98b4a" stroke-width="2" ${pattern}/><path d="${R}" fill="none" stroke="#c98b4a" stroke-width="2" ${pattern}/>` : ''}
            <path d="M${kind === 'oval' ? 55 : 52} 26 Q60 20 ${kind === 'oval' ? 65 : 68} 26" fill="none" stroke="${frame}" stroke-width="${thick}"/>
            <path d="M24 22 Q30 17 38 18 L28 34 Q22 30 24 22z M72 22 Q78 17 86 18 L76 34 Q70 30 72 22z" fill="#fff" opacity=".3"/>`;
    }
    return `<svg viewBox="0 0 120 60" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs><linearGradient id="${id}l" x1="0" y1="0" x2="1" y2="1">${stops}</linearGradient></defs>
        ${bare ? "" : `<ellipse cx="60" cy="55" rx="44" ry="3.5" fill="#000" opacity=".45"/>`}
        ${body}
    </svg>`;
}

function vitrineArt(p) {
    if (p.image) return `<img src="${p.image}" alt="" loading="lazy">`;
    const c = VITRINE_COLORS[p.id];
    const isCap = ['snapbacks', 'fitted', 'dad', 'trucker', 'fivepanel', 'sportcap'].includes(p.section);
    if (isCap) return _capSvg(p, c || { crown: '#151515', brim: '#151515', accent: '#8d2929' });
    return _glassesSvg(p, c || { frame: '#151515', lens: ['#2a2a2a', '#000'] });
}

// =====================================================================
//  CHAKHSIYA LABSA L'PRODUIT (fiche dyal l'produit)
//  wearerSvg(p) -> buste (wjeh m9abel) labes l'casquette ola l'lunettes
// =====================================================================
const CAP_SECTIONS = ['snapbacks', 'fitted', 'dad', 'trucker', 'fivepanel', 'sportcap'];

function _capFront(p, c, id) {
    const s = p.section;
    const flat = s === 'snapbacks' || s === 'fitted';
    const low = s === 'dad' || s === 'fivepanel';
    const top = low ? 40 : 30;
    const dome = `M58 84 C56 ${top + 14} 76 ${top} 100 ${top} C124 ${top} 144 ${top + 14} 142 84 Q100 78 58 84Z`;
    const brim = flat
        ? 'M50 82 Q100 74 150 82 L147 93 Q100 98 53 93Z'
        : 'M54 83 Q100 72 146 83 Q142 99 100 102 Q58 99 54 83Z';
    const under = flat ? 'M53 93 Q100 98 147 93 L146 95 Q100 101 54 95Z' : 'M60 96 Q100 104 140 96 Q120 105 100 105 Q80 105 60 96Z';
    let extra = '';
    if (s === 'trucker') {
        let dots = '';
        for (let y = top + 6; y < 84; y += 5) for (let x = 54; x < 148; x += 5) if (x < 78 || x > 122) dots += `<circle cx="${x + ((y / 5) % 2) * 2.5}" cy="${y}" r="1.2"/>`;
        extra += `<g clip-path="url(#${id}d)"><path d="M54 0 H80 V90 H54Z M120 0 H148 V90 H120Z" fill="${c.mesh || c.crown}"/><g fill="#000" opacity=".3">${dots}</g></g>`;
    }
    if (s === 'sportcap') extra += `<g fill="#000" opacity=".3"><circle cx="72" cy="62" r="1.5"/><circle cx="68" cy="70" r="1.5"/><circle cx="128" cy="62" r="1.5"/><circle cx="132" cy="70" r="1.5"/></g>`;
    if (p.id === 'fp-rope') extra += `<path d="M60 84 Q100 76 140 84" fill="none" stroke="${c.accent}" stroke-width="2.4" stroke-dasharray="3 2"/>`;
    const logo = p.id === 'dad-smile'
        ? `<circle cx="100" cy="64" r="9" fill="none" stroke="${c.accent}" stroke-width="2"/><path d="M95.5 66 q4.5 4.5 9 0" fill="none" stroke="${c.accent}" stroke-width="2" stroke-linecap="round"/><circle cx="97" cy="61" r="1.2" fill="${c.accent}"/><circle cx="103" cy="61" r="1.2" fill="${c.accent}"/>`
        : `<text x="100" y="72" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="${(c.logo || 'M').length > 2 ? 16 : 20}" letter-spacing="-.5" fill="${c.accent}">${c.logo || 'M'}</text>${c.patch ? `<circle cx="68" cy="68" r="6" fill="${c.patch}" stroke="#000" stroke-opacity=".25"/>` : ''}`;
    return `
        <defs>
            <linearGradient id="${id}cg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${_shade(c.crown, -.18)}"/><stop offset=".45" stop-color="${_shade(c.crown, .06)}"/><stop offset="1" stop-color="${_shade(c.crown, -.22)}"/></linearGradient>
            <linearGradient id="${id}bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${_shade(c.brim, .08)}"/><stop offset="1" stop-color="${_shade(c.brim, -.2)}"/></linearGradient>
            <clipPath id="${id}d"><path d="${dome}"/></clipPath>
        </defs>
        <path d="${dome}" fill="url(#${id}cg)"/>
        ${extra}
        <g fill="none" stroke="#000" stroke-opacity=".18" stroke-width="1.2"><path d="M100 ${top} V82"/><path d="M100 ${top} C84 ${top + 10} 76 ${top + 26} 74 82"/><path d="M100 ${top} C116 ${top + 10} 124 ${top + 26} 126 82"/></g>
        ${logo}
        <ellipse cx="100" cy="${top + 1}" rx="5" ry="2.2" fill="${_shade(c.crown, -.2)}"/>
        <path d="${under}" fill="${c.under || _shade(c.brim, -.45)}"/>
        <path d="${brim}" fill="url(#${id}bg)"/>
        ${s === 'fitted' || p.id === 'cp-snap-logo' ? '<circle cx="124" cy="86" r="4" fill="#8d2929"/>' : ''}`;
}

function wearerSvg(p) {
    const id = 'wr' + (++_vaN);
    const isCap = CAP_SECTIONS.includes(p.section);
    const c = VITRINE_COLORS[p.id] || (isCap ? { crown: '#151515', brim: '#151515', accent: '#8d2929' } : { frame: '#151515', lens: ['#2a2a2a', '#000'] });
    const skin = '#c68a5e', skinD = '#a86d45';
    let product = '';
    if (isCap) product = `<g transform="translate(0 -9)">${_capFront(p, c, id)}</g>`;
    else {
        const g = _glassesSvg(p, c, true).replace('<svg ', '<svg x="54" y="76" width="92" height="46" ');
        product = g;
    }
    return `<svg class="wearer" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${(typeof pName === 'function' ? pName(p) : p.name).replace(/"/g, '&quot;')}">
        <defs>
            <linearGradient id="${id}hd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a2a2e"/><stop offset=".5" stop-color="#1c1c20"/><stop offset="1" stop-color="#111114"/></linearGradient>
            <radialGradient id="${id}sk" cx=".42" cy=".38" r=".7"><stop offset="0" stop-color="#d79b6d"/><stop offset="1" stop-color="${skinD}"/></radialGradient>
        </defs>
        <ellipse cx="100" cy="196" rx="70" ry="5" fill="#000" opacity=".12"/>
        <!-- ktaf w hoodie -->
        <path d="M30 200 Q32 160 62 152 Q80 147 100 147 Q120 147 138 152 Q168 160 170 200Z" fill="url(#${id}hd)"/>
        <path d="M78 150 Q100 170 122 150" fill="none" stroke="#0b0b0d" stroke-width="6" stroke-linecap="round"/>
        <path d="M86 160 L84 190 M114 160 L116 190" stroke="#8d2929" stroke-width="1.4" opacity=".8"/>
        <!-- 3n9 -->
        <path d="M86 128 L114 128 L114 150 Q100 158 86 150Z" fill="${skinD}"/>
        <!-- wednin -->
        <ellipse cx="63" cy="102" rx="6" ry="10" fill="${skinD}"/><ellipse cx="137" cy="102" rx="6" ry="10" fill="${skinD}"/>
        <!-- ras -->
        <ellipse cx="100" cy="98" rx="37" ry="45" fill="url(#${id}sk)"/>
        ${isCap ? '' : '<path d="M63 92 Q60 52 100 50 Q140 52 137 92 Q134 70 118 64 Q100 72 82 64 Q66 70 63 92Z" fill="#1a1410"/>'}
        <!-- wjeh -->
        <path d="M82 92 q7 -4 13 0 M105 92 q6 -4 13 0" fill="none" stroke="#2a1a10" stroke-width="2.4" stroke-linecap="round"/>
        <ellipse cx="88" cy="100" rx="3.2" ry="3.6" fill="#1a120c"/><ellipse cx="112" cy="100" rx="3.2" ry="3.6" fill="#1a120c"/>
        <circle cx="89" cy="99" r="1" fill="#fff" opacity=".8"/><circle cx="113" cy="99" r="1" fill="#fff" opacity=".8"/>
        <path d="M100 104 Q97 114 101 116" fill="none" stroke="${skinD}" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M90 125 Q100 131 110 125" fill="none" stroke="#7a3f2a" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M72 118 Q78 138 100 143 Q122 138 128 118 Q122 134 100 137 Q78 134 72 118Z" fill="#1a1410" opacity=".35"/>
        ${product}
    </svg>`;
}

// rsem dima (bla tswira), bach les carrés, showroom w les miniatures ykounou kifkif
function vitrineDrawing(p) { return vitrineArt(Object.assign({}, p, { image: null })); }
