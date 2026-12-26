import type { PlantProfile } from '../types/plant';
import { TOXIC_PLANTS } from './plantsToxic';
import { SAFE_PLANTS } from './plantsSafe';

export const ALL_PLANTS: readonly PlantProfile[] = [...TOXIC_PLANTS, ...SAFE_PLANTS];

export function getPlantBySlug(slug: string): PlantProfile | undefined {
  return ALL_PLANTS.find((p) => p.slug === slug);
}

export function getPlantsBySlugs(slugs: readonly string[]): readonly PlantProfile[] {
  const bySlug = new Map(ALL_PLANTS.map((p) => [p.slug, p]));
  return slugs.map((s) => bySlug.get(s)).filter((p): p is PlantProfile => Boolean(p));
}
