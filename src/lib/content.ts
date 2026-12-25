import type { HairProfile } from "@/lib/store";

export type Ingredient = {
  name: string;
  aliases: string[];
  role: string;
  about: string;
  caution?: string;
};

export const INGREDIENTS: Ingredient[] = [
  { name: "Aqua", aliases: ["water", "eau"], role: "Solvente", about: "Base de la mayoría de fórmulas. Disuelve el resto de ingredientes." },
  { name: "Sodium Laureth Sulfate", aliases: ["sles"], role: "Surfactante aniónico", about: "Limpia y hace espuma. Es más suave que el lauril sulfato, pero en lavados diarios puede resecar la fibra teñida o porosa.", caution: "Si el color se apaga rápido, alterna con un surfactante más suave." },
  { name: "Sodium Lauryl Sulfate", aliases: ["sls"], role: "Surfactante aniónico", about: "Detergente eficaz contra residuos y silicón pesado. Es el más desengrasante de los sulfatos habituales.", caution: "En cabello seco, rizado o decolorado conviene no usarlo a diario." },
  { name: "Cocamidopropyl Betaine", aliases: ["capb"], role: "Surfactante anfotérico", about: "Suaviza la fórmula y reduce la irritación de los aniónicos. Muy habitual en champús suaves." },
  { name: "Decyl Glucoside", aliases: [], role: "Surfactante no iónico", about: "Derivado de azúcar y grasa. Limpia con poca espuma y suele tolerarse bien en cuero sensible." },
  { name: "Coco-Glucoside", aliases: [], role: "Surfactante no iónico", about: "Limpieza suave, a menudo combinado con acondicionadores catiónicos." },
  { name: "Glycerin", aliases: ["glycerol", "glicerina"], role: "Humectante", about: "Atrae agua a la fibra. Útil en porosidad media y alta si el ambiente no es muy seco.", caution: "En climas muy secos y cabello fino, un porcentaje alto puede dejarlo áspero si no hay un emoliente después." },
  { name: "Propylene Glycol", aliases: [], role: "Humectante y solvente", about: "Ayuda a disolver activos y retiene agua. En algunas pieles irrita si la fórmula es leave-in y va muy arriba." },
  { name: "Butylene Glycol", aliases: [], role: "Humectante", about: "Humectante ligero, frecuente en sérums." },
  { name: "Panthenol", aliases: ["provitamina b5", "d-panthenol"], role: "Humectante acondicionador", about: "Mejora el tacto, reduce el encrespado superficial y aporta flexibilidad." },
  { name: "Behentrimonium Chloride", aliases: [], role: "Acondicionador catiónico", about: "Se adhiere a la fibra dañada, desenreda y suaviza sin ser una silicona." },
  { name: "Behentrimonium Methosulfate", aliases: [], role: "Acondicionador catiónico", about: "Similar al cloruro de behentrimonio, habitual en mascarillas y acondicionadores." },
  { name: "Cetrimonium Chloride", aliases: [], role: "Acondicionador catiónico", about: "Desenreda y tiene algo de efecto antiestático. En aclarado se usa a baja dosis." },
  { name: "Cetyl Alcohol", aliases: ["alcohol cetílico"], role: "Alcohol graso", about: "Emoliente, no es un alcohol que seque. Espesa la crema y aporta deslizamiento." },
  { name: "Cetearyl Alcohol", aliases: ["alcohol cetearylic"], role: "Alcohol graso", about: "Mezcla de cetílico y estearílico. Da cuerpo a mascarillas y cremas de peinado." },
  { name: "Stearyl Alcohol", aliases: [], role: "Alcohol graso", about: "Emoliente sólido. Ayuda a que la fórmula no gotee." },
  { name: "Alcohol Denat", aliases: ["alcohol denat.", "sd alcohol", "alcohol"], role: "Solvente volátil", about: "Ayuda a que un producto se seque rápido. En un champú que se aclara pesa poco; en un leave-in, si va entre los primeros, puede resecar.", caution: "Distínguelo de los alcoholes grasos (cetílico, cetearyl, estearílico), que no resecan." },
  { name: "Isopropyl Alcohol", aliases: [], role: "Solvente volátil", about: "Seca rápido. En leave-in o laca puede deshidratar la fibra si se usa a diario." },
  { name: "Dimethicone", aliases: [], role: "Silicona", about: "Crea una película que da brillo y controla el frizz. No entra en la corteza: se queda en superficie.", caution: "Se retira mejor con un champú que tenga algo de detergencia. No es mala; se acumula si solo usas co-wash." },
  { name: "Amodimethicone", aliases: [], role: "Silicona aminofuncional", about: "Se deposita sobre todo en zonas dañadas. Muy usada en cabello poroso y teñido." },
  { name: "Cyclopentasiloxane", aliases: ["cyclopentasiloxane"], role: "Silicona volátil", about: "Da deslizamiento y se evapora en parte. Sensación ligera en sérums." },
  { name: "Dimethiconol", aliases: [], role: "Silicona", about: "Película más densa que el dimethicone fluido. Brillo y anti-frizz." },
  { name: "Argania Spinosa Kernel Oil", aliases: ["argan oil", "aceite de argán"], role: "Aceite emoliente", about: "Rico en ácidos grasos y algo de tocoferol. Sella y da brillo en poca cantidad." },
  { name: "Cocos Nucifera Oil", aliases: ["coconut oil", "aceite de coco"], role: "Aceite", about: "Penetra mejor que otros aceites porque tiene ácidos grasos de cadena media. Puede reducir la hinchazón de la fibra en el lavado.", caution: "En porosidad baja y cabello fino a menudo apelmaza." },
  { name: "Butyrospermum Parkii Butter", aliases: ["shea butter", "manteca de karité"], role: "Manteca oclusiva", about: "Sella la humedad. Muy útil en texturas rizadas y afro, en los largos." },
  { name: "Simmondsia Chinensis Seed Oil", aliases: ["jojoba"], role: "Cera líquida", about: "Parecida al sebo. Ligera para puntas y cuero cabelludo que no sea muy graso." },
  { name: "Ricinus Communis Seed Oil", aliases: ["castor oil", "aceite de ricino"], role: "Aceite", about: "Muy viscoso. Da brillo en las puntas mezclado, no como mascarilla pesada en todo el cabello fino." },
  { name: "Hydrolyzed Keratin", aliases: ["queratina hidrolizada"], role: "Proteína", about: "Fragmentos de queratina que se adhieren a la fibra dañada y mejoran la resistencia temporalmente.", caution: "Si el cabello se pone rígido o opaco, hay exceso de proteína: vuelve a la hidratación." },
  { name: "Hydrolyzed Wheat Protein", aliases: [], role: "Proteína", about: "Forma película y aporta cuerpo. Quien tenga alergia al trigo debe mirar el etiquetado del producto." },
  { name: "Hydrolyzed Silk", aliases: [], role: "Proteína", about: "Sensación suave y algo de brillo. Misma lógica que el resto de proteínas: no a diario en cabello fino de porosidad baja." },
  { name: "Sodium Hyaluronate", aliases: ["hyaluronic acid", "ácido hialurónico"], role: "Humectante", about: "Retiene agua. En el cabello funciona mejor con un emoliente que evite que esa agua se evapore." },
  { name: "Citric Acid", aliases: ["ácido cítrico"], role: "Ajuste de pH", about: "Baja el pH para cerrar la cutícula tras el lavado. También aparece en tratamientos ácidos tipo bonding, a dosis distintas." },
  { name: "Disodium EDTA", aliases: ["tetrasodium edta", "edta"], role: "Quelante", about: "Atrapa calcio y metales del agua. Ayuda a que el champú limpie mejor y a que el color no se oxide tan rápido." },
  { name: "Phenoxyethanol", aliases: [], role: "Conservante", about: "Evita que la fórmula con agua se contamine. Permitido en cosmética dentro de un límite." },
  { name: "Methylisothiazolinone", aliases: ["mit"], role: "Conservante", about: "Conservante eficaz y conocido sensibilizante.", caution: "En leave-in está muy restringido en la UE. Si el cuero reacciona, cambia de producto." },
  { name: "Parfum", aliases: ["fragrance", "aroma"], role: "Fragancia", about: "Mezcla olfativa. No dice qué moléculas lleva; los alérgenos concretos se declaran aparte." },
  { name: "Limonene", aliases: [], role: "Alérgeno de fragancia", about: "Componente cítrico que hay que declarar por encima de cierta dosis.", caution: "Puede irritar cuero cabelludo sensible. No es un activo de cuidado." },
  { name: "Linalool", aliases: [], role: "Alérgeno de fragancia", about: "Nota floral habitual. Mismo criterio: declaración obligatoria, posible irritación." },
  { name: "Citral", aliases: [], role: "Alérgeno de fragancia", about: "Nota de limón. Sensibilizante potencial en piel reactiva." },
  { name: "Tocopherol", aliases: ["vitamin e", "tocoferol"], role: "Antioxidante", about: "Protege los aceites de la fórmula para que no se enrancien. En la fibra, el efecto es modesto." },
  { name: "Niacinamide", aliases: [], role: "Activo de cuero cabelludo", about: "En la piel apoya la barrera. En el cabello no repara la corteza; va dirigido al cuero." },
  { name: "Salicylic Acid", aliases: ["ácido salicílico"], role: "Queratolítico", about: "Ayuda a despegar escamas y a limpiar cuero graso.", caution: "Puede irritar. En embarazo, pide criterio sanitario antes de usarlo a diario." },
  { name: "Piroctone Olamine", aliases: [], role: "Anticaspa", about: "Activo antimicótico cosmético frente a la caspa común. Se usa en el cuero, con tiempo de pose." },
  { name: "Polyquaternium-10", aliases: [], role: "Acondicionador", about: "Polímero catiónico derivado de celulosa. Desenreda y no es silicona." },
  { name: "Guar Hydroxypropyltrimonium Chloride", aliases: [], role: "Acondicionador", about: "Guar catiónica. Da deslizamiento, sobre todo en cabello grueso, y a veces algo de residuo si se abusa." },
  { name: "Aloe Barbadensis Leaf Juice", aliases: ["aloe"], role: "Extracto", about: "Jugo acuoso, mayormente agua con polisacáridos. Calma la sensación, no sustituye a un acondicionador." },
  { name: "Mel", aliases: ["honey", "miel"], role: "Humectante", about: "Azúcares que retienen agua. En mascarilla da tacto suave; hay que aclarar bien." },
  { name: "Paraffinum Liquidum", aliases: ["mineral oil", "aceite mineral"], role: "Oclusivo", about: "Sella en superficie. No nutre la corteza. Útil contra el frizz, pesado en porosidad baja." },
  { name: "Petrolatum", aliases: ["vaselina", "petrolatum"], role: "Oclusivo", about: "Barrera muy oclusiva. Frecuente en pomadas y puntas extremas." },
  { name: "Hydrogen Peroxide", aliases: ["peróxido de hidrógeno", "agua oxigenada"], role: "Oxidante", about: "Aclara la melanina en coloración o decoloración. No es un ingrediente de cuidado.", caution: "Daña enlaces del cabello. No se mezcla a ojo ni se aplica sobre cuero irritado." },
  { name: "Ammonium Hydroxide", aliases: ["ammonia", "amoniaco"], role: "Alcalinizante", about: "Abre la cutícula para que entre el color oxidativo. Huele fuerte y puede irritar.", caution: "La ausencia de amoniaco no significa que el tinte sea inocuo: otras bases también abren la cutícula." },
  { name: "Ethanolamine", aliases: ["mea"], role: "Alcalinizante", about: "Alternativa al amoniaco en muchos tintes. También sube el pH." },
  { name: "p-Phenylenediamine", aliases: ["p-phenylenediamine", "ppd", "1,4-phenylenediamine"], role: "Precursor de tinte", about: "Forma el color oscuro oxidativo.", caution: "Alérgeno importante. La prueba de parche 48 horas antes no es opcional, aunque ya te hayas teñido otras veces." },
  { name: "Toluene-2,5-Diamine Sulfate", aliases: ["ptsd"], role: "Precursor de tinte", about: "Sustituto frecuente del PPD. También puede sensibilizar." },
  { name: "Resorcinol", aliases: ["resorcinol"], role: "Acoplador de tinte", about: "Participa en el tono. Irritante potencial del cuero cabelludo." },
  { name: "Camellia Sinensis Leaf Extract", aliases: ["tea extract"], role: "Extracto antioxidante", about: "Extracto de té. Aporta antioxidantes a la fórmula; el efecto en una mecha ya dañada es limitado." },
];

