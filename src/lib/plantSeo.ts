import type { MemberType, PlantProfile, SafetyLevel } from '../types/plant';
import { normalizeText, SAFETY_LABELS, SAFETY_RANK } from './safetyEngine';

export interface PetHubMeta {
  readonly slug: string;
  readonly href: string;
  readonly member: MemberType;
  readonly mode: 'safe' | 'toxic';
  readonly shortLabel: string;
  readonly badgeLabel: string;
  readonly pillClass: 'is-safe' | 'is-toxic';
  readonly cardSummary: string;
}

export const PET_HUBS: readonly PetHubMeta[] = [
  {
    slug: 'plantas-seguras-para-gatos',
    href: '/plantas-seguras-para-gatos/',
    member: 'gatos',
    mode: 'safe',
    shortLabel: 'Plantas seguras para gatos',
    badgeLabel: 'Gatos · Seguras',
    pillClass: 'is-safe',
    cardSummary: 'Especies no tóxicas para interior y balcón verificadas por la ASPCA.',
  },
  {
    slug: 'plantas-toxicas-para-gatos',
    href: '/plantas-toxicas-para-gatos/',
    member: 'gatos',
    mode: 'toxic',
    shortLabel: 'Plantas tóxicas para gatos',
    badgeLabel: 'Gatos · Tóxicas',
    pillClass: 'is-toxic',
    cardSummary: 'Ordenadas de peligro grave a leve, con síntomas y reemplazos seguros.',
  },
  {
    slug: 'plantas-seguras-para-perros',
    href: '/plantas-seguras-para-perros/',
    member: 'perros',
    mode: 'safe',
    shortLabel: 'Plantas seguras para perros',
    badgeLabel: 'Perros · Seguras',
    pillClass: 'is-safe',
    cardSummary: 'Plantas pet-friendly para sala, terraza y patio sin riesgo canino.',
  },
  {
    slug: 'plantas-toxicas-para-perros',
    href: '/plantas-toxicas-para-perros/',
    member: 'perros',
    mode: 'toxic',
    shortLabel: 'Plantas tóxicas para perros',
    badgeLabel: 'Perros · Tóxicas',
    pillClass: 'is-toxic',
    cardSummary: 'Listado ordenado por gravedad canina con alternativas seguras en 1 clic.',
  },
  {
    slug: 'plantas-seguras-para-ninos',
    href: '/plantas-seguras-para-ninos/',
    member: 'ninos',
    mode: 'safe',
    shortLabel: 'Plantas seguras para niños',
    badgeLabel: 'Niños · Seguras',
    pillClass: 'is-safe',
    cardSummary: 'Directorio familiar no tóxico más alerta de especies de peligro grave.',
  },
] as const;

export function getFilteredHubPlants(
  plants: readonly PlantProfile[],
  member: MemberType,
  mode: 'safe' | 'toxic',
): PlantProfile[] {
  const filtered = plants.filter((plant) =>
    mode === 'safe' ? plant.toxicity[member] === 'safe' : plant.toxicity[member] !== 'safe',
  );

  return filtered.sort((a, b) => {
    if (mode === 'toxic') {
      const rankDiff = SAFETY_RANK[b.toxicity[member]] - SAFETY_RANK[a.toxicity[member]];
      if (rankDiff !== 0) return rankDiff;
    }
    return a.commonName.localeCompare(b.commonName, 'es', { sensitivity: 'base' });
  });
}

export function getHubCount(
  plants: readonly PlantProfile[],
  member: MemberType,
  mode: 'safe' | 'toxic',
): number {
  let count = 0;
  for (const plant of plants) {
    if (mode === 'safe' ? plant.toxicity[member] === 'safe' : plant.toxicity[member] !== 'safe') {
      count += 1;
    }
  }
  return count;
}

