/**
 * Stacked Stack — Procedural Vector Graphics Library
 * Pure inline SVG generators using currentColor so every motif renders
 * cleanly on both the continuous electric cobalt canvas (#0101F9) and the
 * alternate archival paper canvas (#F4F4F6).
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
export function createBarcodeSVG(seed, { width = 132, height = 26, bars = 40 } = {}) {
  const rand = makeRng(seed);
  let x = 2;
  const rects = [];
  const totalUnitBudget = width - 4;

  rects.push(`<rect x="${x}" y="0" width="2" height="${height}" />`);
  x += 4;

  for (let i = 0; i < bars && x < totalUnitBudget - 6; i += 1) {
    const w = rand() > 0.72 ? 3 : rand() > 0.36 ? 2 : 1;
    const gap = rand() > 0.68 ? 3 : rand() > 0.32 ? 2 : 1.2;
    if (x + w > totalUnitBudget - 4) break;
    rects.push(`<rect x="${x.toFixed(1)}" y="0" width="${w}" height="${height}" />`);
    x += w + gap;
  }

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
    <circle cx="14" cy="14" r="4.2" fill="var(--bg-page, #0101F9)" stroke="currentColor" stroke-width="1"/>
    <line x1="14" y1="0.5" x2="14" y2="27.5" stroke-width="0.9"/>
    <line x1="0.5" y1="14" x2="27.5" y2="14" stroke-width="0.9"/>
  </svg>`;
}

/**
 * Ref 3 — Minimalist wireframe globe icon
 */
export function createWireframeGlobeSVG(size = 26) {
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
 * Ref 1 — Fine isometric mechanical detail wireframe along upper-right margin
 */
export function createHeroIsometricSVG() {
  return `<svg viewBox="0 0 640 820" width="100%" height="100%" preserveAspectRatio="xMaxYMin slice" fill="none" stroke="currentColor" stroke-width="1.1" aria-hidden="true">
    <g stroke-linejoin="round" stroke-linecap="round">
      <path d="M180 185 L430 40 L560 115"/>
      <path d="M290 122 L290 780"/>
      <path d="M318 106 L318 764"/>
      <path d="M430 40 L430 700"/>
      <path d="M482 70 L482 720"/>
      <path d="M242 222 L242 800"/>
      <path d="M262 210 L262 790"/>
      <path d="M196 196 L354 287 L354 810"/>
      <path d="M196 196 L196 760"/>
      <path d="M354 287 L560 168"/>
      <line x1="406" y1="110" x2="406" y2="740" stroke-width="1.4"/>
      <line x1="418" y1="110" x2="418" y2="740" stroke-width="1.4"/>
      <ellipse cx="412" cy="252" rx="14" ry="7"/>
      <ellipse cx="412" cy="264" rx="14" ry="7"/>
      <ellipse cx="412" cy="276" rx="14" ry="7"/>
      <ellipse cx="412" cy="288" rx="14" ry="7"/>
      <ellipse cx="412" cy="300" rx="14" ry="7"/>
      <ellipse cx="412" cy="312" rx="14" ry="7"/>
      <ellipse cx="412" cy="324" rx="14" ry="7"/>
      <ellipse cx="412" cy="340" rx="22" ry="11" stroke-width="1.3"/>
      <path d="M390 340 L390 364 A22 11 0 0 0 434 364 L434 340"/>
      <path d="M434 334 L498 370 L498 430 L470 414 L470 382 L432 360"/>
      <circle cx="484" cy="404" r="5"/>
      <circle cx="386" cy="356" r="5"/>
      <ellipse cx="412" cy="512" rx="14" ry="7"/>
      <ellipse cx="412" cy="524" rx="14" ry="7"/>
      <ellipse cx="412" cy="536" rx="14" ry="7"/>
      <ellipse cx="412" cy="548" rx="14" ry="7"/>
      <ellipse cx="412" cy="560" rx="14" ry="7"/>
      <ellipse cx="412" cy="572" rx="14" ry="7"/>
      <ellipse cx="412" cy="584" rx="14" ry="7"/>
      <ellipse cx="412" cy="600" rx="22" ry="11" stroke-width="1.3"/>
      <path d="M390 600 L390 624 A22 11 0 0 0 434 624 L434 600"/>
      <path d="M434 594 L498 630 L498 690 L470 674 L470 642 L432 620"/>
      <circle cx="484" cy="664" r="5"/>
      <circle cx="386" cy="616" r="5"/>
      <line x1="120" y1="220" x2="170" y2="192" stroke-dasharray="3 5" stroke-opacity="0.55"/>
      <line x1="560" y1="115" x2="620" y2="80" stroke-dasharray="3 5" stroke-opacity="0.55"/>
    </g>
  </svg>`;
}

function buildDotCluster(startX, startY, cols, rows, step, baseR, seed) {
  const rand = makeRng(seed);
  const parts = [];
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      if (rand() <= 0.22) continue;
      const rad = (baseR * (0.45 + rand() * 0.72)).toFixed(2);
      parts.push(`<circle cx="${(startX + c * step).toFixed(1)}" cy="${(startY + r * step).toFixed(1)}" r="${rad}" fill="currentColor"/>`);
    }
  }
  return parts.join('');
}

