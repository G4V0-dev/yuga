export const CATEGORIAS = ["bufandas", "sacos", "gorros", "pantuflas", "adornos"] as const;

export type Categoria = (typeof CATEGORIAS)[number];

export type ColorVariante = {
  nombre: string;
  hex: string;
};

export type Producto = {
  id: string;
  slug: string;
  nombre: string;
  categoria: Categoria;
  precio: number;
  precioComparativo?: number;
  stock: number;
  descripcion: string;
  historia: string;
  materiales: string[];
  cuidados: string[];
  colores: ColorVariante[];
  tallas: string[];
  medidas: string;
  destacado: boolean;
  novedad: boolean;
  paleta: [string, string];
};

export const ETIQUETAS_CATEGORIA: Record<Categoria, string> = {
  bufandas: "Bufandas",
  sacos: "Sacos",
  gorros: "Gorros",
  pantuflas: "Pantuflas",
  adornos: "Adornos"
};

export const DESCRIPCION_CATEGORIA: Record<Categoria, string> = {
  bufandas: "Lana suave al cuello, tejida para acompañar el frío de la sabana.",
  sacos: "Abrigo de punto con caída generosa y calor que dura todo el día.",
  gorros: "Punto firme y cálido, con acabados a mano en cada remate.",
  pantuflas: "Descanso para los pies, fieltro y lana para el hogar.",
  adornos: "Pequeños objetos tejidos para vestir la casa en temporada."
};

