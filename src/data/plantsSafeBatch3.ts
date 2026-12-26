import type { PlantProfile } from '../types/plant';

export const SAFE_PLANTS_BATCH_3: readonly PlantProfile[] = [
  {
    slug: 'clavel-del-aire-tillandsia',
    commonName: 'Clavel del Aire o Tillandsia',
    regionalAliases: [
      'Tillandsia',
      'Pluma rosa',
      'Clavel del aire',
      'Planta de aire',
      'Bromelia pluma rosa',
    ],
    scientificName: 'Tillandsia cyanea',
    family: 'Bromeliaceae',
    habitat: 'interior',
    lightNeed: 'Luz indirecta brillante y buena ventilación, sin sol fuerte',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Bromelia epífita muy apreciada por su bráctea rosada en forma de abanico y sus pequeñas flores violetas. No contiene toxinas y es segura para convivir con perros, gatos y niños.',
    symptoms: [
      'Sin efectos tóxicos conocidos en perros, gatos ni niños',
      'Leve molestia estomacal si una mascota mastica varias hojas fibrosas',
    ],
    firstAid:
      'Retira los restos vegetales de la boca, ofrece agua fresca y verifica que la planta no haya sido pulverizada con fertilizantes foliares recientes.',
    safeAlternatives: ['bromelia-guzmania', 'orquidea-phalaenopsis', 'cinta-mala-madre'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/bromeliad',
    leafAccent: '#B84A7E',
  },
  {
    slug: 'hypoestes-hoja-pecosa',
    commonName: 'Hypoestes o Planta Polka Dot',
    regionalAliases: [
      'Hoja de sangre',
      'Planta de lunares',
      'Hoja pecosa',
      'Paleta de pintor',
      'Hipoestes',
    ],
    scientificName: 'Hypoestes phyllostachya',
    family: 'Acanthaceae',
    habitat: 'interior',
    lightNeed: 'Luz indirecta brillante para conservar el color de sus manchas',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Pequeña planta ornamental famosa por sus hojas salpicadas de rosa, rojo o blanco. Es completamente segura para mascotas y niños, ideal para escritorios, estanterías y terrarios luminosos.',
    symptoms: [
      'No produce intoxicación en perros, gatos ni niños',
      'Vómito o diarrea leves solo si una mascota ingiere una gran cantidad de hojas',
    ],
    firstAid:
      'Ofrece agua fresca, retira los restos de sustrato si excavó la maceta y observa durante unas horas que el apetito se mantenga normal.',
    safeAlternatives: ['peperomia-sandia', 'violeta-africana', 'maranta-planta-oracion'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/polka-dot-plant',
    leafAccent: '#C45B7A',
  },
  {
    slug: 'gloxinia',
    commonName: 'Gloxinia',
    regionalAliases: [
      'Gloxinia de interior',
      'Campana de terciopelo',
      'Sinningia',
      'Violeta brasileña',
      'Flor de terciopelo',
    ],
    scientificName: 'Sinningia speciosa',
    family: 'Gesneriaceae',
    habitat: 'interior',
    lightNeed: 'Luz indirecta abundante, protegida del sol directo del mediodía',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Planta bulbosa de hojas aterciopeladas y flores grandes en forma de campana en tonos púrpura, rojo o rosa. Al igual que su pariente la violeta africana, es totalmente apta para hogares con mascotas y niños.',
    symptoms: [
      'Sin toxicidad reportada en perros, gatos ni niños',
      'Irritación digestiva leve si se mastican muchas hojas o pétalos',
    ],
    firstAid:
      'Limpia suavemente los restos de hoja de la boca, ofrece agua limpia y comprueba que no haya ingerido abono del sustrato.',
    safeAlternatives: ['violeta-africana', 'gerbera', 'orquidea-phalaenopsis'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/gloxinia',
    leafAccent: '#7C4B8E',
  },
  {
    slug: 'sempervivum-siempreviva',
    commonName: 'Siempreviva o Gallina y Pollitos',
    regionalAliases: [
      'Gallina y pollitos',
      'Siempreviva mayor',
      'Rosa de piedra',
      'Flor de tejado',
      'Hierba puntera',
    ],
    scientificName: 'Sempervivum tectorum',
    family: 'Crassulaceae',
    habitat: 'exterior',
    lightNeed: 'Sol directo abundante o semisombra muy luminosa',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Suculenta muy resistente al frío y a la sequía que forma rosetas compactas rodeadas de hijuelos. Es una opción segura para balcones, rocallas y jardines donde juegan mascotas o niños.',
    symptoms: [
      'No es tóxica para perros, gatos ni niños',
      'Malestar digestivo leve si una mascota muerde y traga varias rosetas carnosas',
    ],
    firstAid:
      'Retira restos de hojas o gravilla decorativa de la boca, ofrece agua fresca y evita usar fertilizantes granulados al alcance de las mascotas.',
    safeAlternatives: ['haworthia-cebra', 'cola-de-burro', 'hoya-flor-de-cera'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/hens-and-chicks',
    leafAccent: '#6B8E5E',
  },
  {
    slug: 'stromanthe-triostar',
    commonName: 'Stromanthe Triostar',
    regionalAliases: [
      'Estromante triostar',
      'Stromanthe tricolor',
      'Calathea triostar',
      'Planta tricolor',
      'Stromanthe sanguinea',
    ],
    scientificName: 'Stromanthe sanguinea',
    family: 'Marantaceae',
    habitat: 'interior',
    lightNeed: 'Luz indirecta media a brillante y humedad ambiental alta',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Destaca por su follaje alargado con vetas verdes, crema y rosa intenso en el envés. Pertenece a la misma familia que las calatheas y marantas, por lo que es una planta llamativa y segura para toda la familia.',
    symptoms: [
      'Sin efectos tóxicos en perros, gatos ni niños',
      'Regurgitación ocasional si un gato mastica varias hojas por curiosidad',
    ],
    firstAid:
      'Ofrece agua fresca, revisa que no queden trozos grandes de hoja en la boca y asegúrate de no aplicar abrillantadores en el follaje.',
    safeAlternatives: ['calathea-orbifolia', 'maranta-planta-oracion', 'palma-de-salon'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/calathea',
    leafAccent: '#A64B63',
  },
  {
    slug: 'ctenanthe',
    commonName: 'Ctenanthe o Planta Espina de Pescado',
    regionalAliases: [
      'Planta espina de pescado',
      'Ctenanthe burle-marxii',
      'Planta de la oración',
      'Calathea espina de pescado',
      'Amagris',
    ],
    scientificName: 'Ctenanthe burle-marxii',
    family: 'Marantaceae',
    habitat: 'interior',
    lightNeed: 'Luz indirecta suave a media, lejos de corrientes frías',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Planta de interior muy resistente dentro de la familia Marantaceae, reconocible por sus hojas ovaladas verde claro con franjas alternas oscuras. Es completamente segura para perros, gatos y niños.',
    symptoms: [
      'No causa intoxicación en perros, gatos ni niños',
      'Molestia gástrica pasajera solo ante la ingestión excesiva de hojas',
    ],
    firstAid:
      'Retira restos vegetales de la boca, proporciona agua limpia y vigila durante un par de horas si tu mascota comió gran cantidad de follaje.',
    safeAlternatives: ['maranta-planta-oracion', 'calathea-orbifolia', 'peperomia-sandia'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/prayer-plant',
    leafAccent: '#3B7A62',
  },
  {
    slug: 'cilantro',
    commonName: 'Cilantro',
    regionalAliases: [
      'Culantro',
      'Coriandro',
      'Perejil chino',
      'Cilandro',
      'Hierba cilantro',
    ],
    scientificName: 'Coriandrum sativum',
    family: 'Apiaceae',
    habitat: 'ambos',
    lightNeed: 'Sol suave de mañana o luz brillante en ventana o balcón',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Hierba culinaria aromática muy cultivada en cocinas y huertos urbanos. Tanto sus hojas frescas como sus tallos tiernos son seguros para perros, gatos y niños.',
    symptoms: [
      'Sin toxicidad conocida en perros, gatos ni niños',
      'Heces blandas o leve malestar digestivo si una mascota devora toda la maceta',
    ],
    firstAid:
      'Ofrece agua fresca y comprueba que la maceta no tenga restos de abonos químicos o tierra tratada con pesticidas.',
    safeAlternatives: ['albahaca', 'romero', 'hierbabuena-menta'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/cilantro',
    leafAccent: '#4F9A53',
  },
  {
    slug: 'salvia-comun',
    commonName: 'Salvia Común',
    regionalAliases: [
      'Salvia',
      'Salvia culinaria',
      'Salvia de jardín',
      'Salvia oficial',
      'Té indígena',
    ],
    scientificName: 'Salvia officinalis',
    family: 'Lamiaceae',
    habitat: 'exterior',
    lightNeed: 'Pleno sol durante al menos 5 horas diarias y buen drenaje',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Arbusto aromático de hojas verde grisáceo y textura suave, muy usado en cocina y jardines mediterráneos. Es segura para mascotas y niños, siempre evitando aceites esenciales concentrados.',
    symptoms: [
      'No provoca intoxicación al masticar hojas frescas en perros, gatos ni niños',
      'Leve molestia gastrointestinal si se consume en grandes cantidades',
    ],
    firstAid:
      'Ofrece agua fresca y asegúrate de que la exposición haya sido a la planta natural y no a aceite esencial puro de salvia.',
    safeAlternatives: ['romero', 'albahaca', 'hierbabuena-menta'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/sage',
    leafAccent: '#6E8F7B',
  },
  {
    slug: 'tomillo',
    commonName: 'Tomillo',
    regionalAliases: [
      'Tomillo común',
      'Tomillo de jardín',
      'Tomillo culinario',
      'Timo',
      'Tremoncillo',
    ],
    scientificName: 'Thymus vulgaris',
    family: 'Lamiaceae',
    habitat: 'ambos',
    lightNeed: 'Pleno sol y sustrato ligero con excelente drenaje',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Hierba aromática perenne de porte bajo, ideal para macetas de cocina y jardineras soleadas. Es completamente segura para perros, gatos y niños, a diferencia del tomillo español (Coleus amboinicus), que sí resulta tóxico.',
    symptoms: [
      'Sin efectos tóxicos en perros, gatos ni niños',
      'Leve irritación digestiva solo tras la ingestión de grandes cantidades de ramas',
    ],
    firstAid:
      'Ofrece agua limpia y confirma que se trata de Thymus vulgaris y no de especies confundidas popularmente como tomillo español.',
    safeAlternatives: ['romero', 'albahaca', 'hierbabuena-menta'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/thyme',
    leafAccent: '#587E52',
  },
  {
    slug: 'eneldo',
    commonName: 'Eneldo',
    regionalAliases: [
      'Aneto',
      'Hinojo hediondo',
      'Eneldo común',
      'Eneldo de huerta',
      'Hierba eneldo',
    ],
    scientificName: 'Anethum graveolens',
    family: 'Apiaceae',
    habitat: 'ambos',
    lightNeed: 'Sol directo abundante y protección frente a vientos fuertes',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Hierba aromática de follaje plumoso y aroma fresco, muy fácil de cultivar en macetas profundas o huertos caseros. Es segura para perros, gatos y niños.',
    symptoms: [
      'No es tóxica para perros, gatos ni niños',
      'En casos poco frecuentes, leve enrojecimiento cutáneo por contacto prolongado con sus aceites naturales',
    ],
    firstAid:
      'Lava la piel con agua tibia si hubo contacto prolongado y ofrece agua fresca si tu mascota comió gran cantidad de tallos.',
    safeAlternatives: ['albahaca', 'romero', 'hierbabuena-menta'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/dill',
    leafAccent: '#5A9B68',
  },
  {
    slug: 'melisa-toronjil',
    commonName: 'Melisa o Toronjil',
    regionalAliases: [
      'Toronjil',
      'Hoja de limón',
      'Limoncillo',
      'Hierba limonera de jardín',
      'Citronela común',
    ],
    scientificName: 'Melissa officinalis',
    family: 'Lamiaceae',
    habitat: 'ambos',
    lightNeed: 'Sol suave de mañana o semisombra luminosa',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Planta aromática de agradable olor cítrico que suele cultivarse para infusiones y huertos en balcón. Es totalmente segura para perros, gatos y niños.',
    symptoms: [
      'Sin efectos tóxicos conocidos en perros, gatos ni niños',
      'Malestar estomacal leve únicamente si una mascota ingiere una cantidad excesiva de hojas',
    ],
    firstAid:
      'Proporciona agua fresca y revisa que la planta no haya recibido tratamientos insecticidas ni abonos químicos recientes.',
    safeAlternatives: ['hierbabuena-menta', 'albahaca', 'romero'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/lemon-balm',
    leafAccent: '#74A64A',
  },
  {
    slug: 'hierba-gatera-catnip',
    commonName: 'Hierba Gatera o Catnip',
    regionalAliases: [
      'Catnip',
      'Menta gatuna',
      'Nébeda',
      'Albahaca de gatos',
      'Hierba de los gatos',
    ],
    scientificName: 'Nepeta cataria',
    family: 'Lamiaceae',
    habitat: 'ambos',
    lightNeed: 'Sol directo o semisombra muy luminosa',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA; contiene nepetalactona inocua)',
    summary:
      'Famosa por despertar euforia o relajación temporal en muchos gatos gracias a la nepetalactona. Es segura para gatos, perros y niños, aunque conviene dosificarla para evitar empachos.',
    symptoms: [
      'No es tóxica para gatos, perros ni niños',
      'Excitación breve o somnolencia normal en gatos al olerla, y vómito leve solo si comen demasiada cantidad',
    ],
    firstAid:
      'Retira la maceta si tu gato ya comió bastante, ofrece agua fresca y déjalo descansar en un lugar tranquilo durante 15 a 30 minutos.',
    safeAlternatives: ['hierbabuena-menta', 'albahaca', 'cinta-mala-madre'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/catnip',
    leafAccent: '#659676',
  },
  {
    slug: 'jazmin-estrellado',
    commonName: 'Jazmín Estrellado o Falso Jazmín',
    regionalAliases: [
      'Falso jazmín',
      'Jazmín de leche',
      'Jazmín trepador',
      'Traquelospermo',
      'Jazmín de hélice',
    ],
    scientificName: 'Trachelospermum jasminoides',
    family: 'Apocynaceae',
    habitat: 'exterior',
    lightNeed: 'Sol directo o semisombra luminosa en muros y pérgolas',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Trepadora perenne de flores blancas muy fragantes en forma de estrella. Es una excelente alternativa segura frente al jazmín amarillo o de Carolina (Gelsemium sempervirens), que sí es peligroso.',
    symptoms: [
      'No causa intoxicación en perros, gatos ni niños',
      'Leve malestar digestivo si una mascota mastica muchas hojas o tallos con savia lechosa',
    ],
    firstAid:
      'Limpia cualquier resto de savia en labios o patas con agua tibia, ofrece agua fresca y verifica la especie exacta si proviene de un vivero.',
    safeAlternatives: ['rosa-comun', 'hoya-flor-de-cera', 'palma-areca'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/star-jasmine',
    leafAccent: '#3C7A47',
  },
  {
    slug: 'pata-de-canguro-helecho',
    commonName: 'Helecho Pata de Conejo',
    regionalAliases: [
      'Helecho pata de canguro',
      'Helecho pata de liebre',
      'Helecho davalia',
      'Pata de araña',
      'Helecho rizomatoso',
    ],
    scientificName: 'Davallia fejeensis',
    family: 'Davalliaceae',
    habitat: 'interior',
    lightNeed: 'Luz indirecta media y humedad ambiental moderada a alta',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Helecho ornamental muy llamativo por sus rizomas peludos que sobresalen del borde de la maceta y sus frondas finamente recortadas. Es un helecho verdadero totalmente seguro para mascotas y niños.',
    symptoms: [
      'Sin toxicidad reportada en perros, gatos ni niños',
      'Regurgitación o diarrea leve solo si una mascota ingiere abundantes frondas',
    ],
    firstAid:
      'Retira restos de frondas o fibras de la boca, ofrece agua limpia y coloca la maceta en altura si tus mascotas muerden los rizomas.',
    safeAlternatives: ['helecho-de-boston', 'cinta-mala-madre', 'palma-de-salon'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/dainty-rabbits-foot-fern',
    leafAccent: '#418259',
  },
  {
    slug: 'peperomia-obtusifolia',
    commonName: 'Peperomia Hoja Redonda',
    regionalAliases: [
      'Baby rubber plant',
      'Peperomia obtusifolia',
      'Falso gomero',
      'Peperomia cucharita',
      'Peperomia de hoja gruesa',
    ],
    scientificName: 'Peperomia obtusifolia',
    family: 'Piperaceae',
    habitat: 'interior',
    lightNeed: 'Luz indirecta media a brillante, sin sol directo intenso',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Planta compacta de hojas gruesas, brillantes y redondeadas que recuerda en miniatura al ficus elástica, pero sin su savia tóxica. Es muy resistente y 100% segura para perros, gatos y niños.',
    symptoms: [
      'Sin efectos tóxicos conocidos en perros, gatos ni niños',
      'Leve molestia estomacal si una mascota muerde y traga varias hojas carnosas',
    ],
    firstAid:
      'Ofrece agua fresca, retira fragmentos grandes de hoja de la boca y comprueba que no haya ingerido perlita ni fertilizante del sustrato.',
    safeAlternatives: ['peperomia-sandia', 'pachira-arbol-dinero', 'hoya-flor-de-cera'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/american-rubber-plant',
    leafAccent: '#2B6E4F',
  },
];