function buildRingColumn(x, y, count, gap, r = 3.0, fillEvery = 0) {
  const parts = [];
  for (let i = 0; i < count; i += 1) {
    const cy = y + i * gap;
    if (fillEvery && i % fillEvery === 1) {
      parts.push(`<circle cx="${x}" cy="${cy}" r="${r}" fill="currentColor"/>`);
    } else {
      parts.push(`<circle cx="${x}" cy="${cy}" r="${r}" fill="none" stroke="currentColor" stroke-width="1"/>`);
    }
  }
  return parts.join('');
}

/**
 * Ref 5 — Compact right-column spatial geometric composition inside .opening-spatial
 * Carefully separated from corner coordinate tokens so zero overlap occurs.
 */
export function createOpeningSpatialSVG() {
  const clusterA = buildDotCluster(185, 30, 14, 5, 7, 2.0, 'open-cluster-a');
  const clusterB = buildDotCluster(44, 108, 10, 4, 6.8, 1.85, 'open-cluster-b');
  const ringsMid = buildRingColumn(354, 48, 5, 14, 2.6, 3);
  const ringsLeft = buildRingColumn(24, 58, 4, 13, 2.4);

  return `<svg class="opening-spatial__svg" viewBox="0 0 560 230" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <filter id="openOpticalBlur" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="5.5"/>
      </filter>
    </defs>

    <!-- Subtle optical blur accents (Ref 5) -->
    <g opacity="0.28" filter="url(#openOpticalBlur)">
      <ellipse cx="268" cy="116" rx="34" ry="18" fill="currentColor"/>
      <circle cx="430" cy="126" r="20" fill="currentColor"/>
    </g>

    <!-- Sparse dot-matrix clusters -->
    <g opacity="0.72">${clusterA}</g>
    <g opacity="0.58">${clusterB}</g>

    <!-- Hollow ring columns -->
    <g opacity="0.58">${ringsLeft}</g>
    <g opacity="0.62">${ringsMid}</g>

    <!-- Crisp geometric arc / crescent pairs (Ref 5) -->
    <g fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.82">
      <path d="M164 102 A22 22 0 0 0 164 146"/>
      <path d="M184 102 A22 22 0 0 1 184 146"/>
      <path d="M204 102 A22 22 0 0 0 204 146"/>
      <circle cx="192" cy="160" r="6.5" fill="currentColor" stroke="none"/>
    </g>

    <!-- Phase-circle progression sequence (Ref 5) -->
    <g transform="translate(262, 134)" opacity="0.9">
      <circle cx="0" cy="0" r="8" fill="none" stroke="currentColor" stroke-width="1.2"/>
      <path d="M24 -8 A8 8 0 0 1 24 8 Z" fill="currentColor"/>
      <circle cx="48" cy="0" r="8" fill="currentColor"/>
      <circle cx="72" cy="0" r="8" fill="none" stroke="currentColor" stroke-width="1.2"/>
      <rect x="94" y="-9" width="3.5" height="18" fill="currentColor"/>
      <path d="M118 8 A8 8 0 0 0 134 8 Z" fill="currentColor"/>
      <path d="M144 8 A8 8 0 0 0 160 8 Z" fill="currentColor"/>
      <circle cx="182" cy="0" r="8" fill="currentColor" opacity="0.65"/>
    </g>

    <!-- Horizontal dotted coordinate line -->
    <g opacity="0.58" fill="currentColor">
      <circle cx="282" cy="176" r="1.6"/><circle cx="292" cy="176" r="1.6"/><circle cx="302" cy="176" r="1.6"/>
      <circle cx="312" cy="176" r="1.6"/><circle cx="322" cy="176" r="1.6"/><circle cx="332" cy="176" r="1.6"/>
      <circle cx="342" cy="176" r="1.6"/><circle cx="352" cy="176" r="1.6"/><circle cx="362" cy="176" r="1.6"/>
    </g>

    <!-- Single crisp punctuation ring -->
    <circle cx="496" cy="128" r="11" fill="currentColor" opacity="0.9"/>
    <circle cx="122" cy="56" r="5" fill="none" stroke="currentColor" stroke-width="1.1" opacity="0.62"/>
  </svg>`;
}