const PREFERRED_TITLE_LABELS: Readonly<Record<string, string>> = {
  'monstera-costilla-de-adan': 'Monstera (Costilla de Adán)',
  'poto-telefono': 'Poto (Potus)',
  'lengua-de-suegra': 'Lengua de Suegra (Sansevieria)',
  'aloe-vera': 'Aloe Vera (Sábila)',
  'flor-de-pascua-nochebuena': 'Flor de Pascua (Nochebuena)',
  'lirio-de-la-paz-espatifilo': 'Lirio de la Paz (Espatifilo)',
  'cica-palma-sagu': 'Cica (Palma de sagú)',
  zamioculca: 'Zamioculca (Planta ZZ)',
  'alocasia-oreja-de-elefante': 'Alocasia (Oreja de elefante)',
  'ficus-elastica-caucho': 'Árbol del Caucho (Ficus)',
  'lirio-asiatico': 'Lirio Asiático (Azucena)',
  'azalea-rododendro': 'Azalea (Rododendro)',
  'adelfa-laurel-de-flor': 'Adelfa (Laurel de flor)',
  'difenbaquia-loteria': 'Difenbaquia (Lotería)',
  'caladium-corazon-de-jesus': 'Caladio (Corazón de Jesús)',
  'cebollino-allium': 'Cebollino (Ciboulette)',
  'bambu-de-la-suerte-dracaena': 'Bambú de la Suerte (Dracaena)',
  'floripondio-brugmansia': 'Floripondio (Brugmansia)',
  'orquidea-phalaenopsis': 'Orquídea Phalaenopsis',
  'dracena-marginata': 'Drácena (Tronco de Brasil)',
  geranio: 'Geranio (Malvón)',
  'ficus-lyrata': 'Ficus Lyrata (Hoja de violín)',
  'palmera-cola-de-caballo': 'Pata de Elefante (Cola de Caballo)',
  ctenanthe: 'Ctenanthe (Espina de Pescado)',
  'peperomia-caperata': 'Peperomia Caperata',
  'calathea-makoyana': 'Calathea Makoyana (Pavo Real)',
  'palma-de-salon': 'Palma de Salón (Camedorea)',
  'cinta-mala-madre': 'Cinta (Malamadre)',
  'ricino-higuerilla': 'Ricino (Higuerilla)',
  'lirio-de-los-valles': 'Lirio de los Valles (Muguete)',
  'ave-del-paraiso': 'Ave del Paraíso (Strelitzia)',
  lavanda: 'Lavanda (Espliego)',
  kalanchoe: 'Kalanchoe (Calanchoe)',
  'ciclamen-violeta-persa': 'Ciclamen (Violeta de Persia)',
  'aguacate-palto': 'Aguacate (Palto)',
  'limonero-citricos': 'Limonero y Cítricos',
  'planta-de-tomate': 'Planta de Tomate',
  'manzano-semillas': 'Manzano (Semillas)',
  'higuera-comun': 'Higuera Común',
  'arbol-de-jade': 'Árbol de Jade (Crásula)',
};

const BRAND_SUFFIX = ' | JardínSeguro';
const TITLE_MAX = 65;

function stripParens(name: string): string {
  return name.replace(/\s*\([^)]*\)\s*/g, '').trim();
}

function getPrimaryShortName(name: string): string {
  const clean = stripParens(name);
  const split = clean.split(/\s+(?:o|\/)\s+/i)[0]?.trim();
  return split && split.length >= 3 ? split : clean;
}

function pickHelpfulAlias(plant: PlantProfile, baseName: string): string | null {
  if (baseName.includes(' o ') || baseName.includes('/') || baseName.includes('(')) {
    return null;
  }
  const normBase = normalizeText(baseName);
  const genus = plant.scientificName.split(/\s+/)[0]?.replace(/[^A-Za-zÀ-ÿ-]/g, '') ?? '';

  // Prefer a short, recognizable genus if it is also listed among regionalAliases
  if (genus.length >= 4 && genus.length <= 14 && !normBase.includes(normalizeText(genus))) {
    const genusInAliases = plant.regionalAliases.some(
      (a) => normalizeText(a) === normalizeText(genus),
    );
    if (genusInAliases) return genus;
  }

  for (const alias of plant.regionalAliases) {
    const trimmed = alias.trim();
    if (trimmed.length < 4 || trimmed.length > 16) continue;
    const normAlias = normalizeText(trimmed);
    if (normBase.includes(normAlias) || normAlias.includes(normBase)) continue;
    if (/\b(comun|de jardin|de interior|ornamental|enano|enana)\b/.test(normAlias)) continue;
    return trimmed;
  }
  return null;
}

