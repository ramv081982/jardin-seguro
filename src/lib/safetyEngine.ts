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
