import { describe, expect, it } from 'vitest';
import { ALL_PLANTS, getPlantBySlug } from '../src/data/plants';
import { TOXIC_PLANTS } from '../src/data/plantsToxic';
import { SAFE_PLANTS } from '../src/data/plantsSafe';
import { evaluateGarden, matchesPlantQuery } from '../src/lib/safetyEngine';

describe('JardínSeguro Botanical Toxicology Integrity', () => {
  it('contains 40 unique ASPCA-verified plants (20 toxic/caution + 20 safe)', () => {
    expect(TOXIC_PLANTS.length).toBe(20);
    expect(SAFE_PLANTS.length).toBe(20);
    expect(ALL_PLANTS.length).toBe(40);
    const slugs = new Set(ALL_PLANTS.map((p) => p.slug));
    expect(slugs.size).toBe(40);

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
