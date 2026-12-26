import { describe, expect, it } from 'vitest';
import { ALL_PLANTS, ALL_SAFE_PLANTS, ALL_TOXIC_PLANTS, getPlantBySlug } from '../src/data/plants';
import { evaluateGarden, matchesPlantQuery } from '../src/lib/safetyEngine';

describe('JardínSeguro Botanical Toxicology Integrity', () => {
  it('contains 100 unique ASPCA-verified plants (50 toxic/caution + 50 safe)', () => {
    expect(ALL_TOXIC_PLANTS.length).toBe(50);
    expect(ALL_SAFE_PLANTS.length).toBe(50);
    expect(ALL_PLANTS.length).toBe(100);
    const slugs = new Set(ALL_PLANTS.map((p) => p.slug));
    expect(slugs.size).toBe(100);

    for (const p of ALL_PLANTS) {
      expect(p.sourceUrl.startsWith('https://')).toBe(true);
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
