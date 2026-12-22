/**
 * Stacked Stack — Procedural Vector Graphics Library
 * Pure inline SVG generators for:
 *   - Ref 1: Fine white isometric technical wireframe accent
 *   - Ref 3: Deterministic Code-128 style barcodes, registration targets, wireframe globe
 *   - Ref 4: Translucent backside / reverse-side mirrored print bleed sheet
 *   - Ref 5: Scattered geometric arcs, phase circles, halftone dot matrices, optical blur dots
 */

function hashString(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function makeRng(seedStr) {
  let state = hashString(String(seedStr)) || 1234567;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

/**
 * Ref 3 — Deterministic industrial barcode SVG
 */
export function createBarcodeSVG(seed, { width = 132, height = 28, bars = 42 } = {}) {
  const rand = makeRng(seed);
  let x = 2;
  const rects = [];
  const totalUnitBudget = width - 4;

  // Quiet start guard
  rects.push(`<rect x="${x}" y="0" width="2" height="${height}" />`);
  x += 4;

  for (let i = 0; i < bars && x < totalUnitBudget - 6; i += 1) {
    const w = rand() > 0.72 ? 3 : rand() > 0.36 ? 2 : 1;
    const gap = rand() > 0.68 ? 3 : rand() > 0.32 ? 2 : 1.2;
    if (x + w > totalUnitBudget - 4) break;
    rects.push(`<rect x="${x.toFixed(1)}" y="0" width="${w}" height="${height}" />`);
    x += w + gap;
  }

  // Quiet end guard
  rects.push(`<rect x="${(width - 4).toFixed(1)}" y="0" width="2" height="${height}" />`);

  return `<svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" fill="currentColor" aria-hidden="true">${rects.join('')}</svg>`;
}

/**
 * Ref 3 — Quartered circular registration target mark
 */
export function createRegistrationTargetSVG(size = 24) {
  return `<svg viewBox="0 0 28 28" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.25" aria-hidden="true">
    <circle cx="14" cy="14" r="10.5"/>
    <circle cx="14" cy="14" r="4.5"/>
    <path d="M14 14 L14 3.5 A10.5 10.5 0 0 1 24.5 14 Z" fill="currentColor" stroke="none"/>
    <path d="M14 14 L14 24.5 A10.5 10.5 0 0 1 3.5 14 Z" fill="currentColor" stroke="none"/>
    <circle cx="14" cy="14" r="4.2" fill="var(--bg-sheet, #FFFFFF)" stroke="currentColor" stroke-width="1"/>
    <line x1="14" y1="0.5" x2="14" y2="27.5" stroke-width="0.9"/>
    <line x1="0.5" y1="14" x2="27.5" y2="14" stroke-width="0.9"/>
  </svg>`;
}

/**
 * Ref 3 — Minimalist wireframe globe icon
 */
export function createWireframeGlobeSVG(size = 28) {
  return `<svg viewBox="0 0 32 32" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true">
    <circle cx="16" cy="16" r="13"/>
    <ellipse cx="16" cy="16" rx="5.5" ry="13"/>
    <ellipse cx="16" cy="16" rx="10" ry="13"/>
    <line x1="3" y1="16" x2="29" y2="16"/>
    <line x1="4.8" y1="10" x2="27.2" y2="10"/>
    <line x1="4.8" y1="22" x2="27.2" y2="22"/>
  </svg>`;
}

/**
 * Ref 1 — Fine white isometric mechanical detail schematic for the Hero right edge
 */
export function createHeroIsometricSVG() {
  return `<svg viewBox="0 0 640 760" width="100%" height="100%" preserveAspectRatio="xMaxYMid slice" fill="none" stroke="rgba(255,255,255,0.48)" stroke-width="1.15" aria-hidden="true">
    <!-- Vertical intersecting structural plates (echoing Ref 1) -->
    <g stroke-linejoin="round" stroke-linecap="round">
      <path d="M180 185 L430 40 L560 115"/>
      <path d="M290 122 L290 710"/>
      <path d="M318 106 L318 694"/>
      <path d="M430 40 L430 628"/>
      <path d="M482 70 L482 658"/>
      <path d="M242 222 L242 740"/>
      <path d="M262 210 L262 732"/>

      <!-- Left angled flange -->
      <path d="M196 196 L354 287 L354 745"/>
      <path d="M196 196 L196 710"/>
      <path d="M354 287 L560 168"/>

      <!-- Central vertical threaded rod + spring brackets -->
      <line x1="406" y1="110" x2="406" y2="660" stroke-width="1.5"/>
      <line x1="418" y1="110" x2="418" y2="660" stroke-width="1.5"/>

      <!-- Upper coiled clamp assembly -->
      <ellipse cx="412" cy="252" rx="14" ry="7"/>
      <ellipse cx="412" cy="264" rx="14" ry="7"/>
      <ellipse cx="412" cy="276" rx="14" ry="7"/>
      <ellipse cx="412" cy="288" rx="14" ry="7"/>
      <ellipse cx="412" cy="300" rx="14" ry="7"/>
      <ellipse cx="412" cy="312" rx="14" ry="7"/>
      <ellipse cx="412" cy="324" rx="14" ry="7"/>
      <ellipse cx="412" cy="340" rx="22" ry="11" stroke-width="1.4"/>
      <path d="M390 340 L390 364 A22 11 0 0 0 434 364 L434 340"/>
      <!-- Bracket wing & bolts -->
      <path d="M434 334 L498 370 L498 430 L470 414 L470 382 L432 360"/>
      <circle cx="484" cy="404" r="5"/>
      <circle cx="386" cy="356" r="5"/>

      <!-- Lower coiled clamp assembly -->
      <ellipse cx="412" cy="492" rx="14" ry="7"/>
      <ellipse cx="412" cy="504" rx="14" ry="7"/>
      <ellipse cx="412" cy="516" rx="14" ry="7"/>
      <ellipse cx="412" cy="528" rx="14" ry="7"/>
      <ellipse cx="412" cy="540" rx="14" ry="7"/>
      <ellipse cx="412" cy="552" rx="14" ry="7"/>
      <ellipse cx="412" cy="564" rx="14" ry="7"/>
      <ellipse cx="412" cy="580" rx="22" ry="11" stroke-width="1.4"/>
      <path d="M390 580 L390 604 A22 11 0 0 0 434 604 L434 580"/>
      <path d="M434 574 L498 610 L498 670 L470 654 L470 622 L432 600"/>
      <circle cx="484" cy="644" r="5"/>
      <circle cx="386" cy="596" r="5"/>

      <!-- Subtle outer coordinate guides -->
      <line x1="120" y1="220" x2="170" y2="192" stroke-dasharray="3 5" stroke-opacity="0.5"/>
      <line x1="560" y1="115" x2="620" y2="80" stroke-dasharray="3 5" stroke-opacity="0.5"/>
    </g>
  </svg>`;
}

/**
 * Helper: Build a crisp rectangular halftone dot matrix cluster (Ref 5)
 */
function buildDotCluster(startX, startY, cols, rows, step, baseR, seed) {
  const rand = makeRng(seed);
  const parts = [];
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const keep = rand() > 0.22;
      if (!keep) continue;
      const rad = (baseR * (0.45 + rand() * 0.72)).toFixed(2);
      parts.push(`<circle cx="${(startX + c * step).toFixed(1)}" cy="${(startY + r * step).toFixed(1)}" r="${rad}" fill="#FFFFFF"/>`);
    }
  }
  return parts.join('');
}