export type Article = {
  slug: string;
  category: string;
  title: string;
  lede: string;
  minutes: number;
  image: string;
  sections: { h: string; paragraphs: string[] }[];
  quiz: { q: string; options: string[]; answer: number; why: string }[];
};

export const ARTICLES: Article[] = [
  {
    slug: "anatomia",
    category: "Anatomía del cabello",
    title: "Qué es realmente un cabello",
    lede: "La fibra que peinas es tejido muerto. Lo vivo está en el folículo, bajo la piel.",
    minutes: 4,
    image: "/gallery/long.jpg",
    sections: [
      {
        h: "Tres capas",
        paragraphs: [
          "La cutícula es la capa externa de escamas, como tejas. Cuando está cerrada, el cabello brilla y no se enreda. El calor alto, la decoloración y la fricción la levantan.",
          "La corteza es casi toda la fibra: queratina, enlaces y el pigmento. Ahí viven la fuerza y el color. La médula, si existe, es un canal central y no decide la salud del cabello.",
        ],
      },
      {
        h: "Enlaces",
        paragraphs: [
          "Los puentes disulfuro (azufre) dan la forma permanente: liso, rizo o patrón coily. Un alisado químico o una permanente los reordenan. No vuelven solos con una mascarilla.",
          "Los puentes de hidrógeno se rompen con agua y se rehacen al secar. Por eso el rizo se redefine húmedo y el liso se estira mojado. Los enlaces salinos dependen del pH.",
        ],
      },
    ],
    quiz: [
      { q: "¿Dónde está el pigmento?", options: ["Solo en la cutícula", "Sobre todo en la corteza", "En el sebo"], answer: 1, why: "La melanina vive en la corteza. La cutícula es casi transparente." },
      { q: "Un puente de hidrógeno…", options: ["Solo lo rompe un alisado", "Se abre con el agua y se cierra al secar", "Es una silicona"], answer: 1, why: "Por eso peinar en mojado fija una forma que cambia al lavar." },
      { q: "La parte viva del pelo está…", options: ["En las puntas", "En el folículo", "En la médula"], answer: 1, why: "Cuando la fibra asoma, las células ya están queratinizadas." },
    ],
  },
  {
    slug: "tipos",
    category: "Tipos de cabello",
    title: "Liso, ondulado, rizado y coily",
    lede: "El patrón no es una nota de belleza. Cambia cómo se reparte el sebo y qué producto pesa.",
    minutes: 4,
    image: "/gallery/curls.jpg",
    sections: [
      {
        h: "El sistema Andre Walker, con matices",
        paragraphs: [
          "1 es liso, 2 ondulado, 3 rizado y 4 coily. Las letras A, B y C describen lo cerrado del patrón. Un mismo cabeza puede tener dos patrones, sobre todo si hubo calor o color.",
          "El sebo baja fácil por un liso y apenas recorre un coily. Por eso las raíces grasas con puntas secas son frecuentes en rizos, no un fallo de higiene.",
        ],
      },
      {
        h: "Qué no hacer",
        paragraphs: [
          "Cepillar en seco un rizo o un coily rompe el rizo y levanta la cutícula. Mejor peine de púas anchas o dedos, con el cabello húmedo y con deslizamiento.",
          "No existe un champú universal. La densidad, el grosor y lo que te hayas hecho (tinte, alisado) importan tanto como el patrón.",
        ],
      },
    ],
    quiz: [
      { q: "Un 3B es…", options: ["Liso grueso", "Rizo en espiral media", "Coily muy cerrado"], answer: 1, why: "La familia 3 es rizada; la B suele ser un rizo definido de tamaño medio." },
      { q: "¿Por qué un rizo se ve más seco en las puntas?", options: ["Porque no tiene cutícula", "Porque el sebo recorre mal la curva", "Porque no se puede hidratar"], answer: 1, why: "La curva frena el sebo. Hidratar las longitudes no obliga a lavar las raíces cada día." },
      { q: "Cepillar un afro en seco…", options: ["Define el rizo", "Rompe el patrón y crea frizz", "Cierra la cutícula"], answer: 1, why: "La definición se trabaja húmeda, con producto y sin tirar." },
    ],
  },
  {
    slug: "porosidad",
    category: "Porosidad",
    title: "Porosidad: cómo entra el agua",
    lede: "No se ve a simple vista con fiabilidad. Se intuye por el comportamiento y por la historia química.",
    minutes: 5,
    image: "/gallery/waves.jpg",
    sections: [
      {
        h: "Tres comportamientos",
        paragraphs: [
          "Porosidad baja: la cutícula está cerrada. El producto se queda encima, tarda en mojarse y en secarse. Conviene fórmulas ligeras, calor suave para que penetren y poco aceite.",
          "Porosidad alta: la cutícula está abierta, casi siempre por decoloración, calor o sol. Se moja y se seca rápido, pierde color y se enreda. Agradece proteína puntual, emolientes y menos lavados agresivos.",
          "La prueba del vaso (un cabello limpio que flota o se hunde) es orientativa y falla a menudo. No la tomes como un análisis de laboratorio.",
        ],
      },
    ],
    quiz: [
      { q: "Cabello decolorado que se seca enseguida suele ser…", options: ["Porosidad baja", "Porosidad alta", "Sin cutícula"], answer: 1, why: "La cutícula levantada deja entrar y salir el agua muy rápido." },
      { q: "En porosidad baja, un aceite pesado…", options: ["Siempre es obligatorio", "Suele apelmazar", "Abre los puentes disulfuro"], answer: 1, why: "Si la cutícula está cerrada, el aceite se queda en superficie." },
      { q: "La prueba del vaso…", options: ["Es un diagnóstico exacto", "Solo orienta y se equivoca", "Mide el color"], answer: 1, why: "Residuos de producto y la tensión superficial alteran el resultado." },
    ],
  },
  {
    slug: "hidratacion",
    category: "Hidratación y nutrición",
    title: "Agua, emoliente y sello",
    lede: "Hidratación no es echarse aceite. El aceite no contiene agua.",
    minutes: 4,
    image: "/gallery/ritual.jpg",
    sections: [
      {
        h: "Tres trabajos distintos",
        paragraphs: [
          "Humectantes (glicerina, pantenol, aloe, miel) acercan agua. Emolientes (alcoholes grasos, ésteres, aceites ligeros) rellenan huecos y dan deslizamiento. Oclusivos (mantecas, petrolato, algunas siliconas) frenan la evaporación.",
          "Orden útil en rizo y coily: agua o leave-in humectante, crema emoliente y, si hace falta, una gota de aceite o manteca solo en longitudes. En liso fino, quédate en el primer paso o en una crema muy ligera.",
        ],
      },
    ],
    quiz: [
      { q: "El aceite de argán…", options: ["Hidrata porque es agua", "Sella y da brillo, no aporta agua", "Es una proteína"], answer: 1, why: "Sin agua previa, el aceite no hidrata: sella lo que haya, también la sequedad." },
      { q: "La glicerina es…", options: ["Un sulfato", "Un humectante", "Una silicona"], answer: 1, why: "Atrae agua. En clima muy seco conviene acompañarla de emoliente." },
      { q: "En cabello fino liso, la manteca de karité…", options: ["Casi nunca hace falta en toda la melena", "Sustituye al champú", "Aclara el color"], answer: 0, why: "Es oclusiva y pesa. Reservala a puntas muy secas." },
    ],
  },
  {
    slug: "proteinas",
    category: "Proteínas",
    title: "Proteína: refuerzo, no rutina diaria",
    lede: "La queratina hidrolizada parchea la fibra dañada. En exceso, la deja rígida y opaca.",
    minutes: 4,
    image: "/gallery/layers.jpg",
    sections: [
      {
        h: "Cuándo sí y cuándo no",
        paragraphs: [
          "Tiene sentido tras decoloración, calor frecuente o gomas que rompen, cuando el cabello se estira como un chicle y no recupera. Una mascarilla con proteína cada una o dos semanas suele bastar.",
          "Si ya cruje, no tiene movimiento o el rizo no se forma, para. Vuelve a humectantes y emolientes durante varios lavados. La proteína no arregla un puente disulfuro roto por un alisado.",
        ],
      },
    ],
    quiz: [
      { q: "Señal típica de exceso de proteína", options: ["Mucho brillo elástico", "Cabello rígido, seco y sin rizo", "Raíces grasas en una hora"], answer: 1, why: "La película proteica de más quita flexibilidad." },
      { q: "¿La proteína rehace un alisado químico?", options: ["Sí, en dos mascarillas", "No: eso son puentes disulfuro", "Solo si lleva argán"], answer: 1, why: "Los disulfuro se reordenan con reductores o calor extremo, no con keratina cosmética." },
      { q: "Cabello decolorado gomoso…", options: ["Puede beneficiarse de proteína puntual", "Debe evitar toda proteína siempre", "Solo necesita laca"], answer: 0, why: "La elasticidad sin retorno pide refuerzo, sin convertirlo en hábito semanal eterno." },
    ],
  },
  {
    slug: "leer-inci",
    category: "Ingredientes cosméticos",
    title: "Cómo se lee una lista INCI",
    lede: "Van de más a menos, por encima del 1 %. Por debajo pueden ir en cualquier orden.",
    minutes: 4,
    image: "/gallery/ritual.jpg",
    sections: [
      {
        h: "Lo que el orden dice",
        paragraphs: [
          "Si Alcohol Denat. es el segundo ingrediente de un leave-in, va a secar. Si es el décimo de un champú que se aclara, casi no se nota. El puesto importa más que el miedo al nombre.",
          "Los nombres en latín de las plantas no garantizan concentración útil: un extracto al final de la lista es márketing. Los alérgenos de perfume (limoneno, linalool, citral) se listan cuando superan el umbral legal.",
        ],
      },
    ],
    quiz: [
      { q: "El primer ingrediente suele ser…", options: ["El más caro", "El de mayor porcentaje", "El activo estrella"], answer: 1, why: "Hasta el 1 % el orden es decreciente. Casi siempre empieza por agua." },
      { q: "Cetyl Alcohol…", options: ["Reseca como el alcohol de la laca", "Es un alcohol graso emoliente", "Es un tinte"], answer: 1, why: "Los alcoholes grasos espesan y suavizan." },
      { q: "Un extracto el último…", options: ["Es el ingrediente principal", "Puede ir a dosis de perfume", "Anula los sulfatos"], answer: 1, why: "Por debajo del 1 % el orden ya no informa de la cantidad." },
    ],
  },
  {
    slug: "color-aula",
    category: "Colorimetría",
    title: "Altura, reflejo y fondo",
    lede: "El número grande es lo claro. El decimal es el reflejo. Debajo, el pigmento que aparece al aclarar no se elige.",
    minutes: 5,
    image: "/gallery/color.jpg",
    sections: [
      {
        h: "La escala",
        paragraphs: [
          "Del 1 (negro) al 10 (rubio muy claro). Aclarar es destruir melanina con oxidante, no «poner rubio». Al romper el pigmento natural sale, en este orden aproximado, rojo, naranja y amarillo.",
          "Un reflejo ceniza o irisado contrarresta el cálido que no quieres. No puede subir de altura: un tinte 8 no convierte un 4 en un 8. Para eso hace falta decoloración, y con ella, daño real.",
        ],
      },
      {
        h: "Seguridad",
        paragraphs: [
          "Tinte oxidativo: prueba de alergia 48 h antes, aunque el bote diga «sin amoniaco». No se aplica sobre cuero irritado, ni se mezclan oxidantes de dos marcas a ojo.",
          "Las correcciones (fondo naranja, banda manchada, negro que no sube) se valoran mecha a mecha. En casa es fácil romper el cabello antes de llegar al tono.",
        ],
      },
    ],
    quiz: [
      { q: "Un 7.1 indica…", options: ["Altura 1 y reflejo 7", "Altura 7 y reflejo ceniza, en el sistema más usado", "Decoloración de 7 volúmenes"], answer: 1, why: "El entero es la altura. El .1 suele ser ceniza, pero la marca manda: míralo en su carta." },
      { q: "¿Un tinte puede aclarar varios tonos?", options: ["Sí, todos", "El oxidativo aclara poco el natural; no sustituye una decoloración", "Solo si es baño de color"], answer: 1, why: "El baño de color solo deposita. El permanente aclara de forma limitada el cabello natural." },
      { q: "La prueba de alergia…", options: ["Sobrar si ya te tiñes", "Se hace 48 h antes con tinte oxidativo", "Solo aplica a las mechas"], answer: 1, why: "La alergia al PPD puede aparecer aunque antes no hubiera reacción." },
    ],
  },
  {
    slug: "peinado",
    category: "Técnicas de peinado",
    title: "Calor, tensión y secado",
    lede: "La forma bonita de hoy no debería ser la rotura de dentro de un mes.",
    minutes: 4,
    image: "/gallery/bangs.jpg",
    sections: [
      {
        h: "Calor con criterio",
        paragraphs: [
          "El cabello mojado y la plancha no se llevan: el agua hierve dentro de la fibra. Seca al 80 % antes. Protector térmico en longitudes, nunca como permiso para la temperatura máxima.",
          "Por debajo de 180 °C en cabello medio sano; menos si está decolorado. Una pasada lenta quema más que dos rápidas a menos grados.",
        ],
      },
      {
        h: "Tensión",
        paragraphs: [
          "Coleteros finos, trenzas húmedas muy tirantes y extensiones mal puestas rompen la línea de implantación. Si duele, está demasiado fuerte. Alterna la zona de la coleta.",
        ],
      },
    ],
    quiz: [
      { q: "Plancha sobre cabello empapado…", options: ["Define mejor", "Puede reventar la fibra por el vapor", "Sustituye al protector"], answer: 1, why: "El agua interna se expande con el calor." },
      { q: "Un protector térmico…", options: ["Anula cualquier temperatura", "Reduce el daño, no lo borra", "Hidrata igual que una mascarilla"], answer: 1, why: "Es una película. El calor extremo sigue desnaturalizando queratina." },
      { q: "Dolor en una trenza…", options: ["Significa que va a durar", "Es exceso de tensión", "Activa el crecimiento"], answer: 1, why: "La tensión crónica inflama el folículo y puede dejar alopecia de tracción." },
    ],
  },
  {
    slug: "cuero",
    category: "Cuidado del cuero cabelludo",
    title: "Cuero cabelludo no es fibra",
    lede: "El champú se piensa para la piel de la cabeza. La mascarilla, para las longitudes.",
    minutes: 4,
    image: "/gallery/bob.jpg",
    sections: [
      {
        h: "Grasa, sequedad y escamas",
        paragraphs: [
          "Cuero graso: lava las raíces cuando haga falta, aunque el rizo pida espaciar. Puedes lavar solo raíces y emolientar puntas. No compensa dejar sebo una semana: no se «regula» por abandono.",
          "Descamación fina y picor puede ser caspa (malassezia) o piel seca. No es lo mismo: el aceite esencial «porque sí» a menudo irrita más. Piroctona olamina es un activo cosmético habitual; si hay placas gruesas, dolor o caída en mechones, toca dermatología.",
        ],
      },
    ],
    quiz: [
      { q: "La mascarilla de puntas…", options: ["También se deja en las raíces siempre", "Se evita en raíces grasas", "Sustituye al diagnóstico médico"], answer: 1, why: "Oclusivos en un cuero graso lo apelmazan." },
      { q: "No lavar nunca el cuero graso…", options: ["Equilibra el sebo", "Suele empeorar olor, picor y residuo", "Cierra la cutícula"], answer: 1, why: "El sebo no se educa dejando de lavar. Se ajusta la frecuencia y el surfactante." },
      { q: "Placas dolorosas y caída en claros…", options: ["Se resuelven con vinagre", "Hay que consultar a dermatología", "Son porosidad baja"], answer: 1, why: "Esto sale del cuidado cosmético." },
    ],
  },
  {
    slug: "mitos",
    category: "Mitos capilares",
    title: "Lo que el bote promete y el folículo no hace",
    lede: "Cortar no acelera el crecimiento. El aceite de ricino no fabrica folículos nuevos.",
    minutes: 4,
    image: "/gallery/coily.jpg",
    sections: [
      {
        h: "Cuatro mitos tenaces",
        paragraphs: [
          "El cabello crece desde el folículo, unos 1 a 1,5 cm al mes, con genética y salud de por medio. Cortar las puntas solo quita la parte abierta para que no se enrede: el ritmo no cambia.",
          "Enjuagar con agua fría aplana la cutícula un poco. No «cierra los poros» para siempre ni repara una decoloración. Dormir con el pelo mojado sobre la almohada favorece fricción y, en cuero, a veces mal olor. Una coleta alta y tirante cada noche no hace crecer: puede romper.",
          "Un sérum con cafeína o ricino puede mejorar el aspecto del cuero. No es un tratamiento de alopecia androgenética. Esa conversación es médica.",
        ],
      },
    ],
    quiz: [
      { q: "Cortar cada luna nueva…", options: ["Duplica el crecimiento", "Solo retira punta estropeada", "Cambia la porosidad del cuero"], answer: 1, why: "El folículo no se entera del corte." },
      { q: "Agua fría al aclarar…", options: ["Repara puentes disulfuro", "Puede alisar la cutícula un momento", "Aclara dos tonos"], answer: 1, why: "Es un gesto de acabado, no una reconstrucción." },
      { q: "Aceite de ricino en el cuero…", options: ["Crea folículos nuevos", "Puede dar brillo y también comedones; no trata la alopecia", "Sustituye al protector térmico"], answer: 1, why: "Es un aceite oclusivo. La alopecia tiene otras causas." },
    ],
  },
];

