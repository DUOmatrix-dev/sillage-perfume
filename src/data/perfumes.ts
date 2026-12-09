export type PerfumeSize = '30ml' | '50ml' | '100ml';

export type BottleShape =
  | 'cylinder'
  | 'rectilinear'
  | 'faceted'
  | 'apothecary'
  | 'dome';

export type CapStyle =
  | 'stone-cylinder'
  | 'charcoal-octagon'
  | 'brass-cylinder'
  | 'brass-aged'
  | 'bone-sculpted'
  | 'bone-fluted'
  | 'bone-sphere';

export interface BottleVisualConfig {
  shape: BottleShape;
  cap: CapStyle;
  glassTint: string;
  liquidTint: string;
  liquidDeepTint: string;
  labelBg: string;
  labelText: string;
  labelBorder: string;
  widthRatio?: number;
  heightRatio?: number;
}

export interface Perfume {
  id: string;
  code: string;
  name: string;
  family: string;
  concentration: 'Eau de Parfum' | 'Extrait de Parfum';
  keyNotes: string;
  notes: {
    top: string[];
    heart: string[];
    base: string[];
  };
  pyramidWeight: {
    top: number;
    heart: number;
    base: number;
  };
  longevity: number; // 1 to 5
  sillage: number; // 1 to 5
  intensityOrder: number; // 1 (lightest citrus/mineral) -> 8 (deepest oud/amber)
  onScentBar: boolean;
  poeticNote: string;
  sizes: Record<PerfumeSize, number>;
  bottle: BottleVisualConfig;
}

export interface Wardrobe {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  mood: string;
  layeringOrder: string;
  trayImage: string;
  bottles: Perfume[];
}

export const HERO_IMAGE = '/src/assets/images/hero_sillage_bottle_1796249602753.jpg';
export const DISCOVERY_KIT_IMAGE = '/src/assets/images/discovery_kit_box_1796249604516.jpg';

