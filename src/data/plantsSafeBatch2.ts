import type { PlantProfile } from '../types/plant';

export const SAFE_PLANTS_BATCH_2: readonly PlantProfile[] = [
  {
    slug: 'girasol',
    commonName: 'Girasol',
    regionalAliases: [
      'Mirasol',
      'Flor del sol',
      'Maravilla de jardín',
      'Calom',
      'Girasol ornamental',
    ],
    scientificName: 'Helianthus annuus',
    family: 'Asteraceae',
    habitat: 'exterior',
    lightNeed: 'Pleno sol directo al menos 6 horas diarias',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Una de las flores más alegres y populares en jardines, balcones y ramos frescos. Tanto sus pétalos como sus hojas y tallos son seguros para perros, gatos y niños pequeños.',
    symptoms: [
      'Sin toxicidad registrada en perros, gatos ni niños',
      'Molestia digestiva leve si una mascota mastica tallos ásperos o come cáscaras de semillas con sal',
    ],
    firstAid:
      'Retira restos de tallo fibroso o cáscaras duras, ofrece agua fresca y comprueba que el ramo o la planta no tengan conservantes florales ni insecticidas.',
    safeAlternatives: ['gerbera', 'rosa-comun', 'bromelia-guzmania'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/sunflower',
    leafAccent: '#D49A1A',
  },
  {
    slug: 'calendula',
    commonName: 'Caléndula o Maravilla',
    regionalAliases: [
      'Maravilla',
      'Botón de oro de jardín',
      'Margarita naranja',
      'Mercadela',
      'Flor de muerto europea',
    ],
    scientificName: 'Calendula officinalis',
    family: 'Asteraceae',
    habitat: 'exterior',
    lightNeed: 'Sol directo o semisombra muy luminosa',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Planta floral de tonos amarillos y naranjas muy valorada en huertos urbanos y jardineras. Es completamente segura para mascotas y niños, siempre que se trate de Calendula officinalis y no de otras especies parecidas.',
    symptoms: [
      'No produce intoxicación en perros, gatos ni niños',
      'Posible malestar estomacal pasajero si se ingiere en grandes cantidades',
    ],
    firstAid:
      'Ofrece agua limpia y vigila que la planta no haya sido tratada con fungicidas o abonos químicos recientes.',
    safeAlternatives: ['gerbera', 'albahaca', 'romero'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/marigold',
    leafAccent: '#E07A22',
  },
  {
    slug: 'hibisco-cayena',
    commonName: 'Hibisco o Cayena',
    regionalAliases: [
      'Cayena',
      'Rosa de China',
      'Flor de Jamaica ornamental',
      'Pacífico',
      'Tulipán mexicano',
      'Cucarda',
    ],
    scientificName: 'Hibiscus syriacus / Hibiscus rosa-sinensis',
    family: 'Malvaceae',
    habitat: 'exterior',
    lightNeed: 'Pleno sol o luz exterior muy brillante',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Arbusto tropical de flores grandes y llamativas muy común en patios, terrazas y jardines soleados. Sus flores y hojas carecen de toxinas graves para perros, gatos y niños.',
    symptoms: [
      'Sin toxicidad grave en perros, gatos ni niños',
      'Leve irritación gástrica o vómito aislado si una mascota come muchas flores o brotes tiernos',
    ],
    firstAid:
      'Enjuaga los restos de pétalos si hay baba abundante, ofrece agua fresca y verifica que el arbusto no tenga restos de pesticidas contra pulgones.',
    safeAlternatives: ['rosa-comun', 'bromelia-guzmania', 'gerbera'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/hibiscus',
    leafAccent: '#C93B5B',
  },
  {
    slug: 'petunia',
    commonName: 'Petunia',
    regionalAliases: [
      'Petunia común',
      'Petunia colgante',
      'Surfinia',
      'Petunia de jardín',
      'Campanilla de balcón',
    ],
    scientificName: 'Petunia hybrida',
    family: 'Solanaceae',
    habitat: 'exterior',
    lightNeed: 'Pleno sol directo al menos 5 a 6 horas al día',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Una de las flores de temporada más buscadas para balcones y macetas colgantes por su floración abundante. A pesar de pertenecer a la familia Solanaceae, es segura para mascotas y niños.',
    symptoms: [
      'No causa envenenamiento en perros, gatos ni niños',
      'Leve malestar digestivo si una mascota ingiere gran cantidad de hojas o flores',
    ],
    firstAid:
      'Retira restos vegetales de la boca, da agua fresca y evita usar fertilizantes líquidos de floración en zonas accesibles para mascotas.',
    safeAlternatives: ['violeta-africana', 'gerbera', 'rosa-comun'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/petunia',
    leafAccent: '#8E44AD',
  },
  {
    slug: 'boca-de-dragon',
    commonName: 'Boca de Dragón',
    regionalAliases: [
      'Conejito',
      'Perrito',
      'Antirrino',
      'Flor de conejito',
      'Dragoncillo',
    ],
    scientificName: 'Antirrhinum majus',
    family: 'Plantaginaceae',
    habitat: 'exterior',
    lightNeed: 'Sol directo suave o semisombra luminosa',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Famosa por sus espigas florales de colores vivos que se abren al presionar suavemente los lados, lo que fascina a los niños. Es una excelente opción ornamental sin riesgo tóxico para mascotas.',
    symptoms: [
      'Sin efectos tóxicos conocidos en perros, gatos ni niños',
      'Regurgitación leve solo si se mastican varios tallos en exceso',
    ],
    firstAid:
      'Ofrece agua limpia y revisa que no haya tierra o fertilizante granulado alrededor de la maceta.',
    safeAlternatives: ['gerbera', 'rosa-comun', 'orquidea-phalaenopsis'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/garden-snapdragon',
    leafAccent: '#D9536F',
  },
  {
    slug: 'camelia',
    commonName: 'Camelia',
    regionalAliases: [
      'Camelia japonesa',
      'Rosa de invierno',
      'Camelia de jardín',
      'Flor de camelia',
    ],
    scientificName: 'Camellia japonica',
    family: 'Theaceae',
    habitat: 'exterior',
    lightNeed: 'Semisombra luminosa o sol suave de mañana',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Arbusto elegante de follaje verde oscuro brillante y flores que brotan entre el invierno y la primavera. Es segura para perros, gatos y niños, a diferencia de otros arbustos de jardín como la azalea o la adelfa.',
    symptoms: [
      'No provoca intoxicación en perros, gatos ni niños',
      'Malestar gastrointestinal leve si una mascota mastica muchas hojas coriáceas',
    ],
    firstAid:
      'Retira los fragmentos de hoja dura de la boca, ofrece agua fresca y vigila que no exista tratamiento con aceite mineral o acaricidas en el follaje.',
    safeAlternatives: ['rosa-comun', 'orquidea-phalaenopsis', 'violeta-africana'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/camellia',
    leafAccent: '#B83A5E',
  },
  {
    slug: 'helecho-culantrillo',
    commonName: 'Helecho Culantrillo',
    regionalAliases: [
      'Cabello de Venus',
      'Culantrillo de pozo',
      'Adianto',
      'Helecho cabello de ángel',
      'Helecho doncella',
    ],
    scientificName: 'Adiantum raddianum',
    family: 'Pteridaceae',
    habitat: 'interior',
    lightNeed: 'Luz indirecta media a baja con alta humedad ambiental',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Helecho delicado de tallos oscuros y frondas ligeras ideal para baños luminosos y estanterías interiores. Es completamente inocuo para perros, gatos curiosos y niños.',
    symptoms: [
      'Sin toxicidad reportada en perros, gatos ni niños',
      'Vómito leve por exceso de fibra solo si un gato mastica muchas frondas',
    ],
    firstAid:
      'Ofrece agua fresca y coloca la maceta en una repisa alta si tu gato tiende a mordisquear sus frondas delicadas.',
    safeAlternatives: ['helecho-de-boston', 'calathea-orbifolia', 'maranta-planta-oracion'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/maidenhair-fern',
    leafAccent: '#3A8E62',
  },
  {
    slug: 'helecho-nido-de-ave',
    commonName: 'Helecho Nido de Ave',
    regionalAliases: [
      'Nido de pájaro',
      'Asplenio',
      'Helecho asplenium',
      'Helecho lengua de ciervo',
    ],
    scientificName: 'Asplenium nidus',
    family: 'Aspleniaceae',
    habitat: 'interior',
    lightNeed: 'Luz indirecta media o sombra luminosa sin sol directo',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Helecho tropical de hojas anchas, onduladas y verde manzana que crecen en roseta desde un centro similar a un nido. Es 100 por ciento seguro para hogares con mascotas y niños.',
    symptoms: [
      'No es tóxico para perros, gatos ni niños',
      'Molestia digestiva leve y pasajera si se ingiere gran cantidad de follaje',
    ],
    firstAid:
      'Comprueba que no haya abrillantadores en las hojas ni bolitas de abono en el sustrato y ofrece agua fresca.',
    safeAlternatives: ['helecho-de-boston', 'calathea-orbifolia', 'peperomia-sandia'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/birds-nest-fern',
    leafAccent: '#69A84F',
  },
  {
    slug: 'pilea-dinero-china',
    commonName: 'Pilea o Planta del Dinero China',
    regionalAliases: [
      'Planta del dinero china',
      'Planta moneda',
      'Hucha china',
      'Planta misionera',
      'Planta OVNI',
    ],
    scientificName: 'Pilea peperomioides',
    family: 'Urticaceae',
    habitat: 'interior',
    lightNeed: 'Luz indirecta brillante cerca de una ventana',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Muy popular en decoración moderna por sus hojas redondas que parecen monedas verdes sostenidas por peciolos largos. Es una planta de interior totalmente segura para perros, gatos y niños.',
    symptoms: [
      'Sin efectos tóxicos en perros, gatos ni niños',
      'Irritación gástrica muy leve si una mascota mastica varias hojas de una vez',
    ],
    firstAid:
      'Retira restos de hoja o sustrato de la boca y ofrece agua limpia. Evita confundirla con otras plantas llamadas del dinero que sí pueden ser irritantes.',
    safeAlternatives: ['peperomia-sandia', 'pachira-arbol-dinero', 'hoya-flor-de-cera'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/pilea',
    leafAccent: '#2F7D57',
  },
  {
    slug: 'fitonia-mosaico',
    commonName: 'Fitonia o Planta Mosaico',
    regionalAliases: [
      'Planta mosaico',
      'Planta nervio',
      'Fitonia nervada',
      'Planta de la red',
      'Hoja de vena blanca',
    ],
    scientificName: 'Fittonia albivenis',
    family: 'Acanthaceae',
    habitat: 'interior',
    lightNeed: 'Luz indirecta media a baja con humedad constante',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Pequeña planta tropical muy apreciada en terrarios y escritorios por sus hojas con nervaduras marcadas en blanco, rosa o rojo. Es completamente inofensiva para mascotas y niños.',
    symptoms: [
      'Sin toxicidad conocida en perros, gatos ni niños',
      'Leve malestar digestivo si una mascota mastica una gran porción de la planta',
    ],
    firstAid:
      'Ofrece agua fresca y verifica que la mascota no haya ingerido piedras decorativas, musgo teñido o perlita del terrario.',
    safeAlternatives: ['maranta-planta-oracion', 'peperomia-sandia', 'calathea-orbifolia'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/nerve-plant',
    leafAccent: '#C25B7A',
  },
  {
    slug: 'palmera-kentia',
    commonName: 'Palmera Kentia',
    regionalAliases: [
      'Kentia',
      'Palma kentia',
      'Palmera centinela',
      'Palma de salón grande',
    ],
    scientificName: 'Howea forsteriana',
    family: 'Arecaceae',
    habitat: 'interior',
    lightNeed: 'Luz indirecta media a brillante; tolera espacios con menos luz',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Una de las palmeras de interior más elegantes y resistentes para salones amplios. Es totalmente segura para perros, gatos y niños, y una alternativa sin riesgos frente a las cicas ornamentales.',
    symptoms: [
      'No provoca intoxicación en perros, gatos ni niños',
      'Regurgitación o molestia estomacal leve si un gato mastica puntas fibrosas',
    ],
    firstAid:
      'Recorta las puntas secas que suelen atraer a los gatos, ofrece agua fresca y revisa que no haya fertilizante en la superficie de la maceta.',
    safeAlternatives: ['palma-areca', 'palma-de-salon', 'bambu-real'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/kentia-palm',
    leafAccent: '#2B6E49',
  },
  {
    slug: 'palmera-cola-de-caballo',
    commonName: 'Pata de Elefante o Palma Cola de Caballo',
    regionalAliases: [
      'Pata de elefante',
      'Palma cola de caballo',
      'Nolina',
      'Árbol botella',
      'Beucarnea',
    ],
    scientificName: 'Beaucarnea recurvata',
    family: 'Asparagaceae',
    habitat: 'ambos',
    lightNeed: 'Luz muy brillante o sol directo suave varias horas al día',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Planta escultórica de tronco engrosado que almacena agua y largas hojas arqueadas en cascada. Es segura para perros, gatos y niños, aunque sus hojas largas suelen tentar a los gatos a jugar con ellas.',
    symptoms: [
      'Sin toxicidad en perros, gatos ni niños',
      'Vómito ocasional o irritación leve de garganta si un gato traga tiras largas y fibrosas de hoja',
    ],
    firstAid:
      'Retira restos largos de hoja que puedan quedar en la boca, ofrece agua fresca y ubica la planta sobre un pedestal si tu gato la muerde a diario.',
    safeAlternatives: ['cinta-mala-madre', 'palma-areca', 'pachira-arbol-dinero'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/ponytail-palm',
    leafAccent: '#6C8C47',
  },
  {
    slug: 'echeveria',
    commonName: 'Echeveria o Rosa de Alabastro',
    regionalAliases: [
      'Rosa de alabastro',
      'Conchita',
      'Siempre viva mexicana',
      'Suculenta roseta',
      'Echeveria azul',
    ],
    scientificName: 'Echeveria elegans',
    family: 'Crassulaceae',
    habitat: 'ambos',
    lightNeed: 'Mucha luz brillante o sol directo suave de mañana',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Suculenta compacta en forma de roseta sin espinas, muy buscada para ventanas soleadas y centros de mesa. Es completamente segura para mascotas y niños, a diferencia de suculentas tóxicas como el kalanchoe o el jade.',
    symptoms: [
      'No es tóxica para perros, gatos ni niños',
      'Malestar digestivo leve si una mascota mastica varias hojas carnosas',
    ],
    firstAid:
      'Retira restos de sustrato mineral o piedritas decorativas de la boca y ofrece agua fresca.',
    safeAlternatives: ['haworthia-cebra', 'cola-de-burro', 'peperomia-sandia'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/blue-echeveria',
    leafAccent: '#5D8F8A',
  },
  {
    slug: 'cactus-de-navidad',
    commonName: 'Cactus de Navidad',
    regionalAliases: [
      'Santa Teresita',
      'Flor de mayo',
      'Cactus de Pascua navideño',
      'Pluma de Santa Teresa',
      'Cactus sin espinas',
    ],
    scientificName: 'Schlumbergera bridgesii',
    family: 'Cactaceae',
    habitat: 'interior',
    lightNeed: 'Luz indirecta brillante sin sol fuerte del mediodía',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Cactus epífito sin espinas que florece en tonos fucsia, rojo, rosa o blanco durante el otoño y el invierno. Es una alternativa festiva segura frente a la flor de Pascua o el muérdago.',
    symptoms: [
      'Sin toxicidad registrada en perros, gatos ni niños',
      'Leve malestar digestivo o heces blandas si una mascota ingiere muchos segmentos carnosos',
    ],
    firstAid:
      'Ofrece agua fresca y revisa que la planta no tenga adornos metálicos, purpurina ni pesticidas de vivero.',
    safeAlternatives: ['orquidea-phalaenopsis', 'bromelia-guzmania', 'hoya-flor-de-cera'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/christmas-cactus',
    leafAccent: '#D1426E',
  },
  {
    slug: 'zinnia',
    commonName: 'Zinnia o Flor de Papel',
    regionalAliases: [
      'Flor de papel',
      'Rosa mística',
      'Cinia',
      'Mal de ojo',
      'Zinia de jardín',
    ],
    scientificName: 'Zinnia elegans',
    family: 'Asteraceae',
    habitat: 'exterior',
    lightNeed: 'Pleno sol directo al menos 6 horas diarias',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Flor de verano muy resistente al calor y con pétalos vibrantes que atraen mariposas al jardín. Es completamente segura para perros, gatos y niños pequeños.',
    symptoms: [
      'No causa intoxicación en perros, gatos ni niños',
      'Ligero malestar estomacal si se mastican muchas flores o tallos fibrosos',
    ],
    firstAid:
      'Ofrece agua limpia y asegúrate de que el jardín no haya recibido tratamientos recientes con insecticidas o herbicidas.',
    safeAlternatives: ['gerbera', 'rosa-comun', 'hierbabuena-menta'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/zinnia',
    leafAccent: '#E05A3F',
  },
];
