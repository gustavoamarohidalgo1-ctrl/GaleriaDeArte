import { Painting } from "./types";

export interface Artist {
  name: string;
  bio: string;
  specialty: string;
  gradient: string;
}

export const artists: Artist[] = [
  {
    name: "Mar\u00eda Elena",
    bio: "Paisajista de renombre, sus obras capturan la belleza natural de M\u00e9xico con colores vibrantes y composiciones armoniosas. Con m\u00e1s de 15 a\u00f1os de experiencia, cada pieza transporta al espectador a paisajes de ensue\u00f1o.",
    specialty: "Paisajes",
    gradient: "linear-gradient(135deg, #f97316, #eab308)",
  },
  {
    name: "Carlos Ram\u00edrez",
    bio: "Artista vers\u00e1til que fusiona lo cl\u00e1sico con lo contempor\u00e1neo. Sus obras de naturaleza y abstracto son reconocidas por su profundidad emocional y uso magistral de la luz.",
    specialty: "Abstracto / Naturaleza",
    gradient: "linear-gradient(135deg, #7c3aed, #2563eb)",
  },
  {
    name: "Ana Sof\u00eda",
    bio: "Especialista en acuarela y t\u00e9cnicas mixtas, Ana Sof\u00eda crea obras delicadas y emotivas. Sus flores y retratos tienen una cualidad et\u00e1rea que cautiva a quien los contempla.",
    specialty: "Naturaleza / Retratos",
    gradient: "linear-gradient(135deg, #ec4899, #a855f7)",
  },
  {
    name: "Roberto D\u00edaz",
    bio: "Captura la esencia de lo urbano y lo rural con igual maestr\u00eda. Sus pinturas de ciudad y paisaje reflejan la dualidad del M\u00e9xico moderno con un estilo propio e inconfundible.",
    specialty: "Urbano / Paisajes",
    gradient: "linear-gradient(135deg, #1e1b4b, #0ea5e9)",
  },
  {
    name: "Laura Mart\u00ednez",
    bio: "Vanguardista y audaz, Laura explora los l\u00edmites de la abstracci\u00f3n geom\u00e9trica. Sus obras desaf\u00edan la percepci\u00f3n y provocan un di\u00e1logo visual \u00fanico.",
    specialty: "Abstracto",
    gradient: "linear-gradient(135deg, #059669, #eab308)",
  },
];

