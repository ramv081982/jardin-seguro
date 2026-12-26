import type { MemberType, PlantProfile, SafetyLevel } from '../types/plant';

export const SAFETY_RANK: Record<SafetyLevel, number> = {
  safe: 0,
  caution: 1,
  toxic: 2,
  lethal: 3,
};

export const SAFETY_LABELS: Record<SafetyLevel, string> = {
  safe: 'Segura',
  caution: 'Precaución leve',
  toxic: 'Tóxica',
  lethal: 'Peligro grave',
};

export const MEMBER_LABELS: Record<MemberType, string> = {
  perros: 'Perros',
  gatos: 'Gatos',
  ninos: 'Niños',
};

export function getWorstSafetyForHousehold(
  plant: PlantProfile,
  members: readonly MemberType[],
): SafetyLevel {
  const activeMembers: readonly MemberType[] = members.length > 0 ? members : ['perros', 'gatos', 'ninos'];
  let worst: SafetyLevel = 'safe';
  for (const m of activeMembers) {
    const lvl = plant.toxicity[m];
    if (SAFETY_RANK[lvl] > SAFETY_RANK[worst]) {
      worst = lvl;
    }
  }
  return worst;
}

export function normalizeText(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function matchesPlantQuery(plant: PlantProfile, query: string): boolean {
  const q = normalizeText(query.trim());
  if (!q) return true;
  const hay = normalizeText(
    [plant.commonName, plant.scientificName, plant.family, ...plant.regionalAliases].join(' '),
  );
  return hay.includes(q);
}

export interface GardenAuditResult {
  readonly totalSelected: number;
  readonly safeCount: number;
  readonly cautionCount: number;
  readonly toxicCount: number;
  readonly lethalCount: number;
  readonly scorePercent: number;
  readonly overallStatus: 'empty' | 'safe' | 'caution' | 'danger';
  readonly flaggedPlants: readonly {
    readonly plant: PlantProfile;
    readonly worstLevel: SafetyLevel;
    readonly affectedMembers: readonly MemberType[];
  }[];
}

export function evaluateGarden(
  selectedPlants: readonly PlantProfile[],
  members: readonly MemberType[],
): GardenAuditResult {
  const activeMembers: readonly MemberType[] = members.length > 0 ? members : ['perros', 'gatos', 'ninos'];
  if (selectedPlants.length === 0) {
    return {
      totalSelected: 0,
      safeCount: 0,
      cautionCount: 0,
      toxicCount: 0,
      lethalCount: 0,
      scorePercent: 100,
      overallStatus: 'empty',
      flaggedPlants: [],
    };
  }

  let safeCount = 0;
  let cautionCount = 0;
  let toxicCount = 0;
  let lethalCount = 0;
  const flaggedPlants: {
    plant: PlantProfile;
    worstLevel: SafetyLevel;
    affectedMembers: MemberType[];
  }[] = [];

  for (const plant of selectedPlants) {
    const worstLevel = getWorstSafetyForHousehold(plant, activeMembers);
    if (worstLevel === 'safe') {
      safeCount += 1;
    } else {
      if (worstLevel === 'caution') cautionCount += 1;
      if (worstLevel === 'toxic') toxicCount += 1;
      if (worstLevel === 'lethal') lethalCount += 1;
      const affectedMembers = activeMembers.filter((m) => plant.toxicity[m] !== 'safe');
      flaggedPlants.push({ plant, worstLevel, affectedMembers });
    }
  }

  flaggedPlants.sort((a, b) => SAFETY_RANK[b.worstLevel] - SAFETY_RANK[a.worstLevel]);

  const penalty = cautionCount * 10 + toxicCount * 28 + lethalCount * 55;
  const scorePercent = Math.max(0, Math.min(100, Math.round(100 - penalty / Math.max(1, selectedPlants.length * 0.6))));
  const overallStatus =
    lethalCount > 0 || toxicCount > 0 ? 'danger' : cautionCount > 0 ? 'caution' : 'safe';

  return {
    totalSelected: selectedPlants.length,
    safeCount,
    cautionCount,
    toxicCount,
    lethalCount,
    scorePercent,
    overallStatus,
    flaggedPlants,
  };
}

export const PLANT_CATEGORIES: readonly {
  readonly id: import('../types/plant').PlantCategory;
  readonly label: string;
  readonly shortLabel: string;
  readonly icon: string;
}[] = [
  { id: 'hojas-interior', label: 'Hojas de Interior', shortLabel: 'Interior', icon: '🌿' },
  { id: 'flores-bulbos', label: 'Flores y Bulbos', shortLabel: 'Flores', icon: '🌸' },
  { id: 'suculentas-cactus', label: 'Suculentas y Cactus', shortLabel: 'Sucul.', icon: '🌵' },
  { id: 'palmeras-bambu', label: 'Palmeras y Bambú', shortLabel: 'Palmas', icon: '🌴' },
  { id: 'helechos-aire', label: 'Helechos y Aire', shortLabel: 'Helechos', icon: '🪴' },
  { id: 'aromaticas-huerto', label: 'Aromáticas y Huerto', shortLabel: 'Huerto', icon: '🌱' },
  { id: 'arbustos-jardin', label: 'Arbustos y Jardín', shortLabel: 'Jardín', icon: '🌺' },
  { id: 'trepadoras-enredaderas', label: 'Trepadoras', shortLabel: 'Trepad.', icon: '🍃' },
  { id: 'arboles-frutales', label: 'Árboles y Frutales', shortLabel: 'Árboles', icon: '🌳' },
  { id: 'estacionales-navidad', label: 'Temporada y Navidad', shortLabel: 'Navidad', icon: '🎄' },
] as const;

const SLUG_CATEGORY_MAP: Record<string, import('../types/plant').PlantCategory> = {
  // Estacionales y Navidad
  'flor-de-pascua-nochebuena': 'estacionales-navidad',
  muerdago: 'estacionales-navidad',
  acebo: 'estacionales-navidad',
  amarilis: 'estacionales-navidad',
  'lirio-de-los-valles': 'estacionales-navidad',
  'pino-de-norfolk': 'estacionales-navidad',
  'cactus-de-navidad': 'estacionales-navidad',
  'floripondio-brugmansia': 'estacionales-navidad',
  'dedalera-digitalis': 'estacionales-navidad',
  // Trepadoras y Enredaderas
  'hiedra-inglesa': 'trepadoras-enredaderas',
  'hoya-flor-de-cera': 'trepadoras-enredaderas',
  'jazmin-estrellado': 'trepadoras-enredaderas',
  'jazmin-comun': 'trepadoras-enredaderas',
  'glicinia-wisteria': 'trepadoras-enredaderas',
  clematide: 'trepadoras-enredaderas',
  'gloria-de-la-manana': 'trepadoras-enredaderas',
  'pasiflora-maracuya': 'trepadoras-enredaderas',
  // Árboles y Frutales
  eucalipto: 'arboles-frutales',
  'ricino-higuerilla': 'arboles-frutales',
  'aguacate-palto': 'arboles-frutales',
  'limonero-citricos': 'arboles-frutales',
  'higuera-comun': 'arboles-frutales',
  'nogal-negro': 'arboles-frutales',
  'manzano-semillas': 'arboles-frutales',
  'cerezo-ornamental': 'arboles-frutales',
  'laurel-de-cocina': 'arboles-frutales',
  olivo: 'arboles-frutales',
  'mora-zarzamora': 'arboles-frutales',
  arandano: 'arboles-frutales',
  // Aromáticas y Huerto
  albahaca: 'aromaticas-huerto',
  romero: 'aromaticas-huerto',
  'hierbabuena-menta': 'aromaticas-huerto',
  cilantro: 'aromaticas-huerto',
  lavanda: 'aromaticas-huerto',
  'salvia-comun': 'aromaticas-huerto',
  tomillo: 'aromaticas-huerto',
  eneldo: 'aromaticas-huerto',
  'melisa-toronjil': 'aromaticas-huerto',
  'hierba-gatera-catnip': 'aromaticas-huerto',
  oregano: 'aromaticas-huerto',
  ruibarbo: 'aromaticas-huerto',
  'planta-de-tomate': 'aromaticas-huerto',
  'cebollino-allium': 'aromaticas-huerto',
  'fresa-frutilla': 'aromaticas-huerto',
  // Palmeras y Bambú
  'cica-palma-sagu': 'palmeras-bambu',
  'palma-areca': 'palmeras-bambu',
  'palma-de-salon': 'palmeras-bambu',
  'palmera-kentia': 'palmeras-bambu',
  'palmera-cola-de-caballo': 'palmeras-bambu',
  'palmera-datilera-enana': 'palmeras-bambu',
  'palma-de-madagascar': 'palmeras-bambu',
  'bambu-real': 'palmeras-bambu',
  'bambu-de-la-suerte-dracaena': 'palmeras-bambu',
  'yuca-de-interior': 'palmeras-bambu',
  // Helechos y Aire
  'helecho-de-boston': 'helechos-aire',
  'helecho-culantrillo': 'helechos-aire',
  'helecho-nido-de-ave': 'helechos-aire',
  'pata-de-canguro-helecho': 'helechos-aire',
  'clavel-del-aire-tillandsia': 'helechos-aire',
  'bromelia-guzmania': 'helechos-aire',
  // Suculentas y Cactus
  'aloe-vera': 'suculentas-cactus',
  'lengua-de-suegra': 'suculentas-cactus',
  'arbol-de-jade': 'suculentas-cactus',
  kalanchoe: 'suculentas-cactus',
  'cola-de-burro': 'suculentas-cactus',
  'haworthia-cebra': 'suculentas-cactus',
  echeveria: 'suculentas-cactus',
  'sempervivum-siempreviva': 'suculentas-cactus',
  'nopal-tuna': 'suculentas-cactus',
  // Arbustos y Jardín
  'adelfa-laurel-de-flor': 'arbustos-jardin',
  'azalea-rododendro': 'arbustos-jardin',
  hortensia: 'arbustos-jardin',
  'rosa-comun': 'arbustos-jardin',
  'hibisco-cayena': 'arbustos-jardin',
  camelia: 'arbustos-jardin',
  geranio: 'arbustos-jardin',
  begonia: 'arbustos-jardin',
  croton: 'arbustos-jardin',
  'boca-de-dragon': 'arbustos-jardin',
  calendula: 'arbustos-jardin',
  girasol: 'arbustos-jardin',
  'lavatera-malva': 'arbustos-jardin',
  'ave-del-paraiso': 'arbustos-jardin',
  // Flores y Bulbos
  'lirio-asiatico': 'flores-bulbos',
  'lirio-de-la-paz-espatifilo': 'flores-bulbos',
  tulipan: 'flores-bulbos',
  narciso: 'flores-bulbos',
  jacinto: 'flores-bulbos',
  crisantemo: 'flores-bulbos',
  clavel: 'flores-bulbos',
  gladiolo: 'flores-bulbos',
  'ciclamen-violeta-persa': 'flores-bulbos',
  anturio: 'flores-bulbos',
  'orquidea-phalaenopsis': 'flores-bulbos',
  'violeta-africana': 'flores-bulbos',
  gerbera: 'flores-bulbos',
  petunia: 'flores-bulbos',
  zinnia: 'flores-bulbos',
  gloxinia: 'flores-bulbos',
  dalia: 'flores-bulbos',
  'iris-lirio-azul': 'flores-bulbos',
  alheli: 'flores-bulbos',
  'pensamiento-viola': 'flores-bulbos',
  cosmos: 'flores-bulbos',
};

export function getPlantCategory(plant: PlantProfile): import('../types/plant').PlantCategory {
  return SLUG_CATEGORY_MAP[plant.slug] ?? 'hojas-interior';
}