/**
 * Helper: Build a vertical hollow ring column (Ref 5)
 */
function buildRingColumn(x, y, count, gap, r = 3.2, fillEvery = 0) {
  const parts = [];
  for (let i = 0; i < count; i += 1) {
    const cy = y + i * gap;
    if (fillEvery && i % fillEvery === 1) {
      parts.push(`<circle cx="${x}" cy="${cy}" r="${r}" fill="#FFFFFF"/>`);
    } else {
      parts.push(`<circle cx="${x}" cy="${cy}" r="${r}" fill="none" stroke="#FFFFFF" stroke-width="1"/>`);
    }
  }
  return parts.join('');
}

/**
 * Ref 5 — Scattered geometric shapes, arcs, phase circles, dot matrices,
 * hollow ring columns & softly blurred optical accents for the Hero Canvas
 */
export function createHeroScatteredGraphicsSVG() {
  const clusterA = buildDotCluster(880, 50, 15, 6, 7, 2.2, 'hero-cluster-a');
  const clusterB = buildDotCluster(1120, 540, 14, 6, 7.5, 2.2, 'hero-cluster-b');
  const ringsLeft = buildRingColumn(42, 68, 4, 18, 3.0);
  const ringsMid = buildRingColumn(822, 198, 5, 16, 3.0);
  const ringsRight = buildRingColumn(1386, 148, 5, 18, 3.2, 3);

  return `<svg class="hero-graphics__svg" viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <filter id="opticalBlur" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="7"/>
      </filter>
    </defs>

    <!-- Soft optical blurred accents (Ref 5) -->
    <g opacity="0.38" filter="url(#opticalBlur)">
      <ellipse cx="980" cy="145" rx="28" ry="18" fill="#DDE6FF"/>
      <ellipse cx="1220" cy="452" rx="44" ry="24" fill="#FFFFFF"/>
      <circle cx="910" cy="520" r="18" fill="#DDE6FF"/>
    </g>

    <!-- Sparse dot-matrix clusters (positioned in open right field) -->
    <g opacity="0.68">${clusterA}</g>
    <g opacity="0.60">${clusterB}</g>

    <!-- Hollow ring columns -->
    <g opacity="0.52">${ringsLeft}</g>
    <g opacity="0.52">${ringsMid}</g>
    <g opacity="0.64">${ringsRight}</g>

    <!-- Crisp geometric arc / crescent pairs (Ref 5) -->
    <g fill="none" stroke="rgba(255,255,255,0.72)" stroke-width="1.25">
      <path d="M982 268 A28 28 0 0 0 982 324"/>
      <path d="M1006 268 A28 28 0 0 1 1006 324"/>
      <path d="M1032 268 A28 28 0 0 0 1032 324"/>
      <circle cx="1018" cy="342" r="9" fill="#FFFFFF" stroke="none"/>
    </g>

    <!-- Phase-circle progression sequence (Ref 5) -->
    <g transform="translate(868, 396)" opacity="0.88">
      <circle cx="0" cy="0" r="10" fill="none" stroke="#FFFFFF" stroke-width="1.2"/>
      <path d="M30 -10 A10 10 0 0 1 30 10 Z" fill="#FFFFFF"/>
      <path d="M56 -10 A10 10 0 0 1 56 10 L56 -10 Z" fill="#FFFFFF"/>
      <circle cx="84" cy="0" r="10" fill="#FFFFFF"/>
      <circle cx="114" cy="0" r="10" fill="none" stroke="#FFFFFF" stroke-width="1.2"/>
      <circle cx="144" cy="0" r="10" fill="#DDE6FF"/>
      <rect x="168" y="-11" width="4" height="22" fill="#FFFFFF"/>
      <path d="M196 10 A10 10 0 0 0 216 10 Z" fill="#FFFFFF"/>
      <path d="M228 10 A10 10 0 0 0 248 10 Z" fill="#FFFFFF"/>
    </g>

    <!-- Horizontal dotted coordinate lines -->
    <g opacity="0.58" fill="#FFFFFF">
      <circle cx="890" cy="216" r="1.8"/><circle cx="900" cy="216" r="1.8"/><circle cx="910" cy="216" r="1.8"/>
      <circle cx="920" cy="216" r="1.8"/><circle cx="930" cy="216" r="1.8"/><circle cx="940" cy="216" r="1.8"/>
      <circle cx="950" cy="216" r="1.8"/><circle cx="960" cy="216" r="1.8"/>
      <circle cx="1010" cy="618" r="2"/><circle cx="1022" cy="618" r="2"/><circle cx="1034" cy="618" r="2"/>
      <circle cx="1046" cy="618" r="2"/><circle cx="1058" cy="618" r="2"/><circle cx="1070" cy="618" r="2"/>
    </g>

    <!-- Discrete geometric punctuation dots -->
    <circle cx="790" cy="118" r="3" fill="#FFFFFF" opacity="0.68"/>
    <circle cx="1298" cy="296" r="13" fill="#FFFFFF" opacity="0.88"/>
    <circle cx="826" cy="624" r="10" fill="none" stroke="#FFFFFF" stroke-width="1.2" opacity="0.65"/>
  </svg>`;
}