export const LOOKS = [
  { id: "bob", title: "Bob francés", image: "/gallery/bob.jpg", blurb: "A la mandíbula, limpio, con peso en las puntas.", tags: ["Cortos", "Liso", "Capas"] },
  { id: "bangs", title: "Flequillo cortina", image: "/gallery/bangs.jpg", blurb: "Abre la cara sin un flequillo recto que pida plancha a diario.", tags: ["Flequillos", "Medios", "Liso"] },
  { id: "layers", title: "Capas medias", image: "/gallery/layers.jpg", blurb: "Capas largas que mueven un ondulado sin vaciar la coronilla.", tags: ["Medios", "Capas", "Ondulado"] },
  { id: "waves", title: "Onda suelta", image: "/gallery/waves.jpg", blurb: "Ondulación ancha. Mejor crema ligera que aceite en toda la melena.", tags: ["Largos", "Ondulado"] },
  { id: "long", title: "Liso largo", image: "/gallery/long.jpg", blurb: "Una sola longitud con brillo. El calor, si se usa, va con protector y poca pasada.", tags: ["Largos", "Liso"] },
  { id: "curls", title: "Rizo definido", image: "/gallery/curls.jpg", blurb: "Definición en húmedo, secado sin tocar y manos quietas.", tags: ["Medios", "Rizos"] },
  { id: "coily", title: "Textura coily", image: "/gallery/coily.jpg", blurb: "Hidratación, sello ligero y estilos que no tiren de la sien.", tags: ["Afro", "Cortos"] },
  { id: "braid", title: "Recogido trenzado", image: "/gallery/braid.jpg", blurb: "Trenza baja con tensión cómoda. Si duele, se rehace.", tags: ["Recogidos", "Trenzas", "Largos"] },
  { id: "color", title: "Melt cobrizo", image: "/gallery/color.jpg", blurb: "Un reflejo cálido pide champú suave, agua no muy caliente y poco sol directo.", tags: ["Color", "Largos"] },
] as const;

