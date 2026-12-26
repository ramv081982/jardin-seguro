import fs from 'node:fs';
import path from 'node:path';

const dataDir = path.resolve('src/data');
const files = [
  'plantsToxic.ts',
  'plantsToxicBatch2.ts',
  'plantsToxicBatch3.ts',
  'plantsToxicBatch4.ts',
  'plantsSafe.ts',
  'plantsSafeBatch2.ts',
  'plantsSafeBatch3.ts',
  'plantsSafeBatch4.ts',
];

const plants = [];
for (const file of files) {
  const txt = fs.readFileSync(path.join(dataDir, file), 'utf8');
  const blocks = txt.split(/slug:\s*'/g).slice(1);
  for (const b of blocks) {
    const slug = b.slice(0, b.indexOf("'"));
    const commonMatch = b.match(/commonName:\s*'([^']+)'/);
    const sciMatch = b.match(/scientificName:\s*'([^']+)'/);
    if (slug && sciMatch) {
      plants.push({
        slug,
        commonName: commonMatch ? commonMatch[1] : slug,
        scientificName: sciMatch[1],
      });
    }
  }
}

console.log(`Parsed ${plants.length} plants.`);

function cleanScientificCandidates(sci) {
  const base = sci
    .replace(/\s*\(.*?\)/g, '')
    .split('/')[0]
    .replace(/\s+spp\.?/i, '')
    .replace(/\s+x\s+/i, ' × ')
    .trim();
  const candidates = [base];
  if (base.includes('×')) candidates.push(base.replace(' × ', ' '));
  const firstTwo = base.split(/\s+/).slice(0, 2).join(' ');
  if (firstTwo && !candidates.includes(firstTwo)) candidates.push(firstTwo);
  const genus = base.split(/\s+/)[0];
  if (genus && !candidates.includes(genus)) candidates.push(genus);
  return candidates;
}

async function fetchWikiSummary(lang, title) {
  const url = `https://${lang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/\s+/g, '_'))}`;
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'JardinSeguroAtlas/1.0 (https://jardinseguro.com; hola@jardinseguro.com)',
        Accept: 'application/json',
      },
    });
    if (!res.ok) return null;
    const data = await res.json();
    const imgUrl = data?.thumbnail?.source || data?.originalimage?.source;
    if (!imgUrl || imgUrl.endsWith('.svg') || imgUrl.includes('Map') || imgUrl.includes('map')) return null;
    // Upgrade Wikimedia thumbnail width to 640px for crisp cards & dossiers
    const sizedUrl = imgUrl.replace(/\/\d+px-/, '/640px-');
    return {
      url: sizedUrl,
      pageUrl: data?.content_urls?.desktop?.page || `https://${lang}.wikipedia.org/wiki/${encodeURIComponent(title)}`,
      credit: `Wikimedia Commons / Wikipedia (${lang.toUpperCase()})`,
    };
  } catch {
    return null;
  }
}

const existingPath = path.join(dataDir, 'plantImages.ts');
let results = {};
if (fs.existsSync(existingPath)) {
  const raw = fs.readFileSync(existingPath, 'utf8');
  const s = raw.indexOf('{', raw.indexOf('PLANT_PHOTOS'));
  const e = raw.indexOf(';\n\nexport function');
  if (s !== -1 && e !== -1) results = JSON.parse(raw.slice(s, e));
}
const missing = [];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

for (const cur of plants) {
  if (results[cur.slug]) continue;
  const candidates = cleanScientificCandidates(cur.scientificName);
  let found = null;
  for (const cand of candidates) {
    found = await fetchWikiSummary('en', cand);
    await sleep(180);
    if (found) break;
    found = await fetchWikiSummary('es', cand);
    await sleep(180);
    if (found) break;
  }
  if (!found) {
    found = await fetchWikiSummary('es', cur.commonName.split('/')[0].trim());
    await sleep(180);
  }
  if (found) {
    results[cur.slug] = found;
  } else {
    missing.push(`${cur.slug} (${cur.scientificName})`);
  }
}

const outLines = [
  'export interface PlantPhotoMeta {',
  '  readonly url: string;',
  '  readonly pageUrl: string;',
  '  readonly credit: string;',
  '}',
  '',
  'export const PLANT_PHOTOS: Record<string, PlantPhotoMeta> = ' + JSON.stringify(results, null, 2) + ';',
  '',
  'export function getPlantPhoto(slug: string): PlantPhotoMeta | undefined {',
  '  return PLANT_PHOTOS[slug];',
  '}',
  '',
];

fs.writeFileSync(path.join(dataDir, 'plantImages.ts'), outLines.join('\n'), 'utf8');
console.log(`MATCHED=${Object.keys(results).length}/${plants.length} MISSING=${missing.length}`);
if (missing.length > 0) console.log('MISSING_LIST:', missing.join(', '));