export function buildPlantTitle(plant: PlantProfile): string {
  const isSafeForPets = plant.toxicity.gatos === 'safe' && plant.toxicity.perros === 'safe';
  const question = isSafeForPets
    ? '¿Segura para Gatos y Perros?'
    : '¿Tóxica para Gatos y Perros?';

  const shortName = stripParens(plant.commonName);
  const primaryShort = getPrimaryShortName(plant.commonName);
  const curated = PREFERRED_TITLE_LABELS[plant.slug];

  const labels: string[] = [];
  if (curated) {
    labels.push(curated);
  } else {
    const alias = pickHelpfulAlias(plant, shortName);
    if (alias) {
      const combined = `${shortName} (${alias})`;
      // Only prefer combined with alias if it fits WITH brand OR clearly enriches a short commonName
      if (`${combined}: ${question}${BRAND_SUFFIX}`.length <= TITLE_MAX) {
        labels.push(combined);
      }
    }
  }

  if (!labels.includes(shortName)) labels.push(shortName);
  if (!labels.includes(primaryShort)) labels.push(primaryShort);

  for (const label of labels) {
    const withBrand = `${label}: ${question}${BRAND_SUFFIX}`;
    if (withBrand.length <= TITLE_MAX) return withBrand;
    const withoutBrand = `${label}: ${question}`;
    if (withoutBrand.length <= TITLE_MAX) return withoutBrand;
  }

  const maxLabelLen = TITLE_MAX - question.length - 2;
  const trimmedLabel = primaryShort.slice(0, maxLabelLen).trim();
  return `${trimmedLabel}: ${question}`;
}

function compactScientificName(scientificName: string): string {
  return scientificName.split('/')[0].replace(/\s*\([^)]*\)\s*/g, '').trim();
}

function shortSafetyWord(level: SafetyLevel): string {
  return level === 'caution' ? 'Precaución' : SAFETY_LABELS[level];
}

const DESC_MIN = 115;
const DESC_MAX = 158;