/**
 * Ref 4 — Continuous tall reverse-side print bleed sheet behind entire document
 * Mirrors select headers horizontally, places faint orbital spheres, crosshairs,
 * circular stamp rings, and sparse geometric rhythm marks from top to footer.
 */
export function createBacksideBleedSVG() {
  const marginDots = buildDotCluster(44, 1780, 14, 5, 11, 2.2, 'bleed-footer-dots');
  const midDots = buildDotCluster(1210, 1120, 12, 6, 11, 2.2, 'bleed-mid-dots');

  return `<svg viewBox="0 0 1440 2400" preserveAspectRatio="xMidYMin slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <path id="stampCirclePath" d="M 220,1680 m -92,0 a 92,92 0 1,1 184,0 a 92,92 0 1,1 -184,0"/>
    </defs>

    <!-- Continuous datum hairlines & drafting boxes -->
    <g class="bleed-hairline">
      <line x1="80" y1="360" x2="1360" y2="360"/>
      <line x1="480" y1="40" x2="480" y2="2360"/>
      <line x1="960" y1="80" x2="960" y2="2340"/>
      <rect x="480" y="540" width="290" height="240"/>
      <rect x="140" y="980" width="280" height="230"/>
      <rect x="820" y="1380" width="330" height="260"/>
      <rect x="480" y="1960" width="260" height="190"/>
    </g>

    <g class="bleed-hairline-dashed">
      <line x1="60" y1="1180" x2="1380" y2="1180"/>
      <line x1="720" y1="20" x2="720" y2="2380"/>
      <circle cx="1180" cy="640" r="144"/>
      <circle cx="1180" cy="640" r="98"/>
      <ellipse cx="1180" cy="640" rx="144" ry="44"/>
      <ellipse cx="1180" cy="640" rx="52" ry="144"/>
    </g>

    <!-- Large registration '+' crosses (Ref 4) -->
    <g class="bleed-hairline" stroke-width="1.3">
      <path d="M260 280 v56 M232 308 h56"/>
      <path d="M1220 960 v56 M1192 988 h56"/>
      <path d="M680 1760 v64 M648 1792 h64"/>
      <path d="M1280 2080 v52 M1254 2106 h52"/>
    </g>

    <!-- Reversed / mirrored ghost typography evoking reverse-side ink bleed -->
    <g class="bleed-mirror">
      <text x="1160" y="470" font-size="108" class="bleed-ghost-word" text-anchor="end">STACKED</text>
    </g>
    <g class="bleed-mirror">
      <text x="380" y="1480" font-size="116" class="bleed-ghost-word" text-anchor="start">SHEET 04</text>
    </g>
    <g class="bleed-mirror">
      <text x="1320" y="2140" font-size="92" class="bleed-ghost-word" text-anchor="end">ARCHIVE</text>
    </g>

    <!-- Faint ghosted technical micro-labels -->
    <text x="116" y="384" font-size="12" class="bleed-mono">FIELD REPORT // REVERSE IMPRESSION 04</text>
    <text x="980" y="1410" font-size="12" class="bleed-mono">SPECIFICATION  LOT 96024  [INTERNAL]</text>
    <text x="160" y="1010" font-size="12" class="bleed-mono">DATUM — 01 / 06</text>

    <!-- Faint editorial serif numeral motif (Ref 4) -->
    <text x="860" y="880" font-size="190" font-family="Georgia, serif" fill="currentColor" opacity="0.52">04</text>

    <!-- Circular stamp ring (Ref 4) -->
    <g class="bleed-hairline">
      <circle cx="220" cy="1680" r="108"/>
      <circle cx="220" cy="1680" r="64"/>
      <line x1="120" y1="1580" x2="320" y2="1780"/>
      <line x1="320" y1="1580" x2="120" y2="1780"/>
    </g>
    <text font-size="11" class="bleed-mono">
      <textPath href="#stampCirclePath" startOffset="0%">STACKED STACK • VISUAL ARCHIVE • SEOUL • PRINT SYSTEM •</textPath>
    </text>

    <!-- Sparse Ref 5 dot clusters echoed faintly along lower margins -->
    <g opacity="0.65">${midDots}</g>
    <g opacity="0.65">${marginDots}</g>

    <!-- Vertical rotated micro tag -->
    <text x="812" y="1080" font-size="11" class="bleed-mono" transform="rotate(90 812 1080)">INDEX — REVERSE SIDE // VER. 2026</text>
  </svg>`;
}
