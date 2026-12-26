import type { PlantProfile } from '../types/plant';

export const SAFE_PLANTS_BATCH_4: readonly PlantProfile[] = [
  {
    slug: 'olivo',
    commonName: 'Olivo',
    regionalAliases: [
      'Aceituno',
      'Árbol de olivo',
      'Olivo mediterráneo',
      'Olivo en maceta',
      'Olea',
    ],
    scientificName: 'Olea europaea',
    family: 'Oleaceae',
    habitat: 'exterior',
    lightNeed: 'Sol directo abundante durante varias horas al día y sustrato muy bien drenado',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Árbol mediterráneo de follaje plateado muy popular en patios, terrazas y balcones soleados. Sus hojas y frutos no son tóxicos para perros, gatos ni niños, aunque conviene evitar que traguen huesos de aceituna enteros por riesgo mecánico de atragantamiento.',
    symptoms: [
      'No produce intoxicación química en perros, gatos ni niños',
      'Leve malestar digestivo si una mascota mastica muchas hojas secas o aceitunas verdes amargas',
    ],
    firstAid:
      'Retira restos de hojas o huesos de aceituna de la boca, ofrece agua fresca y vigila que no haya tragado ningún hueso entero que pueda causar obstrucción.',
    safeAlternatives: ['romero', 'pachira-arbol-dinero', 'bambu-real'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants',
    leafAccent: '#6E7F5E',
  },
  {
    slug: 'pasiflora-maracuya',
    commonName: 'Pasiflora o Flor de la Pasión',
    regionalAliases: [
      'Flor de la pasión',
      'Pasionaria',
      'Mburucuyá',
      'Maracuyá silvestre',
      'Granadilla silvestre',
    ],
    scientificName: 'Passiflora incarnata',
    family: 'Passifloraceae',
    habitat: 'exterior',
    lightNeed: 'Sol pleno o semisombra luminosa con soporte para trepar',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Enredadera vigorosa célebre por sus llamativas flores de tonos violáceos y blancos. Esta especie no presenta toxicidad relevante para perros, gatos ni niños, aunque siempre es recomendable impedir que las mascotas mastiquen frutos verdes o grandes cantidades de tallos.',
    symptoms: [
      'Sin toxicidad reportada en perros, gatos ni niños',
      'Vómito leve o heces blandas si una mascota ingiere hojas o frutos inmaduros en exceso',
    ],
    firstAid:
      'Limpia restos vegetales de la boca, ofrece agua limpia y confirma que la enredadera no haya sido tratada con pesticidas o fungicidas.',
    safeAlternatives: ['hoya-flor-de-cera', 'rosa-comun', 'gerbera'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants',
    leafAccent: '#735399',
  },
  {
    slug: 'jazmin-comun',
    commonName: 'Jazmín Común',
    regionalAliases: [
      'Jazmín blanco',
      'Jazmín de poeta',
      'Jazmín verdadero',
      'Jazmín de verano',
      'Jazmín trepador',
    ],
    scientificName: 'Jasminum officinale',
    family: 'Oleaceae',
    habitat: 'exterior',
    lightNeed: 'Sol directo suave o semisombra muy luminosa, protegido de heladas fuertes',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Trepadora aromática de flores blancas muy valorada en pérgolas y terrazas. El jazmín verdadero del género Jasminum es seguro para mascotas y niños, pero es fundamental no confundirlo con el falso jazmín amarillo (Gelsemium sempervirens), que sí es altamente tóxico.',
    symptoms: [
      'Sin efectos tóxicos conocidos en perros, gatos ni niños',
      'Malestar gastrointestinal pasajero si se mastican muchas flores u hojas',
    ],
    firstAid:
      'Verifica la etiqueta o la especie para asegurar que sea Jasminum officinale y no Gelsemium, limpia los restos de la boca y ofrece agua fresca.',
    safeAlternatives: ['hoya-flor-de-cera', 'rosa-comun', 'romero'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/poets-jasmine',
    leafAccent: '#D8C99B',
  },
  {
    slug: 'fresa-frutilla',
    commonName: 'Fresa o Frutilla',
    regionalAliases: [
      'Frutilla',
      'Fresón',
      'Planta de fresas',
      'Mata de frutilla',
      'Fresa de huerto',
    ],
    scientificName: 'Fragaria x ananassa',
    family: 'Rosaceae',
    habitat: 'ambos',
    lightNeed: 'Sol directo al menos 6 horas diarias en balcón, huerto o ventana muy soleada',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Planta frutal compacta ideal para macetas colgantes y huertos urbanos. Tanto sus hojas como sus frutos maduros son seguros para perros, gatos y niños, siempre que se cultiven sin agroquímicos y se ofrezcan los frutos con moderación por su contenido natural de azúcar.',
    symptoms: [
      'No es tóxica para perros, gatos ni niños',
      'Heces blandas si una mascota come demasiadas fresas maduras de golpe',
    ],
    firstAid:
      'Lava los restos de tierra si la mascota excavó la maceta, ofrece agua fresca y vigila que no haya ingerido fertilizantes del huerto.',
    safeAlternatives: ['albahaca', 'hierbabuena-menta', 'romero'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/wild-strawberry',
    leafAccent: '#C93B4B',
  },
  {
    slug: 'mora-zarzamora',
    commonName: 'Zarzamora o Mora',
    regionalAliases: [
      'Mora',
      'Zarza',
      'Mora silvestre',
      'Zarzamora sin espinas',
      'Arbusto de moras',
    ],
    scientificName: 'Rubus fruticosus',
    family: 'Rosaceae',
    habitat: 'exterior',
    lightNeed: 'Sol directo abundante y riego regular en suelo fértil',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Arbusto frutal de frutos oscuros y dulces que se adapta bien a jardines y macetones grandes, especialmente en variedades sin espinas. No contiene toxinas para perros, gatos ni niños, aunque en ejemplares con espinas conviene podar las ramas bajas para evitar rasguños.',
    symptoms: [
      'Sin toxicidad para perros, gatos ni niños',
      'Rasguños superficiales si la variedad tiene espinas o leve malestar si se comen demasiados frutos',
    ],
    firstAid:
      'Revisa patas y hocico por si hubiera algún rasguño de espinas, limpia suavemente con agua tibia y ofrece agua fresca.',
    safeAlternatives: ['rosa-comun', 'albahaca', 'romero'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/creeping-rubus',
    leafAccent: '#5C3A6E',
  },
  {
    slug: 'arandano',
    commonName: 'Arándano Azul',
    regionalAliases: [
      'Arándano',
      'Mora azul',
      'Blueberry',
      'Arbusto de arándanos',
      'Mirtilo americano',
    ],
    scientificName: 'Vaccinium corymbosum',
    family: 'Ericaceae',
    habitat: 'exterior',
    lightNeed: 'Sol pleno o semisombra ligera en sustrato ácido y bien drenado',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Arbusto frutal ornamental con flores acampanadas en primavera, frutos azules ricos en antioxidantes en verano y follaje rojizo en otoño. Es completamente seguro para hogares con perros, gatos y niños.',
    symptoms: [
      'No produce intoxicación en perros, gatos ni niños',
      'Digestión ligeramente acelerada si una mascota consume una gran cantidad de frutos',
    ],
    firstAid:
      'Retira restos de sustrato ácido si la mascota cavó en la maceta, ofrece agua limpia y asegúrate de que no haya ingerido abonos para plantas acidófilas.',
    safeAlternatives: ['romero', 'albahaca', 'hierbabuena-menta'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants',
    leafAccent: '#3D5A99',
  },
  {
    slug: 'nopal-tuna',
    commonName: 'Nopal o Tuna',
    regionalAliases: [
      'Nopal',
      'Tuna',
      'Chumbera',
      'Higuera chumba',
      'Penca de nopal',
    ],
    scientificName: 'Opuntia ficus-indica',
    family: 'Cactaceae',
    habitat: 'exterior',
    lightNeed: 'Sol directo intenso y sustrato mineral muy drenante con riegos espaciados',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA; precaución física por espinas y gloquidios)',
    summary:
      'Cactus de pencas planas y frutos comestibles muy resistente a la sequía. Desde el punto de vista químico es no tóxico para perros, gatos y niños, pero sus espinas y diminutos gloquidios pueden clavarse fácilmente en la piel, las patas o la boca si se manipula sin cuidado.',
    symptoms: [
      'Sin toxicidad química en perros, gatos ni niños',
      'Irritación física, dolor o inflamación local si se clavan espinas o gloquidios en hocico, lengua o patas',
    ],
    firstAid:
      'Si hubo contacto con gloquidios o espinas, evita frotar la zona; retira las espinas visibles con pinzas limpias, enjuaga con agua y consulta al veterinario o médico si quedaron clavadas en la boca o los ojos.',
    safeAlternatives: ['haworthia-cebra', 'cola-de-burro', 'hoya-flor-de-cera'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/tree-cactus',
    leafAccent: '#4E8255',
  },
  {
    slug: 'alheli',
    commonName: 'Alhelí',
    regionalAliases: [
      'Alhelí común',
      'Alhelí de jardín',
      'Alhelí encarnado',
      'Alelí',
      'Flor de alhelí',
    ],
    scientificName: 'Matthiola incana',
    family: 'Brassicaceae',
    habitat: 'exterior',
    lightNeed: 'Sol directo suave o semisombra luminosa en clima templado a fresco',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Planta estacional de tallos erectos y racimos florales muy perfumados en tonos blanco, rosa, malva y púrpura. Es segura tanto en macetas de balcón como en ramos de flor cortada en casas con mascotas y niños.',
    symptoms: [
      'No causa intoxicación en perros, gatos ni niños',
      'Leve molestia estomacal si una mascota muerde y traga varios tallos florales',
    ],
    firstAid:
      'Retira los pétalos o tallos masticados de la boca, ofrece agua fresca y evita que las mascotas beban agua de floreros con conservantes químicos.',
    safeAlternatives: ['gerbera', 'rosa-comun', 'violeta-africana'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/stock',
    leafAccent: '#A65E9E',
  },
  {
    slug: 'pensamiento-viola',
    commonName: 'Pensamiento o Viola',
    regionalAliases: [
      'Pensamiento',
      'Viola tricolor',
      'Trinitaria',
      'Flor de pensamiento',
      'Violeta tricolor',
    ],
    scientificName: 'Viola tricolor',
    family: 'Violaceae',
    habitat: 'exterior',
    lightNeed: 'Sol suave de mañana o semisombra luminosa con riego moderado',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Clásica flor de otoño, invierno y primavera famosa por sus pétalos aterciopelados con combinaciones de amarillo, morado y blanco. Es totalmente segura para perros, gatos y niños en jardineras, borduras y balcones.',
    symptoms: [
      'Sin toxicidad reportada en perros, gatos ni niños',
      'Malestar digestivo leve y pasajero solo si se ingiere una gran cantidad de flores o tierra',
    ],
    firstAid:
      'Limpia restos de tierra o flores de la boca, ofrece agua limpia y verifica que el sustrato no contenga bolitas de fertilizante.',
    safeAlternatives: ['violeta-africana', 'gerbera', 'rosa-comun'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/pansy',
    leafAccent: '#6B4E9B',
  },
  {
    slug: 'cosmos',
    commonName: 'Cosmos o Mirasol',
    regionalAliases: [
      'Mirasol',
      'Cosmos de jardín',
      'Girasol morado',
      'Flor de cosmos',
      'Xochipalli',
    ],
    scientificName: 'Cosmos bipinnatus',
    family: 'Asteraceae',
    habitat: 'exterior',
    lightNeed: 'Sol pleno durante la mayor parte del día y riego moderado',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Planta anual muy agradecida de follaje fino y flores ligeras parecidas a margaritas en tonos rosados, fucsias y blancos. Florece abundantemente en verano y otoño sin representar riesgo tóxico para mascotas ni niños.',
    symptoms: [
      'No es tóxica para perros, gatos ni niños',
      'Leve irritación gástrica si una mascota mastica grandes cantidades de tallos',
    ],
    firstAid:
      'Retira restos vegetales de la boca, ofrece agua fresca y vigila que la mascota mantenga su apetito y energía habituales.',
    safeAlternatives: ['gerbera', 'rosa-comun', 'albahaca'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants',
    leafAccent: '#D96B98',
  },
  {
    slug: 'lavatera-malva',
    commonName: 'Malva Real o Lavatera',
    regionalAliases: [
      'Lavatera',
      'Malva real anual',
      'Malva de jardín',
      'Malvón silvestre',
      'Rosa malva',
    ],
    scientificName: 'Lavatera trimestris',
    family: 'Malvaceae',
    habitat: 'exterior',
    lightNeed: 'Sol directo abundante y sustrato ligero con buen drenaje',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Planta anual de floración generosa en forma de trompeta rosada o blanca que recuerda al hibisco. Es una alternativa muy segura para llenar de color patios y jardines donde conviven perros, gatos y niños.',
    symptoms: [
      'Sin efectos tóxicos conocidos en perros, gatos ni niños',
      'Vómito o diarrea leves solo si se ingiere un volumen considerable de hojas',
    ],
    firstAid:
      'Retira hojas o pétalos masticados de la boca, ofrece agua fresca y confirma que no se hayan aplicado insecticidas recientes en el jardín.',
    safeAlternatives: ['rosa-comun', 'gerbera', 'violeta-africana'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants',
    leafAccent: '#CC6282',
  },
  {
    slug: 'calathea-makoyana',
    commonName: 'Calathea Makoyana o Planta Pavo Real',
    regionalAliases: [
      'Planta pavo real',
      'Calathea pavo real',
      'Goeppertia makoyana',
      'Maranta pavo real',
      'Planta catedral',
    ],
    scientificName: 'Goeppertia makoyana',
    family: 'Marantaceae',
    habitat: 'interior',
    lightNeed: 'Luz indirecta media a brillante y buena humedad ambiental, sin sol directo',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Una de las plantas de interior más decorativas gracias a sus hojas ovaladas con dibujos que imitan plumas de pavo real y envés púrpura. Al igual que otras calatheas, es 100 por ciento segura para perros, gatos y niños.',
    symptoms: [
      'No produce intoxicación en perros, gatos ni niños',
      'Leve molestia estomacal si un gato mastica varias hojas fibrosas por curiosidad',
    ],
    firstAid:
      'Ofrece agua fresca, retira los trozos de hoja de la boca y asegúrate de que no haya ingerido abrillantador foliar ni fertilizante líquido.',
    safeAlternatives: ['calathea-orbifolia', 'maranta-planta-oracion', 'cinta-mala-madre'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/peacock-plant',
    leafAccent: '#2F6F56',
  },
  {
    slug: 'calathea-rattlesnake',
    commonName: 'Calathea Cascabel o Lancifolia',
    regionalAliases: [
      'Calathea lancifolia',
      'Planta serpiente de cascabel',
      'Calathea insignis',
      'Goeppertia insignis',
      'Calathea cascabel',
    ],
    scientificName: 'Goeppertia insignis',
    family: 'Marantaceae',
    habitat: 'interior',
    lightNeed: 'Luz indirecta moderada a brillante, lejos de corrientes frías y sol directo',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Calathea muy resistente de hojas alargadas, onduladas y moteadas de verde oscuro con envés borgoña que se pliegan por la noche. Es una excelente opción pet-friendly para salones y dormitorios luminosos.',
    symptoms: [
      'Sin toxicidad para perros, gatos ni niños',
      'Vómito ocasional si un gato ingiere hojas enteras por juego',
    ],
    firstAid:
      'Limpia restos de hoja de la boca, ofrece agua limpia y coloca la maceta en un soporte elevado si tu mascota tiende a mordisquear las puntas.',
    safeAlternatives: ['calathea-orbifolia', 'maranta-planta-oracion', 'helecho-de-boston'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/rattlesnake-plant',
    leafAccent: '#3D784E',
  },
  {
    slug: 'peperomia-caperata',
    commonName: 'Peperomia Caperata o Peperomia Arrugada',
    regionalAliases: [
      'Peperomia arrugada',
      'Peperomia esmeralda',
      'Peperomia rizada',
      'Peperomia roja',
      'Peperomia ripple',
    ],
    scientificName: 'Peperomia caperata',
    family: 'Piperaceae',
    habitat: 'interior',
    lightNeed: 'Luz indirecta brillante a media y riego moderado dejando secar la capa superior',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Planta compacta de hojas acorazonadas con textura profundamente acanalada en tonos verde esmeralda, plata o burdeos. Es completamente segura para mascotas y niños, perfecta para estanterías, escritorios y mesas auxiliares.',
    symptoms: [
      'No es tóxica para perros, gatos ni niños',
      'Leve malestar digestivo solo si una mascota ingiere gran cantidad de hojas carnosas',
    ],
    firstAid:
      'Retira los restos vegetales de la boca, ofrece agua fresca y comprueba que no haya comido sustrato con perlita o fertilizante.',
    safeAlternatives: ['peperomia-sandia', 'violeta-africana', 'calathea-orbifolia'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/emerald-ripple-peperomia',
    leafAccent: '#2A6352',
  },
  {
    slug: 'palmera-datilera-enana',
    commonName: 'Palmera Datilera Enana o Robelini',
    regionalAliases: [
      'Palmera robelini',
      'Palmera fénix enana',
      'Palma datilera pigmea',
      'Palmera roebelenii',
      'Palma robelini',
    ],
    scientificName: 'Phoenix roebelenii',
    family: 'Arecaceae',
    habitat: 'ambos',
    lightNeed: 'Luz abundante indirecta en interior o semisombra luminosa en exterior',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA; precaución física con espinas en la base de las hojas)',
    summary:
      'Palmera elegante de porte compacto y frondas plumosas arqueadas muy utilizada en interiores luminosos y terrazas. No es tóxica para perros, gatos ni niños, aunque conviene recortar con cuidado las pequeñas espinas de la base de los pecíolos si hay mascotas curiosas.',
    symptoms: [
      'Sin toxicidad química en perros, gatos ni niños',
      'Pinchazos leves en patas u hocico si se rozan las espinas basales de las frondas',
    ],
    firstAid:
      'Revisa si quedó alguna espina en patas o boca, lava la zona con agua y jabón suave, y ofrece agua fresca si mordió las puntas de las hojas.',
    safeAlternatives: ['palma-areca', 'palma-de-salon', 'bambu-real'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/dwarf-date-palm',
    leafAccent: '#3A7D5C',
  },
];