export const LOOK_FILTERS = ["Todos", "Cortos", "Medios", "Largos", "Capas", "Flequillos", "Liso", "Ondulado", "Rizos", "Afro", "Recogidos", "Trenzas", "Color"];

export function adviceFor(profile: HairProfile): { summary: string; steps: string[]; cautions: string[] } {
  const steps: string[] = [];
  const cautions: string[] = [];
  const curly = profile.type === "rizado" || profile.type === "afro" || profile.curl.startsWith("3") || profile.curl.startsWith("4");

  if (profile.scalp === "Graso") steps.push("Lava las raíces cuando se engrasen. No hace falta empapar las puntas de champú cada vez.");
  else if (profile.scalp === "Seco") steps.push("Champú suave en el cuero. Si pica o descamas en placas, no lo tapes con aceite esencial.");
  else steps.push("Champú en el cuero cabelludo, masaje corto, agua tibia.");

  if (profile.porosity === "Alta") {
    steps.push("Acondicionador de medios a puntas. Una mascarilla con algo de proteína cada una o dos semanas, no en cada lavado.");
    steps.push("Sella con una crema o una gota de aceite solo donde se abra la cutícula: puntas y zonas decoloradas.");
  } else if (profile.porosity === "Baja") {
    steps.push("Fórmulas ligeras. Si usas mascarilla, con calor suave de un gorro, y aclárala bien para que no quede película.");
    cautions.push("Los aceites densos y las mantecas en toda la melena suelen apelmazar la porosidad baja.");
  } else {
    steps.push("Alterna hidratación y, si la fibra está gastada, una proteína ocasional.");
  }

  if (curly) {
    steps.push("Define en húmedo, con leave-in y crema, y seca sin cepillar. Duerme con protección de tela si se enreda.");
  }
  if (profile.needs.includes("Color") || profile.treatments.some((t) => /tinte|decolor|mecha|henna/i.test(t))) {
    steps.push("Agua no muy caliente, protector si hay calor y un champú que no sea el detergente más fuerte de tu estantería.");
    cautions.push("Un baño de color mantiene el reflejo; no corrige un fondo naranja. Eso es otra técnica, con prueba de mecha.");
  }
  if (profile.fiber === "Muy dañada" || profile.fiber === "Dañada") {
    cautions.push("Reduce plancha y coleta tirante hasta que la fibra deje de estirarse como un chicle.");
  }
  if (profile.silicones === "No") steps.push("Si evitas siliconas, revisa dimethicone, amodimethicone y dimethiconol. Sustitúyelas por catiónicos o aceites ligeros, no por más lavados.");
  if (profile.sulfates === "No") cautions.push("Sin sulfatos, un residuo de silicona o de pomada puede quedarse. Un lavado más detergente al mes no es un fracaso.");

  const summary = `${profile.type || "Cabello"} ${profile.curl} · porosidad ${profile.porosity.toLowerCase()} · grosor ${profile.thickness.toLowerCase()} · cuero ${profile.scalp.toLowerCase()}.`;
  return { summary, steps, cautions };
}

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