export const productos: Producto[] = [
  {
    id: "p-001",
    slug: "bufanda-altura",
    nombre: "Bufanda Altura",
    categoria: "bufandas",
    precio: 189000,
    stock: 8,
    descripcion:
      "Una bufanda larga de punto arroz que abriga sin pesar. Su caída suave la hace fácil de llevar sobre sacos gruesos o chaquetas livianas.",
    historia:
      "Tejida en un taller familiar de Nobsa, Boyacá, con lana merino peinada a mano. Cada pieza tarda cerca de dos días en el telar.",
    materiales: ["100% lana merino", "Tinte de bajo impacto", "Hilado de origen nacional"],
    cuidados: [
      "Lavar a mano en agua fría con jabón neutro",
      "Secar en plano sobre una toalla, lejos del sol directo",
      "Guardar doblada para conservar la forma"
    ],
    colores: [
      { nombre: "Arena", hex: "#D9C8AE" },
      { nombre: "Terracota", hex: "#B5643F" },
      { nombre: "Oliva", hex: "#4E5B43" }
    ],
    tallas: ["Única"],
    medidas: "190 cm × 38 cm",
    destacado: true,
    novedad: false,
    paleta: ["#C9B79B", "#8C6A4F"]
  },
  {
    id: "p-002",
    slug: "bufanda-bruma",
    nombre: "Bufanda Bruma",
    categoria: "bufandas",
    precio: 215000,
    stock: 5,
    descripcion:
      "Textura ligera de alpaca con un fleco delicado. Pensada para las mañanas de niebla y los viajes largos.",
    historia:
      "La fibra de alpaca llega de un pequeño criadero en Nariño y se teje en telares de pedal. El fleco se anuda a mano, hebra por hebra.",
    materiales: ["80% alpaca", "20% lana de oveja", "Fleco anudado a mano"],
    cuidados: [
      "Lavar a mano sin frotar",
      "No usar secadora ni colgar húmeda",
      "Airear entre usos en lugar de lavar con frecuencia"
    ],
    colores: [
      { nombre: "Gris niebla", hex: "#A8A6A0" },
      { nombre: "Azul petróleo", hex: "#415B63" },
      { nombre: "Hueso", hex: "#EFE7D8" }
    ],
    tallas: ["Única"],
    medidas: "180 cm × 32 cm",
    destacado: false,
    novedad: true,
    paleta: ["#B7B3AA", "#6E7A7C"]
  },
  {
    id: "p-003",
    slug: "bufanda-sendero",
    nombre: "Bufanda Sendero",
    categoria: "bufandas",
    precio: 169000,
    stock: 12,
    descripcion:
      "Punto trenzado de volumen medio, ideal para el clima frío de la montaña. Un clásico que combina con todo.",
    historia:
      "Inspirada en los caminos de páramo que rodean Tunja. El trenzado se replica de una manta antigua que aún vive en el taller.",
    materiales: ["100% lana de oveja", "Trenzado artesanal", "Orillos rematados a mano"],
    cuidados: [
      "Lavar a mano en agua tibia",
      "Enjuagar con agua a la misma temperatura",
      "Secar en plano y dar forma con las manos"
    ],
    colores: [
      { nombre: "Mostaza", hex: "#B98B3E" },
      { nombre: "Oliva", hex: "#4E5B43" },
      { nombre: "Tinta", hex: "#2B2622" }
    ],
    tallas: ["Única"],
    medidas: "175 cm × 30 cm",
    destacado: false,
    novedad: false,
    paleta: ["#BE9A5C", "#6D6A3C"]
  },
  {
    id: "p-004",
    slug: "saco-fjord",
    nombre: "Saco Fjord",
    categoria: "sacos",
    precio: 389000,
    stock: 6,
    descripcion:
      "Saco de cuello redondo y hombros caídos, tejido en punto grueso. Calor de invierno con una silueta limpia y cómoda.",
    historia:
      "Se teje en dos piezas y se une a mano en los hombros. El acabado del cuello se refuerza con una cinta de la misma lana.",
    materiales: ["100% lana merino gruesa", "Botones de tagua", "Costuras rematadas a mano"],
    cuidados: [
      "Lavar a mano o en ciclo lana con agua fría",
      "Secar en plano sobre superficie plana",
      "Doblar en lugar de colgar en percha"
    ],
    colores: [
      { nombre: "Crema", hex: "#E8DFCC" },
      { nombre: "Camel", hex: "#B48A62" },
      { nombre: "Oliva", hex: "#4E5B43" }
    ],
    tallas: ["XS", "S", "M", "L", "XL"],
    medidas: "Largo 62 cm en talla M",
    destacado: true,
    novedad: false,
    paleta: ["#D6C4A6", "#9A7A58"]
  },
  {
    id: "p-005",
    slug: "saco-nordico",
    nombre: "Saco Nórdico",
    categoria: "sacos",
    precio: 429000,
    stock: 4,
    descripcion:
      "Saco de alpaca con cuello alto y textura de canalé. Una pieza de abrigo para los días más fríos del año.",
    historia:
      "El canalé se teje en un telar de agujas finas que produce una tela densa y elástica. Se termina con un ribete tejido en el cuello.",
    materiales: ["70% alpaca", "30% lana merino", "Ribete tejido a mano"],
    cuidados: [
      "Lavar a mano con jabón para lana",
      "No retorcer ni escurrir con fuerza",
      "Planchar al vapor por el revés"
    ],
    colores: [
      { nombre: "Gris", hex: "#8E8C86" },
      { nombre: "Tinta", hex: "#2B2622" },
      { nombre: "Terracota", hex: "#B5643F" }
    ],
    tallas: ["XS", "S", "M", "L"],
    medidas: "Largo 66 cm en talla M",
    destacado: true,
    novedad: true,
    paleta: ["#9A9892", "#575552"]
  },
  {
    id: "p-006",
    slug: "saco-cordillera",
    nombre: "Saco Cordillera",
    categoria: "sacos",
    precio: 359000,
    stock: 9,
    descripcion:
      "Saco liviano de lana con bolsillos de plastrón y un punto texturizado que recuerda la piedra de río.",
    historia:
      "Nace de una colaboración con tejedoras de Sutatausa. El punto se trabaja en agujas circulares para evitar costuras laterales.",
    materiales: ["100% lana de oveja", "Bolsillos de plastrón", "Tejido sin costuras laterales"],
    cuidados: [
      "Lavar a mano en agua fría",
      "Secar en plano y lejos del calor directo",
      "Guardar con bolsas de cedro"
    ],
    colores: [
      { nombre: "Beige", hex: "#D5C3A4" },
      { nombre: "Chocolate", hex: "#6B4B37" },
      { nombre: "Verde musgo", hex: "#6A7150" }
    ],
    tallas: ["S", "M", "L", "XL"],
    medidas: "Largo 60 cm en talla M",
    destacado: false,
    novedad: false,
    paleta: ["#CBB795", "#7F6E56"]
  },
  {
    id: "p-007",
    slug: "gorro-brezo",
    nombre: "Gorro Brezo",
    categoria: "gorros",
    precio: 119000,
    stock: 10,
    descripcion:
      "Gorro de punto elástico con doblez ancho. Cubre las orejas y se ajusta sin apretar.",
    historia:
      "El doblez se teje en una sola pieza para que no queden costuras sobre la frente. Se remata con un pompón de lana cardada.",
    materiales: ["100% lana merino", "Pompón de lana cardada", "Tejido en una sola pieza"],
    cuidados: [
      "Lavar a mano en agua fría",
      "Retirar el pompón antes de lavar",
      "Secar en plano con la forma puesta"
    ],
    colores: [
      { nombre: "Terracota", hex: "#B5643F" },
      { nombre: "Oliva", hex: "#4E5B43" },
      { nombre: "Crema", hex: "#E8DFCC" }
    ],
    tallas: ["Única"],
    medidas: "Contorno 54 a 58 cm",
    destacado: true,
    novedad: false,
    paleta: ["#C07A56", "#7B4C36"]
  },
  {
    id: "p-008",
    slug: "gorro-roca",
    nombre: "Gorro Roca",
    categoria: "gorros",
    precio: 129000,
    stock: 7,
    descripcion:
      "Gorro de alpaca con textura de rombos y copa alta. Un punto sobrio que funciona de día y de noche.",
    historia:
      "El motivo de rombos se toma de los ruanas de la región. Se teje con agujas de doble punta y se cierra en la copa con una espiral.",
    materiales: ["100% alpaca", "Motivo de rombos", "Cierre en espiral"],
    cuidados: [
      "Lavar a mano sin frotar",
      "No usar suavizante",
      "Airear después de cada uso"
    ],
    colores: [
      { nombre: "Gris", hex: "#8E8C86" },
      { nombre: "Negro", hex: "#222222" },
      { nombre: "Arena", hex: "#D9C8AE" }
    ],
    tallas: ["Única"],
    medidas: "Contorno 52 a 56 cm",
    destacado: false,
    novedad: false,
    paleta: ["#9B9993", "#55534F"]
  },
  {
    id: "p-009",
    slug: "gorro-nieve",
    nombre: "Gorro Nieve",
    categoria: "gorros",
    precio: 109000,
    stock: 3,
    descripcion:
      "Gorro suave de lana con puño corto y copa redonda. Perfecto para primeras capas de invierno.",
    historia:
      "Se teje con una lana local de grosor medio que gana suavidad con el uso. El color se logra con tintes naturales de cochinilla y añil.",
    materiales: ["100% lana de oveja", "Tintes naturales", "Puño elástico"],
    cuidados: [
      "Lavar a mano en agua fría",
      "Secar a la sombra",
      "Evitar el roce con superficies ásperas"
    ],
    colores: [
      { nombre: "Hueso", hex: "#EFE7D8" },
      { nombre: "Rosa palo", hex: "#C99A93" },
      { nombre: "Azul", hex: "#5C7183" }
    ],
    tallas: ["Única"],
    medidas: "Contorno 50 a 54 cm",
    destacado: false,
    novedad: true,
    paleta: ["#D8C9BE", "#9E7A78"]
  },
  {
    id: "p-010",
    slug: "pantuflas-hogar",
    nombre: "Pantuflas Hogar",
    categoria: "pantuflas",
    precio: 149000,
    stock: 8,
    descripcion:
      "Pantuflas de lana fieltrada con suela antideslizante. Abrigo inmediato para las mañanas en casa.",
    historia:
      "El fieltro se hace a mano con agua y jabón, sin costuras visibles. La suela se cose con hilo encerado para mayor duración.",
    materiales: ["Lana fieltrada", "Suela de suela natural", "Forro de algodón"],
    cuidados: [
      "Limpiar con paño húmedo",
      "No sumergir en agua",
      "Secar al aire lejos de fuentes de calor"
    ],
    colores: [
      { nombre: "Arena", hex: "#D9C8AE" },
      { nombre: "Gris", hex: "#8E8C86" },
      { nombre: "Terracota", hex: "#B5643F" }
    ],
    tallas: ["35-36", "37-38", "39-40", "41-42"],
    medidas: "Taller regular, horma ancha",
    destacado: true,
    novedad: false,
    paleta: ["#CDB99C", "#8D7660"]
  },
  {
    id: "p-011",
    slug: "pantuflas-refugio",
    nombre: "Pantuflas Refugio",
    categoria: "pantuflas",
    precio: 159000,
    stock: 5,
    descripcion:
      "Pantuflas cerradas de alpaca con cuello acolchado. Cálidas sin sudar, pensadas para todo el día.",
    historia:
      "La planta se rellena con lana virgen para amortiguar el paso. El cuello se teje aparte y se une a mano con punto invisible.",
    materiales: ["Alpaca", "Relleno de lana virgen", "Base de microfibra"],
    cuidados: [
      "Lavar a mano muy suave",
      "Secar en plano rellenando con papel",
      "No lavar en máquina"
    ],
    colores: [
      { nombre: "Crema", hex: "#E8DFCC" },
      { nombre: "Café", hex: "#6B4B37" }
    ],
    tallas: ["35-36", "37-38", "39-40"],
    medidas: "Taller regular",
    destacado: false,
    novedad: true,
    paleta: ["#D9CBB7", "#8A6A52"]
  },
  {
    id: "p-012",
    slug: "pantuflas-brasa",
    nombre: "Pantuflas Brasa",
    categoria: "pantuflas",
    precio: 139000,
    stock: 2,
    descripcion:
      "Pantuflas abiertas de lana con borde trenzado. Ligeras, cálidas y fáciles de poner.",
    historia:
      "El borde trenzado se hace con tres hebras de la misma lana y se fija a mano. Es una de las piezas que más rápido se agota.",
    materiales: ["100% lana de oveja", "Borde trenzado", "Suela flexible"],
    cuidados: [
      "Lavar a mano en agua fría",
      "Secar en plano",
      "Cepillar la lana en seco para revitalizarla"
    ],
    colores: [
      { nombre: "Terracota", hex: "#B5643F" },
      { nombre: "Mostaza", hex: "#B98B3E" }
    ],
    tallas: ["35-36", "37-38", "39-40"],
    medidas: "Taller regular",
    destacado: false,
    novedad: false,
    paleta: ["#C87D58", "#9E6038"]
  },
  {
    id: "p-013",
    slug: "adorno-estrella",
    nombre: "Adorno Estrella",
    categoria: "adornos",
    precio: 69000,
    stock: 15,
    descripcion:
      "Estrella de fieltro con puntada visible y cinta de algodón. Un detalle cálido para el árbol o la pared.",
    historia:
      "Cada estrella se corta y cose en el taller de Nóvita. Las puntadas se hacen a mano con hilo de algodón encerado.",
    materiales: ["Fieltro de lana", "Hilo de algodón encerado", "Cinta de algodón"],
    cuidados: [
      "Limpiar con cepillo suave",
      "No lavar",
      "Guardar en lugar seco"
    ],
    colores: [
      { nombre: "Rojo", hex: "#A64638" },
      { nombre: "Crema", hex: "#E8DFCC" },
      { nombre: "Oliva", hex: "#4E5B43" }
    ],
    tallas: ["Única"],
    medidas: "12 cm de punta a punta",
    destacado: true,
    novedad: false,
    paleta: ["#B65B45", "#7D3A2E"]
  },
  {
    id: "p-014",
    slug: "adorno-pino",
    nombre: "Adorno Pino",
    categoria: "adornos",
    precio: 79000,
    stock: 11,
    descripcion:
      "Pino de lana tejida con base firme y colgante de madera. Se ve bien solo o en grupo.",
    historia:
      "Se teje en espiral desde la punta hacia la base, sin costuras. La base se refuerza con un disco de madera liviana.",
    materiales: ["Lana de oveja", "Base de madera", "Colgante de yute"],
    cuidados: [
      "Limpiar en seco",
      "Evitar la humedad",
      "No colgar cerca de fuentes de calor"
    ],
    colores: [
      { nombre: "Oliva", hex: "#4E5B43" },
      { nombre: "Hueso", hex: "#EFE7D8" }
    ],
    tallas: ["Única"],
    medidas: "18 cm de alto",
    destacado: false,
    novedad: false,
    paleta: ["#5D6749", "#3F4A37"]
  },
  {
    id: "p-015",
    slug: "adorno-copo",
    nombre: "Adorno Copo",
    categoria: "adornos",
    precio: 59000,
    stock: 0,
    descripcion:
      "Copo de lana cardada con centro bordado. Liviano, texturado y hecho para durar temporada tras temporada.",
    historia:
      "La lana se carda a mano hasta formar una nube compacta. El borde se borda con hilo de algodón para que mantenga la forma.",
    materiales: ["Lana cardada", "Bordado de algodón", "Cordón de algodón"],
    cuidados: [
      "Sacudir suavemente",
      "No mojar",
      "Guardar en caja rígida"
    ],
    colores: [
      { nombre: "Hueso", hex: "#EFE7D8" },
      { nombre: "Celeste", hex: "#A9BEC7" }
    ],
    tallas: ["Única"],
    medidas: "10 cm de diámetro",
    destacado: false,
    novedad: false,
    paleta: ["#E3DCD0", "#B9C4C6"]
  }
];

export const productosDestacados = productos.filter((producto) => producto.destacado);

export function buscarProducto(slug: string): Producto | undefined {
  return productos.find((producto) => producto.slug === slug);
}

export function productosPorCategoria(categoria: Categoria): Producto[] {
  return productos.filter((producto) => producto.categoria === categoria);
}

export function esCategoria(valor: string): valor is Categoria {
  return (CATEGORIAS as readonly string[]).includes(valor);
}