export const catalogPerfumes: Perfume[] = [
  {
    id: 'sel',
    code: 'NO. 01',
    name: 'Sel',
    family: 'CITRUS MINERAL',
    concentration: 'Eau de Parfum',
    keyNotes: 'Sea Salt · Bergamot · White Driftwood',
    notes: {
      top: ['Calabrian Bergamot', 'Crushed Sea Salt', 'Petitgrain'],
      heart: ['Salted Neroli', 'White Tea Steam', 'Fennel Seed'],
      base: ['Bleached Driftwood', 'Ambrette Seed', 'Mineral Musk'],
    },
    pyramidWeight: { top: 52, heart: 30, base: 18 },
    longevity: 3,
    sillage: 2,
    intensityOrder: 1,
    onScentBar: true,
    poeticNote: 'Crisp Atlantic spray drying onto warm limestone steps at noon.',
    sizes: { '30ml': 135, '50ml': 185, '100ml': 265 },
    bottle: {
      shape: 'cylinder',
      cap: 'bone-sphere',
      glassTint: '#F4F5F3',
      liquidTint: '#EAE7DC',
      liquidDeepTint: '#DCD8C8',
      labelBg: 'transparent',
      labelText: '#141414',
      labelBorder: 'transparent',
      heightRatio: 0.94,
    },
  },
  {
    id: 'area',
    code: 'NO. 02',
    name: 'Aréa',
    family: 'SOLAR FLORAL',
    concentration: 'Eau de Parfum',
    keyNotes: 'Neroli Blossom · Bitter Orange · Linen',
    notes: {
      top: ['Bitter Orange Peel', 'Mandarin Leaf', 'Sparkling Aldehydes'],
      heart: ['Tunisian Neroli', 'Orange Flower Water', 'Crushed Olive Leaf'],
      base: ['Sun-Bleached Linen', 'Clean Cedar', 'White Amber'],
    },
    pyramidWeight: { top: 44, heart: 38, base: 18 },
    longevity: 3,
    sillage: 3,
    intensityOrder: 2,
    onScentBar: true,
    poeticNote: 'Air moving through a sunlit courtyard of citrus trees and starched cotton.',
    sizes: { '30ml': 140, '50ml': 195, '100ml': 275 },
    bottle: {
      shape: 'cylinder',
      cap: 'bone-sculpted',
      glassTint: '#F5F4F0',
      liquidTint: '#EEE8D8',
      liquidDeepTint: '#DFD6BE',
      labelBg: 'transparent',
      labelText: '#141414',
      labelBorder: 'transparent',
      heightRatio: 0.92,
    },
  },
  {
    id: 'celadon',
    code: 'NO. 03',
    name: 'Céladon',
    family: 'GREEN AQUATIC',
    concentration: 'Eau de Parfum',
    keyNotes: 'Fig Leaf · Cold Rain · Green Mandarin',
    notes: {
      top: ['Green Mandarin', 'Crushed Fig Leaf', 'Cardamom Pod'],
      heart: ['Porcelain Tea', 'Cypress Needle', 'Dewy Angelica'],
      base: ['Pale Hinoki', 'Wet Pebble', 'Vetiver Root'],
    },
    pyramidWeight: { top: 40, heart: 40, base: 20 },
    longevity: 4,
    sillage: 3,
    intensityOrder: 3,
    onScentBar: true,
    poeticNote: 'Glazed pale jade ceramic filled with chilled rain and snapped botanical stems.',
    sizes: { '30ml': 145, '50ml': 205, '100ml': 290 },
    bottle: {
      shape: 'apothecary',
      cap: 'bone-fluted',
      glassTint: '#E1ECE7',
      liquidTint: '#CFE0D8',
      liquidDeepTint: '#B7CEC3',
      labelBg: 'transparent',
      labelText: '#141414',
      labelBorder: 'transparent',
      heightRatio: 1.04,
    },
  },
  {
    id: 'aegist',
    code: 'NO. 04',
    name: 'Aegist',
    family: 'AROMATIC MINERAL',
    concentration: 'Eau de Parfum',
    keyNotes: 'Juniper Berry · Vetiver · Iso E Super',
    notes: {
      top: ['Cold Juniper Berry', 'Bergamot Rind', 'Pink Peppercorn'],
      heart: ['Haitian Vetiver', 'Iris Concrete', 'Silver Sage'],
      base: ['Iso E Super', 'Raw Travertine', 'Dry Cedarwood'],
    },
    pyramidWeight: { top: 34, heart: 38, base: 28 },
    longevity: 4,
    sillage: 3,
    intensityOrder: 4,
    onScentBar: true,
    poeticNote: 'Sharp mountain juniper settling over cold architectural stone.',
    sizes: { '30ml': 150, '50ml': 210, '100ml': 295 },
    bottle: {
      shape: 'cylinder',
      cap: 'stone-cylinder',
      glassTint: '#F2EFE9',
      liquidTint: '#E4D4AE',
      liquidDeepTint: '#D2BC89',
      labelBg: '#F4F1EA',
      labelText: '#141414',
      labelBorder: '#DCD7CC',
      heightRatio: 1.0,
    },
  },
  {
    id: 'verdant',
    code: 'NO. 05',
    name: 'Verdant',
    family: 'BOTANICAL WOOD',
    concentration: 'Eau de Parfum',
    keyNotes: 'Oakmoss · Wild Fern · Sandalwood',
    notes: {
      top: ['Galbanum Resin', 'Angelica Stem', 'Crushed Violet Leaf'],
      heart: ['Wild Forest Fern', 'Oakmoss Absolute', 'Clary Sage'],
      base: ['Mysore Sandalwood', 'Cedar Bark', 'Damp Earth'],
    },
    pyramidWeight: { top: 28, heart: 44, base: 28 },
    longevity: 4,
    sillage: 4,
    intensityOrder: 5,
    onScentBar: true,
    poeticNote: 'A glass conservatory after misting, lush with chlorophyll and damp bark.',
    sizes: { '30ml': 155, '50ml': 215, '100ml': 305 },
    bottle: {
      shape: 'faceted',
      cap: 'stone-cylinder',
      glassTint: '#F3F1EB',
      liquidTint: '#E4D8B4',
      liquidDeepTint: '#D3C192',
      labelBg: '#F5F2EB',
      labelText: '#141414',
      labelBorder: '#DDD8CD',
      heightRatio: 0.98,
    },
  },
  {
    id: 'silt',
    code: 'NO. 06',
    name: 'Silt',
    family: 'MINERAL CHYPRE',
    concentration: 'Extrait de Parfum',
    keyNotes: 'Wet Ash · River Clay · Slate',
    notes: {
      top: ['Rain-Soaked Slate', 'Black Pepper', 'Cold Ozonic Air'],
      heart: ['Riverbed Clay', 'Orris Butter', 'Birch Leaf'],
      base: ['Vetiver Bourbon', 'Charred Ash', 'Ambroxan'],
    },
    pyramidWeight: { top: 22, heart: 38, base: 40 },
    longevity: 5,
    sillage: 4,
    intensityOrder: 6,
    onScentBar: true,
    poeticNote: 'Petrichor rising from damp concrete minutes after a summer storm.',
    sizes: { '30ml': 175, '50ml': 245, '100ml': 345 },
    bottle: {
      shape: 'rectilinear',
      cap: 'stone-cylinder',
      glassTint: '#7A8184',
      liquidTint: '#656C70',
      liquidDeepTint: '#484E52',
      labelBg: '#EFECE6',
      labelText: '#141414',
      labelBorder: '#D2CEC4',
      heightRatio: 0.88,
    },
  },
  {
    id: 'arcadia',
    code: 'NO. 07',
    name: 'Arcadia',
    family: 'WOODY SPICY',
    concentration: 'Eau de Parfum',
    keyNotes: 'Roasted Fig · Atlas Cedar · Cardamom',
    notes: {
      top: ['Green Cardamom', 'Crushed Black Fig', 'Elemi Resin'],
      heart: ['Warm Fig Milk', 'Smoked Tea', 'Atlas Cedarwood'],
      base: ['Tonka Bean', 'Labdanum', 'Dry Patchouli'],
    },
    pyramidWeight: { top: 24, heart: 38, base: 38 },
    longevity: 4,
    sillage: 4,
    intensityOrder: 7,
    onScentBar: true,
    poeticNote: 'Late-afternoon light through split cedar slats over sun-warmed fig orchards.',
    sizes: { '30ml': 160, '50ml': 225, '100ml': 315 },
    bottle: {
      shape: 'apothecary',
      cap: 'brass-cylinder',
      glassTint: '#B9782E',
      liquidTint: '#9C5C19',
      liquidDeepTint: '#723F0C',
      labelBg: '#ECE7DC',
      labelText: '#141414',
      labelBorder: '#D5CEBF',
      heightRatio: 1.06,
    },
  },
  {
    id: 'terra',
    code: 'NO. 08',
    name: 'Terra',
    family: 'RESINOUS WOOD',
    concentration: 'Eau de Parfum',
    keyNotes: 'Dried Fig · Smoked Hinoki · Benzoin',
    notes: {
      top: ['Bitter Almond', 'Roasted Fig Skin', 'Nutmeg'],
      heart: ['Smoked Hinoki', 'Cypriol', 'Myrrh Tears'],
      base: ['Siam Benzoin', 'Aged Guaiac Wood', 'Suede Musk'],
    },
    pyramidWeight: { top: 20, heart: 35, base: 45 },
    longevity: 4,
    sillage: 3,
    intensityOrder: 7.5,
    onScentBar: false,
    poeticNote: 'Pressed dark fig leaves beside smoldering temple cedar.',
    sizes: { '30ml': 155, '50ml': 220, '100ml': 310 },
    bottle: {
      shape: 'dome',
      cap: 'brass-aged',
      glassTint: '#B26F27',
      liquidTint: '#8F5014',
      liquidDeepTint: '#65350A',
      labelBg: '#C8924C',
      labelText: '#141414',
      labelBorder: '#A97434',
      heightRatio: 0.9,
    },
  },
  {
    id: 'nocturne',
    code: 'NO. 09',
    name: 'Nocturne',
    family: 'OUD AMBER',
    concentration: 'Extrait de Parfum',
    keyNotes: 'Smoked Oud · Black Amber · Incense',
    notes: {
      top: ['Saffron Thread', 'Black Frankincense', 'Clove Bud'],
      heart: ['Assam Oud', 'Cade Oil', 'Dark Rose Damascena'],
      base: ['Black Amber', 'Castoreum Accord', 'Charred Sandalwood'],
    },
    pyramidWeight: { top: 14, heart: 34, base: 52 },
    longevity: 5,
    sillage: 5,
    intensityOrder: 8,
    onScentBar: true,
    poeticNote: 'Resinous smoke curling through velvet darkness long after midnight.',
    sizes: { '30ml': 195, '50ml': 275, '100ml': 385 },
    bottle: {
      shape: 'dome',
      cap: 'charcoal-octagon',
      glassTint: '#595550',
      liquidTint: '#3B3733',
      liquidDeepTint: '#221F1C',
      labelBg: '#272523',
      labelText: '#EFECE6',
      labelBorder: '#3C3935',
      heightRatio: 0.88,
    },
  },
];

