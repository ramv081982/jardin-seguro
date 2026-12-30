import { describe, expect, it } from 'vitest';
import { ALL_PLANTS, ALL_SAFE_PLANTS, ALL_TOXIC_PLANTS, getPlantBySlug } from '../src/data/plants';
import { getPlantPhoto } from '../src/data/plantImages';
import {
  buildPlantDescription,
  buildPlantTitle,
  getFilteredHubPlants,
  PET_HUBS,
} from '../src/lib/plantSeo';
import {
  evaluateGarden,
  getPlantCategory,
  matchesPlantQuery,
  PLANT_CATEGORIES,
  SAFETY_RANK,
} from '../src/lib/safetyEngine';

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

  it('generates 130 unique SEO titles (28..65 chars) and descriptions (115..158 chars) with ASPCA and Gatos y Perros', () => {
    const titles = new Set<string>();
    for (const plant of ALL_PLANTS) {
      const title = buildPlantTitle(plant);
      const desc = buildPlantDescription(plant, ALL_PLANTS);

      expect(title.length, `${plant.slug} title "${title}"`).toBeGreaterThanOrEqual(28);
      expect(title.length, `${plant.slug} title "${title}"`).toBeLessThanOrEqual(65);
      expect(title, `${plant.slug} title`).toContain('Gatos y Perros');
      expect(title, `${plant.slug} title`).not.toContain('—');
      expect(titles.has(title), `duplicate title "${title}"`).toBe(false);
      titles.add(title);

      expect(desc.length, `${plant.slug} desc "${desc}"`).toBeGreaterThanOrEqual(115);
      expect(desc.length, `${plant.slug} desc "${desc}"`).toBeLessThanOrEqual(158);
      expect(desc, `${plant.slug} desc`).toContain('ASPCA');
      expect(desc.toLowerCase(), `${plant.slug} desc`).toContain('perros');
      expect(desc.toLowerCase(), `${plant.slug} desc`).toContain('gatos');
      expect(desc.toLowerCase(), `${plant.slug} desc`).toContain('niños');
      expect(desc, `${plant.slug} desc`).not.toContain('—');
      expect(desc, `${plant.slug} desc should not end abruptly`).not.toMatch(/\s+(y|de|en|para|con|o)\.$/i);
    }

    expect(buildPlantTitle(getPlantBySlug('monstera-costilla-de-adan')!)).toContain('Monstera (Costilla de Adán)');
    expect(buildPlantTitle(getPlantBySlug('poto-telefono')!)).toContain('Potus');
    expect(buildPlantTitle(getPlantBySlug('lengua-de-suegra')!)).toContain('Sansevieria');
  });

  it('filters all 5 pet and child hub lists accurately and orders toxic hubs by severity first', () => {
    expect(PET_HUBS.length).toBe(5);
    const safeCats = getFilteredHubPlants(ALL_PLANTS, 'gatos', 'safe');
    const toxicCats = getFilteredHubPlants(ALL_PLANTS, 'gatos', 'toxic');
    const safeDogs = getFilteredHubPlants(ALL_PLANTS, 'perros', 'safe');
    const toxicDogs = getFilteredHubPlants(ALL_PLANTS, 'perros', 'toxic');
    const safeKids = getFilteredHubPlants(ALL_PLANTS, 'ninos', 'safe');

    expect(safeCats.length + toxicCats.length).toBe(ALL_PLANTS.length);
    expect(safeDogs.length + toxicDogs.length).toBe(ALL_PLANTS.length);
    expect(safeKids.length).toBeGreaterThan(65);

    for (let i = 1; i < toxicCats.length; i += 1) {
      expect(SAFETY_RANK[toxicCats[i - 1].toxicity.gatos]).toBeGreaterThanOrEqual(
        SAFETY_RANK[toxicCats[i].toxicity.gatos],
      );
    }
    for (let i = 1; i < toxicDogs.length; i += 1) {
      expect(SAFETY_RANK[toxicDogs[i - 1].toxicity.perros]).toBeGreaterThanOrEqual(
        SAFETY_RANK[toxicDogs[i].toxicity.perros],
      );
    }
  });
});
