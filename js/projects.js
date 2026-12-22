/**
 * Stacked Stack — Archive Project Dataset
 *
 * 새 포트폴리오 항목 추가 방법 (How to add item 007+):
 * 1) 이미지 파일을 ./assets/projects/my-project.png (권장 1:1 정사각형, 960x960px 이상)에 넣습니다.
 * 2) 아래 DEFAULT_PROJECTS 배열 맨 아래(또는 맨 위)에 새 객체를 추가합니다.
 *    또는 사이트 상단 "+ ADD WORK" 버튼을 눌러 실시간으로 미리보기한 뒤
 *    "COPY projects.js SNIPPET" 버튼으로 코드를 복사해 붙여넣을 수 있습니다.
 */

export const CATEGORIES = ['ALL', 'PRODUCT', 'FURNITURE', 'SYSTEM'];

export const DEFAULT_PROJECTS = [
  {
    id: '001',
    refCode: 'STK-001',
    lot: '96024',
    title: 'Holovision',
    category: 'PRODUCT',
    tagline: 'Modular holographic device',
    year: '2026',
    status: 'PROTOTYPE',
    materials: 'Bead-blasted 6061 Aluminum, Optical Crown Glass, Stainless Fasteners',
    dimensions: '148 × 148 × 92 mm',
    role: 'Industrial Design, CMF, Hardware Spec',
    image: './assets/projects/holovision.png',
    alt: '001 Holovision modular holographic desktop optical device in bead-blasted silver aluminum with glass prism block',
    summary: 'An instrument-grade desktop holographic projector structured around a removable optical prism core and a single knurled focal encoder.',
    essay: [
      'Holovision strips spatial display hardware down to two legible masses: a bead-blasted aluminum chassis that houses thermal and optical modules, and a replaceable optical crown glass prism resting at the datum plane. By removing decorative shrouds and exposed menus, the object reads more like a precision drafting instrument than a consumer screen.',
      'A single electric cobalt indicator dot signals live projection state without disturbing ambient light, while the knurled rotary dial handles focal depth and plane lock through crisp mechanical detents. Every sub-assembly splits cleanly along recessed seam lines so lenses, drivers, and brackets can be serviced or swapped as independent units.'
    ]
  },
  {
    id: '002',
    refCode: 'STK-002',
    lot: '96031',
    title: 'WAND',
    category: 'PRODUCT',
    tagline: 'Finger action',
    year: '2026',
    status: 'CONCEPT',
    materials: 'Anodized Matte Titanium, Soft-Touch Polymer, Sapphire Optical Tip',
    dimensions: '134 × 21 × 19 mm',
    role: 'Product Design, Ergonomics, Interaction Model',
    image: './assets/projects/wand.png',
    alt: '002 WAND ergonomic finger-action gesture controller wand in matte titanium and warm grey polymer',
    summary: 'A pocket-scale spatial pointing tool calibrated for single-thumb resting tension, pairing tactile micro-clicks with optical surface tracking.',
    essay: [
      'WAND reconsiders how finger-driven control hardware meets the hand during repetitive studio work. Instead of forcing a full-palm grip, its balanced cylindrical spine seats between the index and middle knuckle while a carved concave saddle guides the thumb straight onto the primary trigger disc.',
      'The forward barrel terminates in a recessed wide-aperture lens capable of reading surface grain, distance drift, and rotational roll. Material shifts from cool anodized titanium to warm matte polymer provide immediate blind orientation in low-light editing environments.'
    ]
  },
  {
    id: '003',
    refCode: 'STK-003',
    lot: '96047',
    title: 'LAND',
    category: 'PRODUCT',
    tagline: 'Earbuds',
    year: '2025',
    status: 'ARCHIVED',
    materials: 'Matte Polycarbonate (Int. Orange), Brushed Aluminum Hinge, Silicone Tips',
    dimensions: '62 × 44 × 24 mm',
    role: 'Industrial Design, Acoustic Form Factor, CMF',
    image: './assets/projects/land.png',
    alt: '003 LAND wireless earbuds and matte international orange charging case with brushed aluminum hinge',
    summary: 'Geometric personal audio system finished in matte international orange with an exposed machined aluminum hinge acting as structural spine and thumb stop.',
    essay: [
      'LAND replaces anonymous glossy pebble shells with a faceted industrial enclosure built to register clearly inside a crowded bag or studio desk. Chamfered corners reduce pocket print while maintaining a calm, architectural silhouette across both the charging dock and internal earbud stems.',
      'High-visibility matte international orange was chosen against neutral studio hardware so the buds remain unmistakable on concrete, aluminum, or dark fabric surfaces. A single exposed brushed aluminum hinge bar anchors the lid mechanism and adds tactile thermal contrast at the exact point of opening.'
    ]
  },
  {
    id: '004',
    refCode: 'STK-004',
    lot: '96052',
    title: 'circle',
    category: 'PRODUCT',
    tagline: 'Magnetic wireless battery',
    year: '2025',
    status: 'PROTOTYPE',
    materials: 'CNC Machined Aluminum, Matte Micro-Beaded Silicone, White LED Array',
    dimensions: 'Ø 72 × 11.5 mm',
    role: 'Industrial Design, Mechanical Enclosure, CMF',
    image: './assets/projects/circle.png',
    alt: '004 circle circular magnetic wireless portable battery pack in CNC silver aluminum with concentric grooves',
    summary: 'A radially symmetric magnetic power disc whose finely turned bezel grooves translate magnetic alignment directly into finger grip.',
    essay: [
      'Most clip-on wireless batteries mimic miniature brick silhouettes that torque awkwardly in the pocket. circle compresses coil winding, battery cell geometry, and magnet array into one continuous CNC-turned aluminum disc with zero directional bias.',
      'Concentric micro-grooves machined across the outer chamfer catch diffuse light while giving the thumb subtle traction when sliding the pack off a device. Four pinpoint white LED dots sit flush beneath the surface perimeter, communicating remaining charge without visual noise.'
    ]
  },
  {
    id: '005',
    refCode: 'STK-005',
    lot: '96068',
    title: 'MONO BENCH',
    category: 'FURNITURE',
    tagline: 'Folded aluminum seating',
    year: '2025',
    status: 'EDITION 01',
    materials: '4 mm Brushed 5052 Sheet Aluminum, Stainless Steel Hex Bolts',
    dimensions: '1120 × 380 × 440 mm',
    role: 'Furniture Design, Sheet-Metal DFM, Fabrication',
    image: './assets/projects/monobench.png',
    alt: '005 MONO BENCH architectural folded brushed sheet-aluminum minimalist bench with stainless fasteners',
    summary: 'Minimal planar seating folded from raw brushed aluminum sheet stock and tensioned with exposed stainless fasteners for flat-pack assembly.',
    essay: [
      'MONO BENCH examines how industrial brake-press bending can generate structural rigidity from minimal material thickness. Cantilevered side skirts double as visual shadow planes and load-bearing ribs, eliminating internal sub-frames or hidden welds.',
      'Exposed stainless hex fasteners turn assembly logic into graphic punctuation across the folded seam. Ships completely flat in protective archival corrugate and locks together in under five minutes using a single 5 mm hex key.'
    ]
  },
  {
    id: '006',
    refCode: 'STK-006',
    lot: '96079',
    title: 'GRID SPEC',
    category: 'SYSTEM',
    tagline: 'Archival print identity',
    year: '2026',
    status: 'ACTIVE',
    materials: 'Uncoated Archival Stock (120 gsm), Electric Cobalt Belly Band, Black Offset Ink',
    dimensions: '148 × 210 mm (A5 Specimen)',
    role: 'Visual System, Typography, Editorial Print Direction',
    image: './assets/projects/gridspec.png',
    alt: '006 GRID SPEC stack of Swiss technical print specimen cards and booklet wrapped in electric cobalt blue band',
    summary: 'Modular documentation and labeling grammar uniting product spec sheets, barcode strips, reverse-side vellum bleed, and electric cobalt binding bands.',
    essay: [
      'GRID SPEC establishes the printed and digital indexing standard for Stacked Stack. Borrowing equally from aerospace shipping labels, Swiss monograph typography, and translucent technical tracings, every artifact receives a deterministic reference number, vertical date stamp, and registration target.',
      'The electric cobalt belly band (#0101F9) acts as both physical binding and immediate chromatic signature—anchoring dense monochrome specifications and raw studio imagery into a single coherent archive across print and web.'
    ]
  }
];