export function splitInci(raw: string): string[] {
  return raw
    .replace(/ingredients?:/gi, "")
    .split(/[,;\n•]+/)
    .map((part) => part.replace(/\(.*?\)/g, " ").replace(/\s+/g, " ").trim())
    .filter((part) => part.length > 1 && !/^\d+%?$/.test(part));
}

export function lookupIngredient(name: string): Ingredient | undefined {
  const key = norm(name);
  return INGREDIENTS.find((item) => norm(item.name) === key || item.aliases.some((alias) => norm(alias) === key));
}

export type ToneLevel = { n: number; name: string; swatch: string };

export const TONE_LEVELS: ToneLevel[] = [
  { n: 1, name: "Negro", swatch: "#1c1412" },
  { n: 2, name: "Moreno", swatch: "#3a271c" },
  { n: 3, name: "Castaño oscuro", swatch: "#5a3824" },
  { n: 4, name: "Castaño", swatch: "#7a4a2a" },
  { n: 5, name: "Castaño claro", swatch: "#a06a3c" },
  { n: 6, name: "Rubio oscuro", swatch: "#c49255" },
  { n: 7, name: "Rubio", swatch: "#d7b072" },
  { n: 8, name: "Rubio claro", swatch: "#e6cb90" },
  { n: 9, name: "Rubio muy claro", swatch: "#f0ddb0" },
  { n: 10, name: "Rubio extra claro", swatch: "#f7edd0" },
];