export function buildPlantDescription(
  plant: PlantProfile,
  allPlants: readonly PlantProfile[],
): string {
  const isSafeAll =
    plant.toxicity.perros === 'safe' &&
    plant.toxicity.gatos === 'safe' &&
    plant.toxicity.ninos === 'safe';

  const isLethalAll =
    plant.toxicity.perros === 'lethal' &&
    plant.toxicity.gatos === 'lethal' &&
    plant.toxicity.ninos === 'lethal';

  const bySlug = new Map(allPlants.map((p) => [p.slug, p]));
  const firstAlt = plant.safeAlternatives
    .map((s) => bySlug.get(s))
    .find((p): p is PlantProfile => Boolean(p));
  const altName = firstAlt ? getPrimaryShortName(firstAlt.commonName) : '';

  const shortName = stripParens(plant.commonName);
  const primaryShort = getPrimaryShortName(plant.commonName);
  const sci = compactScientificName(plant.scientificName);

  const fullVerdict = `Perros: ${SAFETY_LABELS[plant.toxicity.perros]}, Gatos: ${SAFETY_LABELS[plant.toxicity.gatos]}, Niños: ${SAFETY_LABELS[plant.toxicity.ninos]}.`;
  const compactVerdict = `Perros: ${shortSafetyWord(plant.toxicity.perros)}, Gatos: ${shortSafetyWord(plant.toxicity.gatos)}, Niños: ${shortSafetyWord(plant.toxicity.ninos)}.`;

  const candidates: string[] = [];

  if (isSafeAll) {
    if (altName) {
      candidates.push(
        `${shortName} (${sci}) según ASPCA: Segura para perros, gatos y niños. Revisa síntomas leves, luz ideal y especies afines como ${altName}.`,
        `${primaryShort} (${sci}) según ASPCA: Segura para perros, gatos y niños. Consulta síntomas leves, cuidados y especies afines como ${altName}.`,
      );
    }
    candidates.push(
      `${shortName} (${sci}) según ASPCA: Segura para perros, gatos y niños. Consulta ficha botánica, síntomas leves de ingesta y cuidados en casa.`,
      `${primaryShort} (${sci}) según ASPCA: Segura para perros, gatos y niños. Revisa ficha toxicológica, luz recomendada y alternativas pet-friendly.`,
      `${primaryShort} según ASPCA: Segura para perros, gatos y niños. Consulta síntomas leves por fibra vegetal, luz recomendada y cuidados seguros.`,
    );
  } else if (isLethalAll) {
    if (altName) {
      candidates.push(
        `${shortName} (${sci}) según ASPCA: Peligro grave para perros, gatos y niños. Síntomas, urgencias y reemplazo seguro: ${altName}.`,
        `${primaryShort} (${sci}) ASPCA: Peligro grave para perros, gatos y niños. Síntomas, urgencias y reemplazo seguro: ${altName}.`,
        `${primaryShort} según ASPCA: Peligro grave para perros, gatos y niños. Consulta síntomas, urgencias y reemplazo seguro: ${altName}.`,
      );
    }
    candidates.push(
      `${shortName} (${sci}) según ASPCA: Peligro grave para perros, gatos y niños. Consulta síntomas de toxicidad, urgencias y reemplazos seguros.`,
      `${primaryShort} según ASPCA: Peligro grave para perros, gatos y niños. Consulta síntomas de toxicidad, primeros auxilios y reemplazos seguros.`,
    );
  } else {
    if (altName) {
      candidates.push(
        `${shortName} (${sci}) según ASPCA: ${fullVerdict} Síntomas, primeros auxilios y reemplazo seguro: ${altName}.`,
        `${shortName} (${sci}) ASPCA: ${compactVerdict} Síntomas, primeros auxilios y reemplazo seguro: ${altName}.`,
        `${primaryShort} (${sci}) ASPCA: ${compactVerdict} Síntomas, primeros auxilios y reemplazo seguro: ${altName}.`,
        `${primaryShort} según ASPCA: ${fullVerdict} Consulta síntomas, primeros auxilios y reemplazo seguro: ${altName}.`,
        `${primaryShort} según ASPCA: ${compactVerdict} Consulta síntomas, primeros auxilios y reemplazo seguro: ${altName}.`,
        `${primaryShort} (ASPCA): ${compactVerdict} Síntomas, primeros auxilios y reemplazo seguro: ${altName}.`,
        `${primaryShort} (ASPCA): ${compactVerdict} Síntomas, urgencias y reemplazo: ${altName}.`,
      );
    }
    candidates.push(
      `${shortName} (${sci}) según ASPCA: ${fullVerdict} Consulta síntomas reportados, primeros auxilios y reemplazos seguros.`,
      `${primaryShort} (${sci}) ASPCA: ${compactVerdict} Consulta síntomas reportados, primeros auxilios y reemplazos seguros.`,
      `${primaryShort} según ASPCA: ${fullVerdict} Consulta síntomas reportados, primeros auxilios y reemplazos seguros en casa.`,
      `${primaryShort} (ASPCA): ${compactVerdict} Consulta síntomas, primeros auxilios y reemplazos seguros.`,
    );
  }

  for (const candidate of candidates) {
    if (candidate.length >= DESC_MIN && candidate.length <= DESC_MAX) {
      return candidate;
    }
  }

  // Secondary pass: pick the longest candidate <= DESC_MAX, padding cleanly if < DESC_MIN
  const underMax = candidates.filter((c) => c.length <= DESC_MAX).sort((a, b) => b.length - a.length);
  if (underMax.length > 0) {
    let best = underMax[0];
    if (best.length < DESC_MIN) {
      const additions = [
        ' Audita tu hogar gratis.',
        ' Ficha verificada en JardínSeguro.',
        ' Guía práctica para hogares con mascotas.',
      ];
      for (const add of additions) {
        if (best.length + add.length <= DESC_MAX && best.length + add.length >= DESC_MIN) {
          return `${best}${add}`;
        }
      }
      for (const add of additions) {
        if (best.length + add.length <= DESC_MAX) {
          best = `${best}${add}`;
          if (best.length >= DESC_MIN) return best;
        }
      }
    }
    return best;
  }

  const fallback = candidates[candidates.length - 1];
  const cut = fallback.slice(0, DESC_MAX - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > 0 ? cut.slice(0, lastSpace) : cut).trim()}.`;
}
