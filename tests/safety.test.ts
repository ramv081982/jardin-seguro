import { describe, expect, it } from 'vitest';
import { ALL_PLANTS, ALL_SAFE_PLANTS, ALL_TOXIC_PLANTS, getPlantBySlug } from '../src/data/plants';
import { getPlantPhoto } from '../src/data/plantImages';
import { evaluateGarden, getPlantCategory, matchesPlantQuery, PLANT_CATEGORIES } from '../src/lib/safetyEngine';

describe('JardínSeguro Botanical Toxicology Integrity', () => {
  it('contains 130 unique ASPCA-verified plants (65 toxic/caution + 65 safe) across all 10 botanical categories', () => {
    expect(ALL_TOXIC_PLANTS.length).toBe(65);
    expect(ALL_SAFE_PLANTS.length).toBe(65);
    expect(ALL_PLANTS.length).toBe(130);
    expect(PLANT_CATEGORIES.length).toBe(10);
    const slugs = new Set(ALL_PLANTS.map((p) => p.slug));
    expect(slugs.size).toBe(130);

    const catCounts = new Map<string, number>();
    for (const p of ALL_PLANTS) {
      const cat = getPlantCategory(p);
      catCounts.set(cat, (catCounts.get(cat) ?? 0) + 1);
    }
    for (const c of PLANT_CATEGORIES) {
      expect(catCounts.get(c.id) ?? 0).toBeGreaterThanOrEqual(6);
    }

    for (const p of ALL_PLANTS) {
      expect(p.sourceUrl.startsWith('https://')).toBe(true);
      expect(getPlantPhoto(p.slug)?.url.startsWith('https://')).toBe(true);
      expect(p.scientificName.length).toBeGreaterThan(3);
      expect(p.symptoms.length).toBeGreaterThanOrEqual(1);
      for (const altSlug of p.safeAlternatives) {
        expect(getPlantBySlug(altSlug)).toBeDefined();
      }
    }
  });

  it('matches regional aliases accent-insensitively', () => {
    const poto = getPlantBySlug('poto-telefono');
    expect(poto).toBeDefined();
    expect(matchesPlantQuery(poto!, 'telefono')).toBe(true);
    expect(matchesPlantQuery(poto!, 'Epipremnum')).toBe(true);
  });

  it('evaluates household risk accurately for cats vs dogs', () => {
    const lily = getPlantBySlug('lirio-asiatico')!;
    const calathea = getPlantBySlug('calathea-orbifolia')!;

    const catAudit = evaluateGarden([lily, calathea], ['gatos']);
    expect(catAudit.lethalCount).toBe(1);
    expect(catAudit.safeCount).toBe(1);
    expect(catAudit.overallStatus).toBe('danger');

    const safeAudit = evaluateGarden([calathea], ['perros', 'gatos', 'ninos']);
    expect(safeAudit.overallStatus).toBe('safe');
    expect(safeAudit.scorePercent).toBe(100);
  });
});