const getPerfume = (id: string): Perfume => {
  const found = catalogPerfumes.find((p) => p.id === id);
  if (!found) {
    throw new Error(`Missing catalog perfume: ${id}`);
  }
  return found;
};

export const wardrobes: Wardrobe[] = [
  {
    id: 'rain-on-concrete',
    number: '01',
    title: '01. Rain on Concrete',
    shortTitle: 'Rain on Concrete',
    mood: 'Architectural petrichor, cold mineral slate, and crisp botanical stems settling into dry cedar.',
    layeringOrder: 'Layer Silt as mineral base, mist Aegist across collarbones, finish with Verdant.',
    trayImage: '/src/assets/images/wardrobe_rain_concrete_1796249602747.jpg',
    bottles: [getPerfume('aegist'), getPerfume('silt'), getPerfume('verdant')],
  },
  {
    id: 'smoked-fig-cedar',
    number: '02',
    title: '02. Smoked Fig & Cedar',
    shortTitle: 'Smoked Fig & Cedar',
    mood: 'Sun-baked resinous wood, black fig milk, and smoldering oud smoke anchored by warm amber.',
    layeringOrder: 'Anchor wrists with Nocturne, layer Arcadia along pulse points, warm with Terra.',
    trayImage: '/src/assets/images/wardrobe_smoked_fig_1796249603609.jpg',
    bottles: [getPerfume('nocturne'), getPerfume('arcadia'), getPerfume('terra')],
  },
  {
    id: 'coastal-neroli',
    number: '03',
    title: '03. Coastal Neroli',
    shortTitle: 'Coastal Neroli',
    mood: 'Luminous Mediterranean salt air, snapped green fig leaf, and bitter orange blossom over sunlit limestone.',
    layeringOrder: 'Begin with Sel on warm skin, veil with Céladon, brighten with Aréa.',
    trayImage: '/src/assets/images/wardrobe_coastal_neroli_1796249604131.jpg',
    bottles: [getPerfume('area'), getPerfume('celadon'), getPerfume('sel')],
  },
];

export const scentBarPerfumes: Perfume[] = catalogPerfumes
  .filter((p) => p.onScentBar)
  .sort((a, b) => a.intensityOrder - b.intensityOrder);