/**
 * Ref 5 — Compact horizontal spatial geometric motif interlude band
 */
export function createInterludeMotifSVG() {
  const clusterL = buildDotCluster(32, 26, 16, 4, 8, 2.0, 'interlude-l');
  const clusterR = buildDotCluster(1120, 22, 18, 5, 8, 2.0, 'interlude-r');

  return `<svg class="spatial-interlude__svg" viewBox="0 0 1320 110" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <g fill="currentColor" opacity="0.58">${clusterL.replace(/#FFFFFF/g, 'currentColor')}</g>
    <g fill="currentColor" opacity="0.58">${clusterR.replace(/#FFFFFF/g, 'currentColor')}</g>

    <!-- Center phase-circle & arc rhythm -->
    <g transform="translate(390, 55)" fill="currentColor">
      <path d="M-90 -18 A18 18 0 0 0 -90 18" fill="none" stroke="currentColor" stroke-width="1.2"/>
      <path d="M-66 -18 A18 18 0 0 1 -66 18" fill="none" stroke="currentColor" stroke-width="1.2"/>
      <circle cx="0" cy="0" r="8" fill="none" stroke="currentColor" stroke-width="1.2"/>
      <path d="M26 -8 A8 8 0 0 1 26 8 Z"/>
      <circle cx="54" cy="0" r="8"/>
      <circle cx="82" cy="0" r="8" fill="none" stroke="currentColor" stroke-width="1.2"/>
      <rect x="108" y="-9" width="3" height="18"/>
      <line x1="138" y1="0" x2="290" y2="0" stroke="currentColor" stroke-width="1" stroke-dasharray="2 6"/>
      <circle cx="326" cy="0" r="10" fill="var(--cobalt, #0101F9)"/>
      <circle cx="364" cy="0" r="6" fill="none" stroke="currentColor" stroke-width="1.2"/>
      <path d="M396 10 A10 10 0 0 1 416 10 Z"/>
      <path d="M428 10 A10 10 0 0 1 448 10 Z"/>
      <path d="M460 10 A10 10 0 0 1 480 10 Z"/>
    </g>

    <!-- Minimal coordinate typography -->
    <text x="200" y="96" font-family="IBM Plex Mono, monospace" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.62">23 00  //  04—06</text>
    <text x="970" y="22" font-family="IBM Plex Mono, monospace" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.62">ARCHIVE  SEQ. 02</text>
  </svg>`;
}

