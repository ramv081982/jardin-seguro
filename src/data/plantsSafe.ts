import type { PlantProfile } from '../types/plant';

export const SAFE_PLANTS: readonly PlantProfile[] = [
  {
    slug: 'calathea-orbifolia',
    commonName: 'Calathea Orbifolia',
    regionalAliases: [
      'Calatea',
      'Calathea de rayas plateadas',
      'Planta cebra de interior',
      'Planta de la oración',
      'Hoja elegante',
    ],
    scientificName: 'Goeppertia orbifolia (Calathea spp.)',
    family: 'Marantaceae',
    habitat: 'interior',
    lightNeed: 'Luz indirecta media a brillante, sin sol directo',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Una de las plantas de interior más buscadas por sus hojas anchas con rayas plateadas. Es totalmente segura para perros, gatos y niños, y sus hojas se elevan ligeramente al caer la noche.',
    symptoms: [
      'Sin efectos tóxicos conocidos en perros, gatos ni niños',
      'Leve malestar digestivo o regurgitación si una mascota mastica muchas hojas',
    ],
    firstAid:
      'Retira los restos de hoja de la boca, ofrece agua fresca y revisa que la planta no tenga abrillantadores, pesticidas ni abono foliar reciente.',
    safeAlternatives: ['maranta-planta-oracion', 'peperomia-sandia', 'palma-de-salon'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/calathea',
    leafAccent: '#2E6F5E',
  },
  {
    slug: 'cinta-mala-madre',
    commonName: 'Cinta o Malamadre',
    regionalAliases: [
      'Lazo de amor',
      'Mala madre',
      'Planta araña',
      'Araña',
      'Cinta de novia',
    ],
    scientificName: 'Chlorophytum comosum',
    family: 'Asparagaceae',
    habitat: 'interior',
    lightNeed: 'Luz indirecta brillante o semisombra luminosa',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Muy resistente, fácil de reproducir y completamente segura para hogares con mascotas y niños pequeños. A los gatos suele atraerles mordisquear sus hojas arqueadas por su textura fibrosa.',
    symptoms: [
      'No provoca intoxicación en mascotas ni en niños',
      'Vómito leve o heces blandas si un gato come gran cantidad de hojas por el exceso de fibra',
    ],
    firstAid:
      'Ofrece agua fresca y coloca la maceta en un soporte colgante si tu gato la mastica con frecuencia para evitar empachos.',
    safeAlternatives: ['helecho-de-boston', 'palma-areca', 'cola-de-burro'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/spider-plant',
    leafAccent: '#4B8B5A',
  },
  {
    slug: 'palma-areca',
    commonName: 'Palma Areca',
    regionalAliases: [
      'Palmera areca',
      'Palmera bambú',
      'Palma mariposa',
      'Palma amarilla',
      'Areca de interior',
    ],
    scientificName: 'Dypsis lutescens',
    family: 'Arecaceae',
    habitat: 'ambos',
    lightNeed: 'Luz indirecta muy brillante; tolera sol suave de mañana',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Palmera ornamental muy popular para salas y terrazas luminosas. Es una alternativa segura frente a la palma de sagú (Cycas revoluta), que sí es altamente tóxica para mascotas.',
    symptoms: [
      'Sin toxicidad reportada en perros, gatos ni niños',
      'Posible irritación gástrica leve si se ingieren puntas secas o fibrosas en exceso',
    ],
    firstAid:
      'Asegúrate de que no haya restos de fertilizante en el sustrato y ofrece agua fresca. Recorta las puntas secas para evitar que las mascotas las mastiquen.',
    safeAlternatives: ['palma-de-salon', 'helecho-de-boston', 'pachira-arbol-dinero'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/areca-palm',
    leafAccent: '#5B9A4C',
  },
  {
    slug: 'orquidea-phalaenopsis',
    commonName: 'Orquídea Mariposa',
    regionalAliases: [
      'Orquídea Phalaenopsis',
      'Orquídea alevilla',
      'Orquídea de interior',
      'Orquídea blanca',
      'Orquídea mariposa de maceta',
    ],
    scientificName: 'Phalaenopsis spp.',
    family: 'Orchidaceae',
    habitat: 'interior',
    lightNeed: 'Luz indirecta brillante cerca de una ventana con cortina',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'La orquídea más vendida en viveros y supermercados es completamente segura para el hogar. Tanto sus flores duraderas como sus hojas carnosas y raíces aéreas carecen de toxinas.',
    symptoms: [
      'No es tóxica para perros, gatos ni niños',
      'Molestia estomacal leve solo si se ingieren varias hojas o corteza del sustrato',
    ],
    firstAid:
      'Revisa que tu mascota o niño no haya tragado trozos de corteza de pino ni alambres o pinzas de tutorado, y ofrece agua limpia.',
    safeAlternatives: ['violeta-africana', 'bromelia-guzmania', 'gerbera'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/phalaenopsis-orchid',
    leafAccent: '#7A9B57',
  },
  {
    slug: 'helecho-de-boston',
    commonName: 'Helecho de Boston',
    regionalAliases: [
      'Helecho espada',
      'Helecho rizado',
      'Helecho común',
      'Helecho serrucho',
      'Helecho colgante',
    ],
    scientificName: 'Nephrolepis exaltata',
    family: 'Nephrolepidaceae',
    habitat: 'ambos',
    lightNeed: 'Luz indirecta media y ambiente húmedo, sin sol fuerte',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Helecho clásico de frondas arqueadas y aspecto frondoso, ideal para cestas colgantes y baños luminosos. A diferencia del helecho espárrago (Asparagus aethiopicus), es un helecho verdadero totalmente seguro.',
    symptoms: [
      'Sin efectos tóxicos en perros, gatos ni niños',
      'Regurgitación o diarrea leve únicamente tras ingerir grandes cantidades de frondas',
    ],
    firstAid:
      'Retira hojas sueltas de la boca, ofrece agua fresca y vigila durante unas horas si la mascota comió mucha fibra vegetal.',
    safeAlternatives: ['cinta-mala-madre', 'palma-areca', 'palma-de-salon'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/boston-fern',
    leafAccent: '#3E8849',
  },
  {
    slug: 'peperomia-sandia',
    commonName: 'Peperomia Sandía',
    regionalAliases: [
      'Peperomia patilla',
      'Peperomia melón',
      'Hoja de sandía',
      'Peperomia plateada',
      'Planta sandía',
    ],
    scientificName: 'Peperomia argyreia',
    family: 'Piperaceae',
    habitat: 'interior',
    lightNeed: 'Luz indirecta brillante a media',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Compacta y muy decorativa gracias a sus hojas redondeadas con franjas verdes y plateadas que recuerdan la cáscara de una sandía. Es perfecta para escritorios y repisas en casas con mascotas.',
    symptoms: [
      'No causa intoxicación en perros, gatos ni niños',
      'Malestar digestivo pasajero solo en ingestas abundantes',
    ],
    firstAid:
      'Ofrece agua fresca y comprueba que las hojas no tuvieran restos de insecticida o fertilizante líquido reciente.',
    safeAlternatives: ['calathea-orbifolia', 'maranta-planta-oracion', 'violeta-africana'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/watermelon-peperomia',
    leafAccent: '#2C7359',
  },
  {
    slug: 'maranta-planta-oracion',
    commonName: 'Maranta o Planta de la Oración',
    regionalAliases: [
      'Maranta tricolor',
      'Planta rezadora',
      'Espina de pescado',
      'Calatea maranta',
      'Planta que duerme',
    ],
    scientificName: 'Maranta leuconeura',
    family: 'Marantaceae',
    habitat: 'interior',
    lightNeed: 'Luz indirecta suave a media; evitar sol directo',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Famosa por plegar sus hojas hacia arriba al anochecer, como manos en oración. Su follaje verde con nervaduras rojizas aporta color tropical sin ningún riesgo tóxico para la familia.',
    symptoms: [
      'Sin toxicidad conocida para perros, gatos ni niños',
      'Leve malestar estomacal si se mastican muchas hojas de golpe',
    ],
    firstAid:
      'Lava suavemente la boca si quedó tierra adherida, ofrece agua fresca y verifica que la planta esté libre de pesticidas.',
    safeAlternatives: ['calathea-orbifolia', 'peperomia-sandia', 'hoya-flor-de-cera'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/prayer-plant',
    leafAccent: '#35694B',
  },
  {
    slug: 'palma-de-salon',
    commonName: 'Palma de Salón',
    regionalAliases: [
      'Camedorea',
      'Palmera de salón',
      'Palma camedor',
      'Palmita china',
      'Pacaya de interior',
    ],
    scientificName: 'Chamaedorea elegans',
    family: 'Arecaceae',
    habitat: 'interior',
    lightNeed: 'Luz indirecta baja a media; ideal para interiores con poca luz',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Palmera de crecimiento lento originaria de México y Centroamérica que prospera en interiores con poca luz. Es una de las opciones más recomendadas para hogares con gatos curiosos.',
    symptoms: [
      'Completamente no tóxica para perros, gatos y niños',
      'Posible vómito leve por fibra si una mascota ingiere varias frondas',
    ],
    firstAid:
      'Ofrece agua limpia y retira las hojas secas caídas. Si notas molestias persistentes, revisa si el sustrato contenía bolitas de abono químico.',
    safeAlternatives: ['palma-areca', 'helecho-de-boston', 'calathea-orbifolia'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/parlor-palm',
    leafAccent: '#3C7A47',
  },
  {
    slug: 'pachira-arbol-dinero',
    commonName: 'Pachira o Árbol del Dinero',
    regionalAliases: [
      'Castaño de Guayana',
      'Árbol de la abundancia',
      'Pachira trenzada',
      'Zapote de agua',
      'Money tree',
    ],
    scientificName: 'Pachira aquatica',
    family: 'Malvaceae',
    habitat: 'interior',
    lightNeed: 'Luz indirecta brillante a media',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Reconocible por su tronco trenzado y hojas palmadas de verde brillante. Es segura para mascotas y niños; conviene no confundirla con el árbol de jade (Crassula ovata), también llamado árbol del dinero pero tóxico para perros y gatos.',
    symptoms: [
      'Sin toxicidad en perros, gatos ni niños',
      'Leve malestar digestivo solo si se consumen grandes cantidades de hojas o corteza',
    ],
    firstAid:
      'Ofrece agua fresca y comprueba que no se haya ingerido la liga o alambre con el que a veces vienen atados los troncos trenzados.',
    safeAlternatives: ['palma-areca', 'palma-de-salon', 'hoya-flor-de-cera'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/money-tree',
    leafAccent: '#4A8542',
  },
  {
    slug: 'violeta-africana',
    commonName: 'Violeta Africana',
    regionalAliases: [
      'Violeta de Usambara',
      'Saintpaulia',
      'Violeta de interior',
      'Violeta peluda',
      'Violeta de mesa',
    ],
    scientificName: 'Saintpaulia ionantha',
    family: 'Gesneriaceae',
    habitat: 'interior',
    lightNeed: 'Luz indirecta brillante, evitando mojar las hojas',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Planta compacta de hojas aterciopeladas que florece casi todo el año en tonos morados, rosados o blancos. A diferencia de otras plantas con flor populares como el ciclamen o los lirios, es completamente segura.',
    symptoms: [
      'No es tóxica para perros, gatos ni niños',
      'Molestia estomacal muy leve si se comen varias hojas aterciopeladas',
    ],
    firstAid:
      'Enjuaga suavemente si hay restos de sustrato en la boca y ofrece agua fresca. Evita fertilizantes granulados en la superficie de la maceta.',
    safeAlternatives: ['orquidea-phalaenopsis', 'peperomia-sandia', 'gerbera'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/african-violet',
    leafAccent: '#4E7358',
  },
  {
    slug: 'hoya-flor-de-cera',
    commonName: 'Hoya o Flor de Cera',
    regionalAliases: [
      'Planta de cera',
      'Flor de porcelana',
      'Flor de nácar',
      'Hoya carnosa',
      'Enredadera de cera',
    ],
    scientificName: 'Hoya carnosa',
    family: 'Apocynaceae',
    habitat: 'interior',
    lightNeed: 'Luz indirecta brillante para favorecer la floración',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Trepadora y colgante de hojas gruesas y ramilletes de flores aromáticas con aspecto de porcelana. Es una excelente alternativa segura frente al poto (Epipremnum aureum) y las hiedras tóxicas.',
    symptoms: [
      'Sin toxicidad para perros, gatos ni niños',
      'Leve malestar digestivo si una mascota mastica muchas hojas carnosas',
    ],
    firstAid:
      'Ofrece agua fresca y limpia cualquier resto de savia pegajosa del pelaje o las manos con agua tibia y jabón suave.',
    safeAlternatives: ['cinta-mala-madre', 'cola-de-burro', 'maranta-planta-oracion'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/wax-plant',
    leafAccent: '#2F6D4F',
  },
  {
    slug: 'bromelia-guzmania',
    commonName: 'Bromelia Guzmania',
    regionalAliases: [
      'Estrella escarlata',
      'Guzmania',
      'Bromelia de interior',
      'Flor de piña ornamental',
      'Guzmania roja',
    ],
    scientificName: 'Guzmania lingulata',
    family: 'Bromeliaceae',
    habitat: 'interior',
    lightNeed: 'Luz indirecta brillante y ambiente cálido',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Destaca por su roseta central de colores intensos en rojo, naranja o amarillo que dura varios meses. Es completamente segura para mascotas y niños, y aporta un toque tropical sin riesgos.',
    symptoms: [
      'No produce intoxicación en perros, gatos ni niños',
      'Leve irritación estomacal si se mastican bordes rígidos de las hojas en gran cantidad',
    ],
    firstAid:
      'Ofrece agua fresca y cambia con regularidad el agua retenida en la roseta central para evitar agua estancada o restos de abono.',
    safeAlternatives: ['orquidea-phalaenopsis', 'gerbera', 'calathea-orbifolia'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/guzmania',
    leafAccent: '#6B8E3D',
  },
  {
    slug: 'albahaca',
    commonName: 'Albahaca Dulce',
    regionalAliases: [
      'Albahaca',
      'Albahaca genovesa',
      'Albahaca de cocina',
      'Alhábega',
      'Basílico',
    ],
    scientificName: 'Ocimum basilicum',
    family: 'Lamiaceae',
    habitat: 'ambos',
    lightNeed: 'Sol directo de 4 a 6 horas diarias o ventana muy soleada',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Hierba aromática imprescindible en la cocina hispana y mediterránea. Es totalmente segura para perros, gatos y niños, lo que la convierte en una excelente opción para huertos urbanos en balcones o cocinas.',
    symptoms: [
      'Segura en cantidades normales para perros, gatos y niños',
      'Heces ligeramente blandas o gases solo si una mascota devora toda la maceta',
    ],
    firstAid:
      'Ofrece agua fresca y asegúrate de que la planta de cocina no haya sido tratada con pesticidas no aptos para consumo.',
    safeAlternatives: ['romero', 'hierbabuena-menta', 'peperomia-sandia'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/basil',
    leafAccent: '#4B9443',
  },
  {
    slug: 'romero',
    commonName: 'Romero',
    regionalAliases: [
      'Romero común',
      'Romero de cocina',
      'Romero aromático',
      'Rosmarino',
      'Hierba de las coronas',
    ],
    scientificName: 'Salvia rosmarinus',
    family: 'Lamiaceae',
    habitat: 'exterior',
    lightNeed: 'Pleno sol y sustrato con excelente drenaje',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Arbusto aromático resistente al sol y a la sequía, habitual en patios, balcones y jardines. Su follaje fresco es seguro para perros, gatos y niños, aunque conviene evitar aceites esenciales concentrados.',
    symptoms: [
      'No es tóxico al masticar hojas frescas en pequeñas cantidades',
      'Malestar digestivo leve si una mascota ingiere grandes cantidades de ramas leñosas',
    ],
    firstAid:
      'Retira ramitas duras que puedan irritar las encías, ofrece agua fresca y evita el contacto con aceite esencial concentrado de romero.',
    safeAlternatives: ['albahaca', 'hierbabuena-menta', 'rosa-comun'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/rosemary',
    leafAccent: '#5C7C66',
  },
  {
    slug: 'hierbabuena-menta',
    commonName: 'Hierbabuena',
    regionalAliases: [
      'Yerbabuena',
      'Menta verde',
      'Menta de cocina',
      'Hierba buena',
      'Menta hortelana',
    ],
    scientificName: 'Mentha spicata',
    family: 'Lamiaceae',
    habitat: 'ambos',
    lightNeed: 'Sol suave de mañana o semisombra muy luminosa',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Aromática muy presente en cocinas y patios de España y Latinoamérica. Unas pocas hojas frescas suelen tolerarse sin problema, pero no debe ofrecerse en grandes cantidades ni en forma de aceite esencial, ya que el exceso de aceites aromáticos del género Mentha puede irritar el estómago de perros y gatos.',
    symptoms: [
      'Sin problema al mordisquear una o dos hojas frescas',
      'Vómito o diarrea leve si un perro o gato ingiere grandes cantidades de la planta o aceite esencial concentrado',
    ],
    firstAid:
      'Retira el acceso a la maceta, ofrece agua fresca y observa a tu mascota. Si comió una cantidad grande y vomita repetidamente, consulta con un veterinario.',
    safeAlternatives: ['albahaca', 'romero', 'cinta-mala-madre'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/mint',
    leafAccent: '#3E8E63',
  },
  {
    slug: 'bambu-real',
    commonName: 'Bambú Verdadero',
    regionalAliases: [
      'Bambú dorado',
      'Caña de bambú',
      'Bambú ornamental',
      'Bambú amarillo',
      'Bambú de jardín',
    ],
    scientificName: 'Phyllostachys aurea',
    family: 'Poaceae',
    habitat: 'exterior',
    lightNeed: 'Sol directo o semisombra luminosa con riego regular',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'El bambú verdadero de la familia de las gramíneas (Phyllostachys) es seguro para perros, gatos y niños. Es fundamental no confundirlo con el llamado bambú de la suerte (Dracaena sanderiana) ni con el bambú sagrado (Nandina domestica), que no son bambúes reales y sí son tóxicos para las mascotas.',
    symptoms: [
      'No es tóxico para perros, gatos ni niños',
      'Molestia gástrica leve si se mastican muchas hojas fibrosas o astillas secas de caña',
    ],
    firstAid:
      'Verifica primero que realmente se trate de bambú verdadero y no de Dracaena sanderiana. Ofrece agua fresca y revisa que no haya astillas en la boca.',
    safeAlternatives: ['palma-areca', 'palma-de-salon', 'helecho-de-boston'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/bamboo',
    leafAccent: '#6D9B46',
  },
  {
    slug: 'cola-de-burro',
    commonName: 'Cola de Burro',
    regionalAliases: [
      'Sedum colgante',
      'Cola de borrego',
      'Trenza de gitana',
      'Dedos de niño',
      'Sedum morganianum',
    ],
    scientificName: 'Sedum morganianum',
    family: 'Crassulaceae',
    habitat: 'ambos',
    lightNeed: 'Luz brillante o sol suave filtrado',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Suculenta colgante originaria de México, muy apreciada por sus tallos cubiertos de hojas carnosas azul verdosas. Es completamente segura para hogares con mascotas y niños, aunque sus hojas se desprenden fácilmente al tocarlas.',
    symptoms: [
      'Sin toxicidad reportada en perros, gatos ni niños',
      'Malestar digestivo pasajero únicamente si se tragan muchas hojas carnosas',
    ],
    firstAid:
      'Recoge las hojas sueltas caídas al suelo para evitar que bebés o cachorros las lleven a la boca y ofrece agua fresca si mordieron alguna.',
    safeAlternatives: ['haworthia-cebra', 'hoya-flor-de-cera', 'cinta-mala-madre'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/burros-tail',
    leafAccent: '#6B9E82',
  },
  {
    slug: 'haworthia-cebra',
    commonName: 'Haworthia Cebra',
    regionalAliases: [
      'Planta cebra',
      'Suculenta cebra',
      'Aloe cebra falso',
      'Estrella rayada',
      'Haworthiopsis',
    ],
    scientificName: 'Haworthia attenuata',
    family: 'Asphodelaceae',
    habitat: 'interior',
    lightNeed: 'Luz indirecta brillante; tolera algo de sol matinal',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Pequeña suculenta de hojas firmes con bandas blancas en relieve que recuerdan el aspecto del aloe vera. A diferencia del aloe vera, que sí es tóxico para perros y gatos, la Haworthia cebra es totalmente segura.',
    symptoms: [
      'Completamente no tóxica para perros, gatos y niños',
      'Leve molestia estomacal solo si se ingieren varias hojas enteras',
    ],
    firstAid:
      'Ofrece agua fresca y comprueba que las puntas firmes de las hojas no hayan causado un pequeño rasguño en el hocico o las encías.',
    safeAlternatives: ['cola-de-burro', 'peperomia-sandia', 'violeta-africana'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/zebra-haworthia',
    leafAccent: '#3A6E57',
  },
  {
    slug: 'gerbera',
    commonName: 'Gerbera',
    regionalAliases: [
      'Margarita africana',
      'Margarita del Transvaal',
      'Flor gerbera',
      'Margarita gigante',
      'Gerbera de jardín',
    ],
    scientificName: 'Gerbera jamesonii',
    family: 'Asteraceae',
    habitat: 'ambos',
    lightNeed: 'Luz muy brillante o sol suave de mañana',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Flor vibrante y muy popular en ramos y macetas de regalo. Es una alternativa segura frente a crisantemos, tulipanes y lirios, que representan un riesgo importante para gatos y perros.',
    symptoms: [
      'No es tóxica para perros, gatos ni niños',
      'Malestar estomacal leve si se consumen pétalos o tallos en gran cantidad',
    ],
    firstAid:
      'Si proviene de un ramo de florería, enjuaga la boca con agua y revisa que no haya conservantes florales en el agua del jarrón ni pesticidas en los pétalos.',
    safeAlternatives: ['rosa-comun', 'orquidea-phalaenopsis', 'violeta-africana'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/gerber-daisy',
    leafAccent: '#5A8F49',
  },
  {
    slug: 'rosa-comun',
    commonName: 'Rosal o Rosa Común',
    regionalAliases: [
      'Rosa',
      'Rosal de jardín',
      'Rosal mini',
      'Rosa de Castilla',
      'Rosal trepador',
    ],
    scientificName: 'Rosa spp.',
    family: 'Rosaceae',
    habitat: 'exterior',
    lightNeed: 'Pleno sol, al menos 6 horas diarias',
    toxicity: { perros: 'safe', gatos: 'safe', ninos: 'safe' },
    toxicPrinciple: 'Ninguno (no tóxica según ASPCA)',
    summary:
      'Las rosas verdaderas del género Rosa no son tóxicas para perros, gatos ni niños. El único riesgo físico real son sus espinas, además de posibles fungicidas o insecticidas aplicados en rosas comerciales.',
    symptoms: [
      'Sin toxicidad química en pétalos ni hojas',
      'Posibles pinchazos, rasguños en boca o patas por las espinas',
      'Leve malestar digestivo si se ingieren muchos pétalos',
    ],
    firstAid:
      'Revisa boca, lengua y almohadillas para descartar espinas clavadas y lava cualquier rasguño con agua limpia. Si son rosas de florería, verifica que no tengan pesticidas ni conservantes en el agua.',
    safeAlternatives: ['gerbera', 'orquidea-phalaenopsis', 'romero'],
    sourceName: 'ASPCA Animal Poison Control',
    sourceUrl:
      'https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/rose',
    leafAccent: '#4B7A4A',
  },
];
