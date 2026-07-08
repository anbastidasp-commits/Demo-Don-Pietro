/* ------------------------------------------------------------------ */
/*  Don Pietro Pizzería — contenido centralizado                       */
/*  Estructura inspirada en la plantilla "Pizzaro"; textos en español  */
/*  adaptados a la pizzería real (Huancayo, Perú).                     */
/*  Edita aquí textos, precios e imágenes. // TODO = placeholder real. */
/* ------------------------------------------------------------------ */

export const site = {
  name: "Don Pietro",
  fullName: "Don Pietro Pizzería",
  tagline: "Auténtica masa artesanal",
  city: "Huancayo, Perú",
  welcome: "Bienvenidos a casa",
};

export const contact = {
  phoneLabel: "064 - 597112",
  phoneTel: "tel:+5164597112",
  email: "donpietro_pizzeria@hotmail.com",
  address: "Mcal. Gamarra 195, Urb. La Florida, El Tambo, Huancayo",
  // TODO reemplazar: WhatsApp real (celular con código país)
  whatsapp: "51999999999",
  whatsappMsg: "¡Hola Don Pietro! Quisiera hacer un pedido 🍕",
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=Don+Pietro+Pizzeria+El+Tambo+Huancayo",
};

export function whatsappUrl(message = contact.whatsappMsg) {
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const socials = [
  { label: "Facebook", short: "Fb", href: "https://www.facebook.com/" },
  {
    label: "Instagram",
    short: "Ig",
    href: "https://www.instagram.com/donpietro.pizzeria",
  },
  {
    label: "TikTok",
    short: "Tt",
    href: "https://www.tiktok.com/@donpietro_pizzeria",
  },
  { label: "TripAdvisor", short: "Ta", href: "https://www.tripadvisor.com/" },
];

export const nav = [
  { label: "Inicio", href: "#inicio" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Menú", href: "#menu" },
  { label: "Blog", href: "#blog" },
  { label: "Contacto", href: "#contacto" },
];

/* ---------------------------- 2 · HERO ---------------------------- */
export const hero = {
  eyebrow: "Pizzería artesanal · Huancayo",
  // Texto gigante del marquee (se repite y desplaza en bucle infinito, estilo "REAL FLAME")
  marquee: ["Masa artesanal", "Al horno", "Hecho en casa"],
  title: "Auténtica masa artesanal horneada en Huancayo",
  intro:
    "Horneada con cuidado y servida con una sonrisa. Insumos de alta calidad y la receta de siempre, como en casa.",
  ctaPrimary: "Explorar menú",
  ctaSecondary: "Pedir ahora",
  centerpiece: "images/signature-margherita.jpg",
  // Imagen de ambiente del hero (fade 60% -> 30% en 5s al cargar)
  image: "images/hero-2.jpg",
};

/* ------------------------ 3 · LO MÁS PEDIDO ----------------------- */
export type BestPizzaItem = {
  name: string;
  desc: string;
  price: string;
  image: string;
};

export const bestPizza = {
  eyebrow: "Lo más pedido",
  title: "Las pizzas que más nos piden",
  items: [
    {
      name: "Don Pietro",
      desc: "Salsa andina, chicharrón de prensa, alcachofa, champignon, aceituna y pimiento.",
      price: "S/ 58",
      image: "images/signature-pepperoni.jpg",
    },
    {
      name: "Frankfurt",
      desc: "Jamón, salame, chorizo, cabanossi, tocino, champignon, pimiento y cebolla.",
      price: "S/ 65",
      image: "images/menu-pizzas.jpg",
    },
    {
      name: "Carnívora",
      desc: "Carne de res, champignon, aceituna y pimiento sobre masa artesanal.",
      price: "S/ 60",
      image: "images/hero-3.jpg",
    },
    {
      name: "4 Estaciones",
      desc: "Chicharrón de prensa, alcachofa, aceituna y champignon.",
      price: "S/ 58",
      image: "images/signature-cuatroquesos.jpg",
    },
    {
      name: "Margarita",
      desc: "Tomate y albahaca crocante: la vegetariana clásica de la casa.",
      price: "S/ 40",
      image: "images/signature-margherita.jpg",
    },
  ] as BestPizzaItem[],
};

/* --------------------- 4 · DETRÁS DE CADA REBANADA --------------- */
export type Stat = {
  value: number;
  suffix?: string;
  decimals?: number;
  label: string;
};

export const behindSlice = {
  eyebrow: "Detrás de cada rebanada",
  title: "Servimos momentos deliciosos en cada porción",
  body: "Más que un negocio, nos comportamos como familia. Lo bueno, bien hecho, desde hace más de una década.",
  image: "images/about-1.jpg",
  imageSecondary: "images/about-2.jpg",
  // TODO reemplazar: cifras reales
  stats: [
    { value: 30000, suffix: "+", label: "Pizzas horneadas" },
    { value: 12000, suffix: "+", label: "Clientes felices" },
    { value: 12, suffix: "+", label: "Años de tradición" },
    { value: 4.8, decimals: 1, suffix: "★", label: "Calificación promedio" },
  ] as Stat[],
};

/* ------------------------- 5 · INGREDIENTES ---------------------- */
export const ingredients = {
  eyebrow: "Ingredientes",
  title: "Frescura en cada capa",
  images: ["images/gallery-1.jpg", "images/gallery-2.jpg", "images/gallery-3.jpg"],
};

/* ---------------------- 6 · RECIÉN AGREGADO ---------------------- */
export type FeaturedItem = {
  name: string;
  desc: string;
  price: string;
  image: string;
};

export const featured = {
  eyebrow: "Recién agregado",
  title: "Descubre nuestras nuevas pizzas",
  items: [
    {
      name: "Diavola",
      desc: "Salame, cabanossi y ají chuncho para los que aman el picante.",
      price: "S/ 60",
      image: "images/signature-pepperoni.jpg",
    },
    {
      name: "Parrillera",
      desc: "Pollo, tocino, chorizo y aliño chimichurri de la casa.",
      price: "S/ 60",
      image: "images/hero-1.jpg",
    },
    {
      name: "Lasaña Bolognesa",
      desc: "Generosas capas de salsa de carne intercalada con pasta artesanal.",
      price: "S/ 37",
      image: "images/signature-lasagna.jpg",
    },
    {
      name: "Pizza Tropical",
      desc: "Plátano, piña y un embutido a elección: dulce y salada a la vez.",
      price: "S/ 58",
      image: "images/menu-otros.jpg",
    },
  ] as FeaturedItem[],
};

/* --------------------- 7 · EXPLORA LA CARTA ---------------------- */
export type MenuCategory = { id: string; label: string };
export type MenuItem = {
  name: string;
  desc?: string;
  price: string;
  category: string;
  /** Solo pizzas (saladas/veggie/dulces) llevan imagen representativa. */
  image?: string;
};

export const menu = {
  eyebrow: "Explora la carta",
  title: "Nuestra carta completa",
  categories: [
    { id: "todas", label: "Todas" },
    { id: "saladas", label: "Pizzas saladas" },
    { id: "veggie", label: "Vegetarianas" },
    { id: "dulces", label: "Pizzas dulces" },
    { id: "lasagna", label: "Lasaña" },
    { id: "antipasto", label: "Antipasto" },
    { id: "pollo", label: "Pollo" },
    { id: "burgers", label: "Burgers" },
    { id: "bebidas", label: "Bebidas" },
  ] as MenuCategory[],
  items: [
    // Pizzas saladas
    { name: "Don Pietro", desc: "Salsa andina, chicharrón de prensa, alcachofa, champignon, aceituna y pimiento.", price: "S/ 58", category: "saladas", image: "images/signature-pepperoni.jpg" },
    { name: "Frankfurt", desc: "Jamón, salame, chorizo, cabanossi, tocino, champignon, pimiento y cebolla.", price: "S/ 65", category: "saladas", image: "images/hero-2.jpg" },
    { name: "Americana", desc: "Jamón.", price: "S/ 40", category: "saladas", image: "images/menu-pizzas.jpg" },
    { name: "Siciliana", desc: "Jamón y champignon.", price: "S/ 47", category: "saladas", image: "images/hero-3.jpg" },
    { name: "Romana", desc: "Jamón, champignon y aceituna.", price: "S/ 50", category: "saladas", image: "images/hero-4.jpg" },
    { name: "Dos Carnes", desc: "Jamón–tocino o chorizo–cabanossi.", price: "S/ 58", category: "saladas", image: "images/hero-5.jpg" },
    { name: "4 Estaciones", desc: "Chicharrón de prensa, alcachofa, aceituna y champignon.", price: "S/ 58", category: "saladas", image: "images/signature-cuatroquesos.jpg" },
    { name: "Parrillera", desc: "Pollo, tocino, chorizo y aliño chimichurri.", price: "S/ 60", category: "saladas", image: "images/hero-1.jpg" },
    { name: "Carnívora", desc: "Carne de res, champignon, aceituna y pimiento.", price: "S/ 60", category: "saladas", image: "images/signature-pepperoni.jpg" },
    { name: "Diavola", desc: "Salame, cabanossi y ají chuncho.", price: "S/ 60", category: "saladas", image: "images/hero-2.jpg" },
    { name: "Salame", price: "S/ 50", category: "saladas", image: "images/menu-pizzas.jpg" },
    { name: "Tocino", price: "S/ 55", category: "saladas", image: "images/hero-3.jpg" },
    { name: "Chorizo", price: "S/ 50", category: "saladas", image: "images/signature-pepperoni.jpg" },
    { name: "Cabanossi", price: "S/ 50", category: "saladas", image: "images/hero-4.jpg" },
    // Pizzas vegetarianas
    { name: "Margarita", desc: "Tomate y albahaca crocante.", price: "S/ 40", category: "veggie", image: "images/signature-margherita.jpg" },
    { name: "Genovesa", desc: "Aceituna y albahaca crocante.", price: "S/ 45", category: "veggie", image: "images/signature-margherita.jpg" },
    { name: "Diana", desc: "Champignon, aceituna y pimiento.", price: "S/ 47", category: "veggie", image: "images/signature-vegetariana.jpg" },
    { name: "Veggi", desc: "Tomate, champignon, aceituna y pimiento.", price: "S/ 50", category: "veggie", image: "images/signature-vegetariana.jpg" },
    // Pizzas dulces
    { name: "Lombarda", desc: "Pollo, tocino y piña.", price: "S/ 60", category: "dulces", image: "images/hero-1.jpg" },
    { name: "Tropical", desc: "Plátano, piña y un embutido a elección.", price: "S/ 58", category: "dulces", image: "images/menu-pizzas.jpg" },
    { name: "Hawaiana", desc: "Jamón y piña.", price: "S/ 48", category: "dulces", image: "images/hero-5.jpg" },
    // Lasaña
    { name: "Bolognesa", desc: "Generosas capas de salsa de carne intercalada con pasta artesanal.", price: "S/ 37", category: "lasagna" },
    { name: "Carbonara", desc: "Con salsa bechamel, jamón y gratinado con tocino. (Previa reserva)", price: "S/ 37", category: "lasagna" },
    { name: "Carciofi e Funghi", desc: "Con salsa bechamel, trozos de alcachofa y champiñones. (Previa reserva)", price: "S/ 40", category: "lasagna" },
    // Antipasto
    { name: "Pan al ajo", desc: "Tostadas con mantequilla de ajo.", price: "S/ 10", category: "antipasto" },
    { name: "Pan al ajo especial", desc: "Con salsa pomodoro y queso mozzarella.", price: "S/ 15", category: "antipasto" },
    { name: "Champiñones a la vinagreta", desc: "Encurtido de champiñones servido sobre pan al ajo.", price: "S/ 18", category: "antipasto" },
    // Pollo — piernas deshuesadas
    { name: "Grigliato", desc: "Piernas de pollo deshuesadas, jugosas y cocidas al grill.", price: "S/ 35", category: "pollo" },
    { name: "Alla Pizzaiola", desc: "Pierna de pollo con salsa pomodoro y mozzarella.", price: "S/ 39", category: "pollo" },
    { name: "Al Aglio", desc: "Pierna de pollo con crema de ajo y chimichurri.", price: "S/ 37", category: "pollo" },
    // Burgers — con pan artesanal
    { name: "Clásica", desc: "Carne, queso cheddar, tomate y papas rústicas.", price: "S/ 20", category: "burgers" },
    { name: "Francesa", desc: "Doble carne, queso cheddar, champignon a la vinagreta, huevo, tomate y papas rústicas.", price: "S/ 30", category: "burgers" },
    { name: "Don Pietro", desc: "Carne en hierbas andinas, queso mozzarella, tomate y papas rústicas.", price: "S/ 20", category: "burgers" },
    { name: "Hawaiana", desc: "Carne, piña, queso mozzarella y papas rústicas.", price: "S/ 25", category: "burgers" },
    // Bebidas
    { name: "Chicha morada 1 L", price: "S/ 18", category: "bebidas" },
    { name: "Gaseosa 600 ml", price: "S/ 5", category: "bebidas" },
    { name: "Gaseosa 300 ml", price: "S/ 3", category: "bebidas" },
    { name: "Café chico", price: "S/ 6", category: "bebidas" },
    { name: "Café grande", price: "S/ 10", category: "bebidas" },
    { name: "Mate de coca", price: "S/ 8", category: "bebidas" },
    { name: "Infusión", price: "S/ 5", category: "bebidas" },
    { name: "Cerveza", price: "S/ 12", category: "bebidas" },
    { name: "Calentito de casa (pisco)", price: "S/ 15", category: "bebidas" },
    { name: "Calentito de casa (ron)", price: "S/ 17", category: "bebidas" },
    { name: "Vino Marqués de Riscal – Viña Collada", price: "S/ 85", category: "bebidas" },
    { name: "Vino Marqués de Riscal – Tempranillo", price: "S/ 110", category: "bebidas" },
  ] as MenuItem[],
};

/* ----------------------- 8 · NUESTRO MÉTODO ---------------------- */
export type ApproachStep = {
  num: string;
  title: string;
  desc: string;
  image: string;
};

export const approach = {
  eyebrow: "Nuestro método",
  title: "Comprometidos con la calidad en cada rebanada",
  steps: [
    {
      num: "01",
      title: "Ingredientes frescos",
      desc: "Seleccionamos insumos de alta calidad cada mañana: tomate, mozzarella fresca y albahaca de verdad.",
      image: "images/menu-entradas.jpg",
    },
    {
      num: "02",
      title: "Masa artesanal",
      desc: "Fermentación lenta de masa madre para una textura ligera, crujiente por fuera y aireada por dentro.",
      image: "images/about-2.jpg",
    },
    {
      num: "03",
      title: "Horneado perfecto",
      desc: "Horno bien caliente y el ojo del pizzaiolo para lograr ese punto dorado en cada pizza.",
      image: "images/menu-otros.jpg",
    },
  ] as ApproachStep[],
};

/* ------------------------- 9 · TESTIMONIOS ----------------------- */
export type Testimonial = {
  quote: string;
  name: string;
  city: string;
  initials: string;
};

export const testimonials = {
  eyebrow: "Reseñas",
  title: "Lo que dicen nuestros comensales",
  // TODO reemplazar: reseñas reales (Facebook / TripAdvisor)
  items: [
    {
      quote:
        "La mejor pizza de Huancayo, sin discusión. La masa es otro nivel y siempre te atienden con una sonrisa.",
      name: "María Fernanda",
      city: "El Tambo",
      initials: "MF",
    },
    {
      quote:
        "Pedimos delivery casi todos los viernes. Llega caliente, fresca y con ese sabor de siempre. Se siente como en familia.",
      name: "Carlos Quispe",
      city: "Huancayo",
      initials: "CQ",
    },
    {
      quote:
        "La lasagna es espectacular y el ambiente súper acogedor. Don Pietro es nuestro lugar favorito para celebrar.",
      name: "Lucía Ramos",
      city: "Chilca",
      initials: "LR",
    },
    {
      quote:
        "Pedí para el cumpleaños de mi hija y todos quedaron encantados. La atención siempre cálida y la pizza llegó calientita.",
      name: "José Antonio Ñahui",
      city: "Huancayo",
      initials: "JÑ",
    },
    {
      quote:
        "El horario nocturno me salva los antojos. Masa crocante, ingredientes frescos y delivery rapidísimo.",
      name: "Andrea Salazar",
      city: "El Tambo",
      initials: "AS",
    },
    {
      quote:
        "Probé la Cuatro Quesos y al día siguiente volví por otra. Se nota la calidad de los insumos.",
      name: "Diego Huamán",
      city: "Chilca",
      initials: "DH",
    },
    {
      quote:
        "Ambiente familiar y precios justos. Ya es nuestro lugar fijo para los viernes de pizza.",
      name: "Rosa Camargo",
      city: "Huancayo",
      initials: "RC",
    },
    {
      quote:
        "La masa artesanal hace toda la diferencia: ligera y con buen sabor, nada que ver con las cadenas.",
      name: "Miguel Ángel Bravo",
      city: "El Tambo",
      initials: "MB",
    },
  ] as Testimonial[],
};

/* ---------------------------- 10 · BLOG -------------------------- */
export type BlogPost = {
  category: string;
  date: string;
  title: string;
  image: string;
  href: string;
};

export const blog = {
  eyebrow: "Blog",
  title: "Ideas e historias alrededor del horno",
  posts: [
    {
      category: "Recetas",
      date: "24 may 2026",
      title: "El secreto de una masa madre perfecta",
      image: "images/gallery-4.jpg",
      href: "#", // TODO reemplazar con el enlace real
    },
    {
      category: "Cocina",
      date: "12 may 2026",
      title: "Por qué el horno cambia por completo el sabor",
      image: "images/gallery-5.jpg",
      href: "#",
    },
    {
      category: "Don Pietro",
      date: "2 may 2026",
      title: "De Huancayo con cariño: nuestra historia",
      image: "images/gallery-6.jpg",
      href: "#",
    },
  ] as BlogPost[],
};

/* ------------------------ 11 · CTA FINAL ------------------------- */
export const ctaFinal = {
  title: "Pide antes de que se agote",
  subtitle: "El horno está encendido. Tu pizza, a un mensaje de distancia.",
  ctaPrimary: "Explorar menú",
  ctaSecondary: "Pedir por WhatsApp",
  image: "images/gallery-4.jpg",
};

/* ----------------------- 12 · FOOTER / HORARIOS ------------------ */
// Horarios reales (carta Don Pietro): Lun–Sáb 5:30 a 10:00 p. m.
export const hours = [
  { day: "Lun – Sáb", time: "5:30 – 10:00 p. m." },
  { day: "Domingo", time: "Cerrado" },
];

export const footer = {
  mainPages: nav,
  legalPages: [
    { label: "Política de privacidad", href: "#" },
    { label: "Términos y condiciones", href: "#" },
  ],
  copyright: "Don Pietro Pizzería",
};