/**
 * Ref 4 — Translucent backside / reverse-side print bleed layer behind Catalog sheet
 * Mirrors select headers horizontally, places faint orbital spheres, crosshairs,
 * circular stamp text, and ghosted specification boxes evoking thin vellum paper.
 */
export function createBacksideBleedSVG() {
  return `<svg viewBox="0 0 1440 1600" preserveAspectRatio="xMidYMin slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <path id="stampCirclePath" d="M 220,1260 m -92,0 a 92,92 0 1,1 184,0 a 92,92 0 1,1 -184,0"/>
    </defs>

    <!-- Architectural datum crosshairs & faint grid boxes -->
    <g class="bleed-hairline">
      <line x1="120" y1="240" x2="1320" y2="240"/>
      <line x1="480" y1="80" x2="480" y2="1500"/>
      <line x1="960" y1="120" x2="960" y2="1460"/>
      <rect x="480" y="340" width="280" height="240"/>
      <rect x="180" y="690" width="260" height="210"/>
      <rect x="820" y="960" width="320" height="240"/>
    </g>

    <g class="bleed-hairline-dashed">
      <line x1="80" y1="820" x2="1360" y2="820"/>
      <line x1="720" y1="60" x2="720" y2="1560"/>
      <circle cx="1160" cy="420" r="140"/>
      <circle cx="1160" cy="420" r="98"/>
      <ellipse cx="1160" cy="420" rx="140" ry="44"/>
      <ellipse cx="1160" cy="420" rx="52" ry="140"/>
    </g>

    <!-- Large registration '+' crosses (Ref 4) -->
    <g class="bleed-hairline" stroke-width="1.3">
      <path d="M290 190 v56 M262 218 h56"/>
      <path d="M1200 710 v56 M1172 738 h56"/>
      <path d="M680 1320 v64 M648 1352 h64"/>
      <path d="M1260 1280 v48 M1236 1304 h48"/>
    </g>

    <!-- Reversed / mirrored ghost typography evoking reverse-side ink bleed -->
    <g class="bleed-mirror">
      <text x="1180" y="210" font-size="96" class="bleed-ghost-word" text-anchor="end">STACKED</text>
    </g>
    <g class="bleed-mirror">
      <text x="410" y="1090" font-size="112" class="bleed-ghost-word" text-anchor="start">SHEET 04</text>
    </g>
    <g class="bleed-mirror">
      <text x="1310" y="1430" font-size="78" class="bleed-ghost-word" text-anchor="end">ARCHIVE</text>
    </g>

    <!-- Faint ghosted technical micro-labels -->
    <text x="128" y="264" font-size="12" class="bleed-mono">FIELD REPORT // REVERSE IMPRESSION 04</text>
    <text x="980" y="990" font-size="12" class="bleed-mono">SPECIFICATION  LOT 96024  [INTERNAL]</text>
    <text x="196" y="720" font-size="11" class="bleed-mono">DATUM — 01 / 06</text>

    <!-- Mirrored large serif-like numeral motif reminiscent of Ref 4 -->
    <text x="860" y="640" font-size="180" font-family="Georgia, serif" fill="currentColor" opacity="0.55">04</text>

    <!-- Circular stamp ring (Ref 4 bottom-left) -->
    <g class="bleed-hairline">
      <circle cx="220" cy="1260" r="108"/>
      <circle cx="220" cy="1260" r="64"/>
      <line x1="120" y1="1160" x2="320" y2="1360"/>
      <line x1="320" y1="1160" x2="120" y2="1360"/>
    </g>
    <text font-size="11" class="bleed-mono">
      <textPath href="#stampCirclePath" startOffset="0%">STACKED STACK • VISUAL ARCHIVE • SEOUL • PRINT SYSTEM •</textPath>
    </text>

    <!-- Vertical rotated micro tag -->
    <text x="812" y="780" font-size="10" class="bleed-mono" transform="rotate(90 812 780)">INDEX — REVERSE SIDE // VER. 2026</text>
  </svg>`;
}