export const REFLECTIONS = [
  { code: "1", name: "Ceniza", does: "Aporta frío. Ayuda a apagar naranja y amarillo, según la altura." },
  { code: "2", name: "Irisado", does: "Violeta. Es el contrario del amarillo que queda en rubios claros." },
  { code: "3", name: "Dorado", does: "Calienta y da luz. No neutraliza un naranja: lo acompaña." },
  { code: "4", name: "Cobrizo", does: "Naranja-rojo cosmético. Sobre un fondo ya naranja, lo intensifica." },
  { code: "5", name: "Caoba", does: "Rojo amarronado. Depositar, no aclarar." },
  { code: "6", name: "Rojo", does: "Reflejo intenso. Se va antes que la altura en los lavados." },
  { code: "7", name: "Mate / verde", does: "En muchas cartas contrarresta el rojo. Confirma el número en la marca." },
];

export const COLOR_CHAPTERS = [
  {
    title: "Teoría del color",
    paragraphs: [
      "En peluquería se usa la rueda para neutralizar: el contrario apaga. Naranja frente a azul (cenizas), amarillo frente a violeta (irisados), rojo frente a verde (mates). Mezclar «a ver qué pasa» sin mirar el fondo de decoloración suele ensuciar el tono.",
      "La numeración no es igual en todas las marcas. El esquema entero.decimal (7.13) es el más extendido en Europa: altura, reflejo principal, reflejo secundario. Mira siempre la carta del tubo que tienes en la mano.",
    ],
  },
  {
    title: "Permanente, semipermanente y baño de color",
    paragraphs: [
      "El tinte permanente (oxidativo) usa precursor y oxidante. Cubre cana, cambia el reflejo y puede aclarar ligeramente el cabello natural. Necesita prueba de alergia.",
      "El semipermanente suele ir sin oxidante o con uno muy bajo. Dura varios lavados y no aclara. El baño de color o gloss es un depósito ácido o suave para avivar un tono ya conseguido y disimular un reflejo apagado. No levanta un castaño a rubio.",
    ],
  },
  {
    title: "Mantenimiento y cabello teñido",
    paragraphs: [
      "El reflejo se va antes que la altura. Agua muy caliente, sol, cloro y champús muy detergentes lo aceleran. Un gloss en el lavado o en el salón devuelve reflejo; no repara la corteza.",
      "Espera para volver a decolorar. Si la mecha se estira y no vuelve, el siguiente proceso debería ser más suave o directamente no hacerse.",
    ],
  },
  {
    title: "Corrección de color",
    paragraphs: [
      "Antes de corregir hay que nombrar el problema: ¿falta de altura, fondo cálido, banda oscura, mancha? Cada uno se trabaja distinto. Decolorar encima de un tinte oscuro no es lo mismo que matizar un rubio amarillo.",
      "La prueba de mecha dice si la fibra aguanta y qué fondo sale. Sin ella, una corrección en casa es una apuesta. Las decoloraciones repetidas y los removedores de color son trabajo de salón.",
    ],
    warning:
      "No mezcles oxidantes por tu cuenta ni apliques decoloración sobre el cuero irritado. El PPD y otros precursores pueden provocar alergia grave: prueba de parche 48 horas antes. Si hay ardor fuerte, hinchazón o dificultad para respirar, busca atención sanitaria.",
  },
];

