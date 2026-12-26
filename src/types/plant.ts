export type SafetyLevel = 'safe' | 'caution' | 'toxic' | 'lethal';
export type HabitatType = 'interior' | 'exterior' | 'ambos';
export type MemberType = 'perros' | 'gatos' | 'ninos';

export type PlantCategory =
  | 'hojas-interior'
  | 'flores-bulbos'
  | 'suculentas-cactus'
  | 'palmeras-bambu'
  | 'helechos-aire'
  | 'aromaticas-huerto'
  | 'arbustos-jardin'
  | 'trepadoras-enredaderas'
  | 'arboles-frutales'
  | 'estacionales-navidad';

export interface PlantProfile {
  readonly slug: string;
  readonly commonName: string;
  readonly regionalAliases: readonly string[];
  readonly scientificName: string;
  readonly family: string;
  readonly habitat: HabitatType;
  readonly lightNeed: string;
  readonly toxicity: {
    readonly perros: SafetyLevel;
    readonly gatos: SafetyLevel;
    readonly ninos: SafetyLevel;
  };
  readonly toxicPrinciple: string;
  readonly summary: string;
  readonly symptoms: readonly string[];
  readonly firstAid: string;
  readonly safeAlternatives: readonly string[];
  readonly sourceName: string;
  readonly sourceUrl: string;
  readonly leafAccent: string;
}
