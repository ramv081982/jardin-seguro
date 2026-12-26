import type { PlantProfile } from '../types/plant';
import { TOXIC_PLANTS as TOXIC_BATCH_1 } from './plantsToxic';
import { TOXIC_PLANTS_BATCH_2 } from './plantsToxicBatch2';
import { TOXIC_PLANTS_BATCH_3 } from './plantsToxicBatch3';
import { TOXIC_PLANTS_BATCH_4 } from './plantsToxicBatch4';
import { SAFE_PLANTS as SAFE_BATCH_1 } from './plantsSafe';
import { SAFE_PLANTS_BATCH_2 } from './plantsSafeBatch2';
import { SAFE_PLANTS_BATCH_3 } from './plantsSafeBatch3';
import { SAFE_PLANTS_BATCH_4 } from './plantsSafeBatch4';

export const ALL_TOXIC_PLANTS: readonly PlantProfile[] = [
  ...TOXIC_BATCH_1,
  ...TOXIC_PLANTS_BATCH_2,
  ...TOXIC_PLANTS_BATCH_3,
  ...TOXIC_PLANTS_BATCH_4,
];

export const ALL_SAFE_PLANTS: readonly PlantProfile[] = [
  ...SAFE_BATCH_1,
  ...SAFE_PLANTS_BATCH_2,
  ...SAFE_PLANTS_BATCH_3,
  ...SAFE_PLANTS_BATCH_4,
];

export const ALL_PLANTS: readonly PlantProfile[] = [...ALL_TOXIC_PLANTS, ...ALL_SAFE_PLANTS];

export function getPlantBySlug(slug: string): PlantProfile | undefined {
  return ALL_PLANTS.find((p) => p.slug === slug);
}

export function getPlantsBySlugs(slugs: readonly string[]): readonly PlantProfile[] {
  const bySlug = new Map(ALL_PLANTS.map((p) => [p.slug, p]));
  return slugs.map((s) => bySlug.get(s)).filter((p): p is PlantProfile => Boolean(p));
}
