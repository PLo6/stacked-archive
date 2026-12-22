/**
 * Stacked Stack — Procedural Vector Graphics Library
 * Full-viewport distributed geometric motifs (Ref 5) + isometric technical
 * schematic (Ref 1) + full-height reverse-side ink bleed (Ref 4) + barcodes (Ref 3).
 * Uses currentColor so every layer adapts across COBALT and PAPER modes.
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

function buildDotCluster(startX, startY, cols, rows, step, baseR, seed) {
  const rand = makeRng(seed);
  const parts = [];
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      if (rand() <= 0.24) continue;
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
 * Ref 1 — Balanced isometric architectural linework spanning both upper-right
 * and lower-left diagonals across the entire viewport (1440×900).
 */
export function createFullCanvasIsometricSVG() {
  return `<svg viewBox="0 0 1440 900" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" stroke-width="1.05" aria-hidden="true">
    <g stroke-linejoin="round" stroke-linecap="round">
      <!-- Diagonal structural datum lines across full frame -->
      <line x1="60" y1="840" x2="1120" y2="230" stroke-dasharray="4 7" stroke-opacity="0.45"/>
      <line x1="340" y1="40" x2="1400" y2="650" stroke-dasharray="3 8" stroke-opacity="0.38"/>

      <!-- Upper-right isometric frame & coiled rod (Ref 1) -->
      <path d="M980 210 L1185 90 L1380 202"/>
      <path d="M1115 130 L1115 740"/>
      <path d="M1140 116 L1140 726"/>
      <path d="M1185 90 L1185 690"/>
      <path d="M1260 134 L1260 710"/>
      <line x1="1216" y1="160" x2="1216" y2="790" stroke-width="1.35"/>
      <line x1="1228" y1="160" x2="1228" y2="790" stroke-width="1.35"/>
      <ellipse cx="1222" cy="310" rx="14" ry="7"/>
      <ellipse cx="1222" cy="322" rx="14" ry="7"/>
      <ellipse cx="1222" cy="334" rx="14" ry="7"/>
      <ellipse cx="1222" cy="346" rx="14" ry="7"/>
      <ellipse cx="1222" cy="358" rx="14" ry="7"/>
      <ellipse cx="1222" cy="376" rx="22" ry="11" stroke-width="1.25"/>
      <path d="M1200 376 L1200 400 A22 11 0 0 0 1244 400 L1244 376"/>

      <!-- Lower-left balancing isometric flange & rod -->
      <path d="M40 590 L215 690 L215 880"/>
      <path d="M125 638 L125 880"/>
      <path d="M215 690 L430 566"/>
      <line x1="176" y1="470" x2="176" y2="850" stroke-width="1.25" stroke-opacity="0.72"/>
      <line x1="186" y1="470" x2="186" y2="850" stroke-width="1.25" stroke-opacity="0.72"/>
      <ellipse cx="181" cy="600" rx="12" ry="6" stroke-opacity="0.75"/>
      <ellipse cx="181" cy="612" rx="12" ry="6" stroke-opacity="0.75"/>
      <ellipse cx="181" cy="624" rx="12" ry="6" stroke-opacity="0.75"/>
      <ellipse cx="181" cy="636" rx="12" ry="6" stroke-opacity="0.75"/>
    </g>
  </svg>`;
}

/**
 * Ref 5 — Back Ambient Layer spread evenly across ALL 8 regions of the viewport
 * (top-left, top-center, top-right, mid-left, mid-right, bottom-left, bottom-center, bottom-right).
 */