export function searchLibrary(query: string): { title: string; href: string; kind: string; text: string }[] {
  const q = norm(query);
  if (q.length < 2) return [];
  const out: { title: string; href: string; kind: string; text: string }[] = [];
  for (const article of ARTICLES) {
    const blob = norm(`${article.title} ${article.category} ${article.lede} ${article.sections.map((s) => s.h + s.paragraphs.join(" ")).join(" ")}`);
    if (blob.includes(q)) out.push({ title: article.title, href: `/academia?a=${article.slug}`, kind: article.category, text: article.lede });
  }
  for (const look of LOOKS) {
    const blob = norm(`${look.title} ${look.blurb} ${look.tags.join(" ")}`);
    if (blob.includes(q)) out.push({ title: look.title, href: "/peinados", kind: "Corte o peinado", text: look.blurb });
  }
  for (const item of INGREDIENTS) {
    if (norm(`${item.name} ${item.aliases.join(" ")} ${item.role}`).includes(q)) {
      out.push({ title: item.name, href: "/ingredientes", kind: item.role, text: item.about });
    }
  }
  for (const chapter of COLOR_CHAPTERS) {
    if (norm(`${chapter.title} ${chapter.paragraphs.join(" ")}`).includes(q)) {
      out.push({ title: chapter.title, href: "/colorimetria", kind: "Colorimetría", text: chapter.paragraphs[0] ?? "" });
    }
  }
  return out.slice(0, 24);
}