export const paintings: Painting[] = [
  {
    id: "atardecer-dorado",
    title: "Atardecer Dorado",
    artist: "Mar\u00eda Elena",
    price: 383,
    originalPrice: 450,
    description:
      "Un vibrante paisaje de atardecer con tonos dorados y naranjas que capturan la calidez de un final de d\u00eda perfecto. Los reflejos sobre el agua crean una atm\u00f3sfera de paz y serenidad.",
    dimensions: "60 x 80 cm",
    medium: "\u00d3leo sobre lienzo",
    year: 2024,
    category: "Paisajes",
    gradient: "linear-gradient(135deg, #f97316, #eab308, #dc2626)",
    featured: true,
    colors: ["#f97316", "#eab308", "#dc2626", "#7c2d12", "#fef3c7"],
    priceHistory: [
      { date: "Ene 2026", price: 450 },
      { date: "Feb 2026", price: 420 },
      { date: "Mar 2026", price: 400 },
      { date: "Abr 2026", price: 390 },
      { date: "May 2026", price: 383 },
      { date: "Jun 2026", price: 383 },
    ],
    reviews: [
      { name: "María G.", rating: 5, date: "2026-04-10", text: "Increíble calidad. La pintura superó mis expectativas." },
      { name: "Carlos R.", rating: 5, date: "2026-03-22", text: "Obra maestra. Los colores son espectaculares." },
    ],
  },
  {
    id: "retrato-sol",
    title: "Retrato del Sol",
    artist: "Carlos Ram\u00edrez",
    price: 680,
    description:
      "Una reinterpretaci\u00f3n moderna del sol como figura central, con texturas gruesas y colores vibrantes que dan vida a esta pieza \u00fanica llena de energ\u00eda y movimiento.",
    dimensions: "50 x 70 cm",
    medium: "Acr\u00edlico sobre lienzo",
    year: 2023,
    category: "Abstracto",
    gradient: "linear-gradient(135deg, #f59e0b, #ef4444, #a855f7)",
    featured: true,
    colors: ["#f59e0b", "#ef4444", "#a855f7", "#fbbf24", "#7c3aed"],
    priceHistory: [
      { date: "Ene 2026", price: 680 },
      { date: "Feb 2026", price: 680 },
      { date: "Mar 2026", price: 650 },
      { date: "Abr 2026", price: 680 },
      { date: "May 2026", price: 680 },
      { date: "Jun 2026", price: 680 },
    ],
    reviews: [
      { name: "Ana L.", rating: 5, date: "2026-05-01", text: "La energía de esta pieza es impresionante. Muy recomendable." },
      { name: "Pedro M.", rating: 4, date: "2026-04-15", text: "Excelente calidad. El marco viene muy bien." },
    ],
  },
  {
    id: "flores-silvestres",
    title: "Flores Silvestres",
    artist: "Ana Sof\u00eda",
    price: 320,
    description:
      "Un delicado arreglo de flores silvestres pintado con suaves pinceladas que transmiten la fragancia y belleza de la naturaleza en su estado m\u00e1s puro.",
    dimensions: "40 x 50 cm",
    medium: "Acuarela sobre papel",
    year: 2024,
    category: "Naturaleza",
    gradient: "linear-gradient(135deg, #ec4899, #f472b6, #a855f7, #60a5fa)",
    featured: false,
    colors: ["#ec4899", "#f472b6", "#a855f7", "#60a5fa", "#fdf2f8"],
    priceHistory: [
      { date: "Ene 2026", price: 350 },
      { date: "Feb 2026", price: 340 },
      { date: "Mar 2026", price: 330 },
      { date: "Abr 2026", price: 320 },
      { date: "May 2026", price: 320 },
      { date: "Jun 2026", price: 320 },
    ],
    reviews: [
      { name: "Laura S.", rating: 5, date: "2026-03-10", text: "Hermosa acuarela. Los colores son delicados y perfectos." },
    ],
  },
  {
    id: "ciudad-nocturna",
    title: "Ciudad Nocturna",
    artist: "Roberto D\u00edaz",
    price: 890,
    description:
      "La ciudad cobra vida de noche con luces de ne\u00f3n y sombras misteriosas. Esta obra captura la energ\u00eda urbana con un estilo contempor\u00e1neo y din\u00e1mico.",
    dimensions: "80 x 100 cm",
    medium: "\u00d3leo sobre lienzo",
    year: 2023,
    category: "Urbano",
    gradient: "linear-gradient(135deg, #1e1b4b, #312e81, #0ea5e9, #06b6d4)",
    featured: true,
    colors: ["#1e1b4b", "#312e81", "#0ea5e9", "#06b6d4", "#e0f2fe"],
    priceHistory: [
      { date: "Ene 2026", price: 890 },
      { date: "Feb 2026", price: 890 },
      { date: "Mar 2026", price: 870 },
      { date: "Abr 2026", price: 890 },
      { date: "May 2026", price: 890 },
      { date: "Jun 2026", price: 890 },
    ],
    reviews: [
      { name: "Miguel A.", rating: 5, date: "2026-02-20", text: "Captura perfectamente la energía nocturna de la ciudad." },
      { name: "Sofía R.", rating: 5, date: "2026-01-15", text: "Obra impresionante. El detalle de las luces es increíble." },
    ],
  },
  {
    id: "mar-turquesa",
    title: "Mar Turquesa",
    artist: "Mar\u00eda Elena",
    price: 520,
    description:
      "Las aguas cristalinas de un caribe invisible, con tonos de turquesa y azul que te transportan a un lugar de ensue\u00f1o y tranquilidad infinita.",
    dimensions: "70 x 90 cm",
    medium: "\u00d3leo sobre lienzo",
    year: 2024,
    category: "Paisajes",
    gradient: "linear-gradient(135deg, #0891b2, #06b6d4, #22d3ee, #67e8f9)",
    featured: false,
    colors: ["#0891b2", "#06b6d4", "#22d3ee", "#67e8f9", "#ecfeff"],
    priceHistory: [
      { date: "Ene 2026", price: 550 },
      { date: "Feb 2026", price: 540 },
      { date: "Mar 2026", price: 530 },
      { date: "Abr 2026", price: 520 },
      { date: "May 2026", price: 520 },
      { date: "Jun 2026", price: 520 },
    ],
    reviews: [
      { name: "Elena V.", rating: 4, date: "2026-04-05", text: "Los tonos azules son preciosos. Transporta a un lugar tropical." },
    ],
  },
  {
    id: "geometria-moderna",
    title: "Geometr\u00eda Moderna",
    artist: "Laura Mart\u00ednez",
    price: 750,
    description:
      "Formas geom\u00e9tricas en colores bold que juegan con la percepci\u00f3n del espacio. Una obra que desaf\u00eda la convencionalidad y abraza lo vanguardista.",
    dimensions: "60 x 60 cm",
    medium: "Acr\u00edlico sobre lienzo",
    year: 2024,
    category: "Abstracto",
    gradient: "linear-gradient(135deg, #7c3aed, #2563eb, #059669, #eab308)",
    featured: true,
    colors: ["#7c3aed", "#2563eb", "#059669", "#eab308", "#f5f3ff"],
    priceHistory: [
      { date: "Ene 2026", price: 800 },
      { date: "Feb 2026", price: 780 },
      { date: "Mar 2026", price: 760 },
      { date: "Abr 2026", price: 750 },
      { date: "May 2026", price: 750 },
      { date: "Jun 2026", price: 750 },
    ],
    reviews: [
      { name: "Roberto K.", rating: 5, date: "2026-05-10", text: "Arte vanguardista. Cada vez que la miro descubro algo nuevo." },
      { name: "Carmen P.", rating: 5, date: "2026-04-22", text: "Perfecta para mi sala. Colores vibrantes y diseño único." },
    ],
  },
  {
    id: "bosque-encantado",
    title: "Bosque Encantado",
    artist: "Carlos Ram\u00edrez",
    price: 610,
    description:
      "Un bosque misterioso ba\u00f1ado por rayos de luz que se filtran entre los \u00e1rboles, creando un ambiente m\u00e1gico y lleno de misterio.",
    dimensions: "65 x 85 cm",
    medium: "\u00d3leo sobre lienzo",
    year: 2023,
    category: "Naturaleza",
    gradient: "linear-gradient(135deg, #166534, #15803d, #22c55e, #86efac)",
    featured: false,
    colors: ["#166534", "#15803d", "#22c55e", "#86efac", "#f0fdf4"],
    priceHistory: [
      { date: "Ene 2026", price: 650 },
      { date: "Feb 2026", price: 640 },
      { date: "Mar 2026", price: 620 },
      { date: "Abr 2026", price: 610 },
      { date: "May 2026", price: 610 },
      { date: "Jun 2026", price: 610 },
    ],
    reviews: [
      { name: "Fernando T.", rating: 5, date: "2026-03-18", text: "Compré esta pintura para mi oficina y todos preguntan por ella." },
    ],
  },
  {
    id: "expresion-humana",
    title: "Expresi\u00f3n Humana",
    artist: "Ana Sof\u00eda",
    price: 980,
    inStock: false,
    description:
      "Un retrato abstracto que captura la complejidad de las emociones humanas a trav\u00e9s de colores intensos y formas fluidas.",
    dimensions: "50 x 70 cm",
    medium: "Mixta sobre lienzo",
    year: 2024,
    category: "Retratos",
    gradient: "linear-gradient(135deg, #be123c, #e11d48, #f43f5e, #fb7185)",
    featured: true,
    colors: ["#be123c", "#e11d48", "#f43f5e", "#fb7185", "#fff1f2"],
    priceHistory: [
      { date: "Ene 2026", price: 980 },
      { date: "Feb 2026", price: 980 },
      { date: "Mar 2026", price: 980 },
      { date: "Abr 2026", price: 980 },
      { date: "May 2026", price: 980 },
      { date: "Jun 2026", price: 980 },
    ],
    reviews: [
      { name: "Gabriela M.", rating: 5, date: "2026-05-20", text: "Emocional y profunda. Esta obra habla al alma." },
      { name: "José L.", rating: 4, date: "2026-04-30", text: "Excelente técnica. Los colores fluyen de manera armoniosa." },
    ],
  },
  {
    id: "amanecer-rural",
    title: "Amanecer Rural",
    artist: "Roberto D\u00edaz",
    price: 366,
    originalPrice: 430,
    description:
      "El campo al despertar, con bruma matutina y colores suaves que invitan a respirar el aire fresco del campo.",
    dimensions: "55 x 75 cm",
    medium: "Acr\u00edlico sobre lienzo",
    year: 2024,
    category: "Paisajes",
    gradient: "linear-gradient(135deg, #fde68a, #fbbf24, #a3e635, #86efac)",
    featured: false,
    colors: ["#fde68a", "#fbbf24", "#a3e635", "#86efac", "#fefce8"],
    priceHistory: [
      { date: "Ene 2026", price: 430 },
      { date: "Feb 2026", price: 410 },
      { date: "Mar 2026", price: 390 },
      { date: "Abr 2026", price: 380 },
      { date: "May 2026", price: 366 },
      { date: "Jun 2026", price: 366 },
    ],
    reviews: [
      { name: "Patricia G.", rating: 5, date: "2026-03-25", text: "Los colores suaves son perfectos. Ideal para un dormitorio." },
    ],
  },
];

export const categories = [
  "Todos",
  "Paisajes",
  "Abstracto",
  "Naturaleza",
  "Urbano",
  "Retratos",
];

export const testimonials = [
  {
    name: "M\u00f3nica Hern\u00e1ndez",
    text: "La pintura super\u00f3 mis expectativas. Los colores son vibrantes y el acabado es impecable. Ya hice mi segundo pedido.",
    rating: 5,
  },
  {
    name: "Fernando Torres",
    text: "Compr\u00e9 el Bosque Encantado para mi oficina y todos mis clientes preguntan por ella. Una obra impresionante.",
    rating: 5,
  },
  {
    name: "Laura S\u00e1nchez",
    text: "El servicio fue excelente. La pintura lleg\u00f3 perfectamente empacada y en tiempo r\u00e9cord. Muy profesionales.",
    rating: 5,
  },
];