export function createFullViewportMotifsBackSVG() {
  const topLeftDots = buildDotCluster(44, 152, 13, 5, 8.2, 2.0, 'fv-tl');
  const topRightDots = buildDotCluster(1126, 128, 15, 5, 8.2, 2.1, 'fv-tr');
  const midLeftDots = buildDotCluster(34, 480, 9, 5, 7.6, 1.9, 'fv-ml');
  const midRightDots = buildDotCluster(1284, 310, 12, 4, 8.0, 1.9, 'fv-mr');
  const botLeftDots = buildDotCluster(74, 706, 14, 5, 8.2, 2.0, 'fv-bl');
  const botCenterDots = buildDotCluster(616, 774, 16, 4, 8.0, 1.85, 'fv-bc');
  const botRightDots = buildDotCluster(1148, 692, 15, 5, 8.2, 2.05, 'fv-br');

  const ringsTopLeft = buildRingColumn(218, 102, 5, 16, 2.8);
  const ringsMidLeft = buildRingColumn(118, 290, 6, 16, 2.9, 3);
  const ringsMidRight = buildRingColumn(1392, 412, 6, 16, 2.9, 3);
  const ringsBotRight = buildRingColumn(1096, 712, 5, 16, 2.8);

  return `<svg viewBox="0 0 1440 900" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <filter id="fvOpticalBlur" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="8"/>
      </filter>
    </defs>

    <!-- Soft optical blurred orbs distributed across screen corners & center-edges -->
    <g opacity="0.34" filter="url(#fvOpticalBlur)">
      <ellipse cx="290" cy="148" rx="46" ry="24" fill="currentColor"/>
      <circle cx="1180" cy="240" r="34" fill="currentColor"/>
      <ellipse cx="1360" cy="610" rx="40" ry="26" fill="currentColor"/>
      <circle cx="180" cy="790" r="36" fill="currentColor"/>
      <ellipse cx="720" cy="832" rx="58" ry="20" fill="currentColor"/>
    </g>

    <!-- Dot-matrix clusters across all 4 quadrants & perimeter -->
    <g opacity="0.72">${topLeftDots}</g>
    <g opacity="0.75">${topRightDots}</g>
    <g opacity="0.62">${midLeftDots}</g>
    <g opacity="0.62">${midRightDots}</g>
    <g opacity="0.70">${botLeftDots}</g>
    <g opacity="0.56">${botCenterDots}</g>
    <g opacity="0.72">${botRightDots}</g>

    <!-- Vertical hollow ring columns -->
    <g opacity="0.65">${ringsTopLeft}</g>
    <g opacity="0.62">${ringsMidLeft}</g>
    <g opacity="0.62">${ringsMidRight}</g>
    <g opacity="0.62">${ringsBotRight}</g>

    <!-- Horizontal dotted coordinate tracks -->
    <g opacity="0.60" fill="currentColor">
      <circle cx="540" cy="112" r="1.9"/><circle cx="554" cy="112" r="1.9"/><circle cx="568" cy="112" r="1.9"/><circle cx="582" cy="112" r="1.9"/>
      <circle cx="596" cy="112" r="1.9"/><circle cx="610" cy="112" r="1.9"/><circle cx="624" cy="112" r="1.9"/><circle cx="638" cy="112" r="1.9"/>
      <circle cx="652" cy="112" r="1.9"/><circle cx="666" cy="112" r="1.9"/>
      <circle cx="316" cy="806" r="1.9"/><circle cx="330" cy="806" r="1.9"/><circle cx="344" cy="806" r="1.9"/><circle cx="358" cy="806" r="1.9"/>
      <circle cx="372" cy="806" r="1.9"/><circle cx="386" cy="806" r="1.9"/><circle cx="400" cy="806" r="1.9"/><circle cx="414" cy="806" r="1.9"/>
    </g>
  </svg>`;
}

/**
 * Ref 5 — Front Crisp Geometric Layer distributed around ALL screen edges
 * Keeps the central display typography zone open while surrounding the entire
 * viewport with arcs, phase circles, and scattered coordinate labels.
 */
export function createFullViewportMotifsFrontSVG() {
  return `<svg viewBox="0 0 1440 900" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <!-- TOP-LEFT -->
    <text class="geo-hide-mobile" x="44" y="122" font-family="IBM Plex Mono, monospace" font-size="11" letter-spacing="2.2" fill="currentColor" opacity="0.86">SHEET / STK—ARCH</text>
    <circle cx="342" cy="118" r="7" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.76"/>

    <!-- TOP-CENTER subtle phase marker -->
    <g class="geo-hide-mobile" transform="translate(762, 112)" opacity="0.78">
      <circle cx="0" cy="0" r="6" fill="none" stroke="currentColor" stroke-width="1.15"/>
      <path d="M18 -6 A6 6 0 0 1 18 6 Z" fill="currentColor"/>
      <circle cx="36" cy="0" r="6" fill="currentColor"/>
      <rect x="52" y="-7" width="2.5" height="14" fill="currentColor"/>
    </g>

    <!-- TOP-RIGHT -->
    <text x="1396" y="138" text-anchor="end" font-family="Inter, Helvetica Neue, sans-serif" font-weight="300" font-size="44" letter-spacing="-2" fill="currentColor" opacity="0.94">01.</text>
    <text class="geo-hide-mobile" x="1396" y="164" text-anchor="end" font-family="Inter, Helvetica Neue, sans-serif" font-weight="400" font-size="15" letter-spacing="0.5" fill="currentColor" opacity="0.78">2026</text>

    <!-- MID-LEFT arc brackets & time -->
    <g fill="none" stroke="currentColor" stroke-width="1.25" opacity="0.84">
      <path d="M44 374 A26 26 0 0 0 44 426"/>
      <path d="M68 374 A26 26 0 0 1 68 426"/>
      <path d="M92 374 A26 26 0 0 0 92 426"/>
      <circle cx="78" cy="446" r="7.5" fill="currentColor" stroke="none"/>
    </g>
    <text class="geo-hide-mobile" x="44" y="592" font-family="IBM Plex Mono, monospace" font-size="12" letter-spacing="2.4" fill="currentColor" opacity="0.84">23 00</text>

    <!-- MID-RIGHT phase circle progression -->
    <g transform="translate(1196, 492)" opacity="0.88">
      <circle cx="0" cy="0" r="9" fill="none" stroke="currentColor" stroke-width="1.2"/>
      <path d="M26 -9 A9 9 0 0 1 26 9 Z" fill="currentColor"/>
      <circle cx="52" cy="0" r="9" fill="currentColor"/>
      <circle cx="78" cy="0" r="9" fill="none" stroke="currentColor" stroke-width="1.2"/>
      <rect x="102" y="-10" width="3.5" height="20" fill="currentColor"/>
      <path d="M126 9 A9 9 0 0 0 144 9 Z" fill="currentColor"/>
      <path d="M156 9 A9 9 0 0 0 174 9 Z" fill="currentColor"/>
      <circle cx="198" cy="0" r="10.5" fill="currentColor"/>
    </g>

    <!-- BOTTOM-LEFT -->
    <g fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.78">
      <path d="M214 692 A18 18 0 0 0 214 728"/>
      <path d="M232 692 A18 18 0 0 1 232 728"/>
    </g>
    <text class="geo-hide-mobile" x="46" y="838" font-family="IBM Plex Mono, monospace" font-size="10.5" letter-spacing="2" fill="currentColor" opacity="0.78">ARCHIVE 01—06</text>

    <!-- BOTTOM-CENTER rhythmic half-circles -->
    <g class="geo-hide-mobile" transform="translate(658, 822)" opacity="0.82" fill="currentColor">
      <circle cx="0" cy="0" r="7" fill="none" stroke="currentColor" stroke-width="1.15"/>
      <path d="M22 7 A8 8 0 0 0 38 7 Z"/>
      <path d="M48 7 A8 8 0 0 0 64 7 Z"/>
      <path d="M74 7 A8 8 0 0 0 90 7 Z"/>
      <rect x="108" y="-8" width="2.5" height="16"/>
    </g>

    <!-- BOTTOM-RIGHT -->
    <circle cx="1376" cy="656" r="12" fill="currentColor" opacity="0.88"/>
    <text class="geo-hide-mobile" x="1396" y="838" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10.5" letter-spacing="1.6" fill="currentColor" opacity="0.78">37.5665° N · 126.9780° E</text>
  </svg>`;
}

/**
 * Ref 4 — Continuous tall reverse-side print bleed sheet behind entire document
 */
export function createBacksideBleedSVG() {
  const marginDots = buildDotCluster(44, 1780, 14, 5, 11, 2.2, 'bleed-footer-dots');
  const midDots = buildDotCluster(1210, 1120, 12, 6, 11, 2.2, 'bleed-mid-dots');

  return `<svg viewBox="0 0 1440 2400" preserveAspectRatio="xMidYMin slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <path id="stampCirclePath" d="M 220,1680 m -92,0 a 92,92 0 1,1 184,0 a 92,92 0 1,1 -184,0"/>
    </defs>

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

    <g class="bleed-hairline" stroke-width="1.3">
      <path d="M260 280 v56 M232 308 h56"/>
      <path d="M1220 960 v56 M1192 988 h56"/>
      <path d="M680 1760 v64 M648 1792 h64"/>
      <path d="M1280 2080 v52 M1254 2106 h52"/>
    </g>

    <g class="bleed-mirror">
      <text x="1160" y="470" font-size="108" class="bleed-ghost-word" text-anchor="end">STACKED</text>
    </g>
    <g class="bleed-mirror">
      <text x="380" y="1480" font-size="116" class="bleed-ghost-word" text-anchor="start">SHEET 04</text>
    </g>
    <g class="bleed-mirror">
      <text x="1320" y="2140" font-size="92" class="bleed-ghost-word" text-anchor="end">ARCHIVE</text>
    </g>

    <text x="116" y="210" font-size="12" class="bleed-mono">FIELD REPORT // REVERSE IMPRESSION 04</text>
    <text x="980" y="1410" font-size="12" class="bleed-mono">SPECIFICATION  LOT 96024  [INTERNAL]</text>
    <text x="160" y="1010" font-size="12" class="bleed-mono">DATUM — 01 / 06</text>

    <text x="860" y="880" font-size="190" font-family="Georgia, serif" fill="currentColor" opacity="0.52">04</text>

    <g class="bleed-hairline">
      <circle cx="220" cy="1680" r="108"/>
      <circle cx="220" cy="1680" r="64"/>
      <line x1="120" y1="1580" x2="320" y2="1780"/>
      <line x1="320" y1="1580" x2="120" y2="1780"/>
    </g>
    <text font-size="11" class="bleed-mono">
      <textPath href="#stampCirclePath" startOffset="0%">STACKED STACK • VISUAL ARCHIVE • SEOUL • PRINT SYSTEM •</textPath>
    </text>

    <g opacity="0.65">${midDots}</g>
    <g opacity="0.65">${marginDots}</g>

    <text x="812" y="1080" font-size="11" class="bleed-mono" transform="rotate(90 812 1080)">INDEX — REVERSE SIDE // VER. 2026</text>
  </svg>`;
}
