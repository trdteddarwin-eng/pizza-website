export const BRAND = {
  name: "Viva la Pizza",
  tagline: "La mejor pizza artesanal de Panam\u00e1",
  since: 2019,
  phone: "+507 6475-3344",
  whatsapp: "https://wa.me/50764753344",
  email: "info@vivalapizza.net",
  instagram: "https://instagram.com/vivalapizzapanama",
  facebook: "https://facebook.com/vivalapizzapanama",
  website: "https://vivalapizza.net",

  colors: {
    cream: "#F5F0E8",
    olive: "#2D3319",
    red: "#D94F3B",
    gold: "#C8A951",
    darkOlive: "#1A1F0E",
  },

  copy: {
    heroHeadline: "VIVA LA PIZZA",
    heroSub: "Pizza artesanal horneada con pasi\u00f3n desde 2019. Ingredientes frescos, masa hecha a mano, sabor inolvidable.",
    heroCta1: "Pedir Ahora",
    heroCta2: "Ver Men\u00fa",
    ticker: ["MASA FRESCA TODOS LOS DÍAS", "HORNO ARTESANAL", "INGREDIENTES PREMIUM", "SABOR QUE ENAMORA", "LA FAVORITA DE PANAMÁ", "PEDIDOS EN MINUTOS"],
    about: {
      title: "Nuestra Historia",
      body: "Desde 2019, Viva la Pizza ha tra\u00eddo la aut\u00e9ntica pizza artesanal a Panam\u00e1. Nuestra masa es hecha a mano todos los d\u00edas, utilizando ingredientes frescos y de la m\u00e1s alta calidad. Cada pizza es horneada a la perfecci\u00f3n en nuestros hornos tradicionales, creando una experiencia culinaria \u00fanica que ha conquistado a miles de paname\u00f1os.",
      mission: "Nuestra misi\u00f3n es ofrecer la mejor pizza artesanal de Panam\u00e1, usando ingredientes frescos y t\u00e9cnicas tradicionales, en un ambiente c\u00e1lido y acogedor.",
    },
    pizzaClub: {
      title: "The Pizza Club",
      subtitle: "\u00danete a nuestro programa de lealtad",
      benefits: [
        "Acumula puntos con cada compra",
        "Pizza gratis en tu cumplea\u00f1os",
        "Ofertas exclusivas solo para miembros",
        "Acceso anticipado a nuevos sabores",
      ],
      cta: "\u00danete al Club",
    },
  },

  locations: [
    {
      name: "San Francisco",
      address: "Calle 71 San Francisco, Ciudad de Panam\u00e1",
      phone: "+507 6475-3344",
      hours: "Lun-Dom: 11:00 AM - 10:00 PM",
      rating: 4.9,
      reviews: 520,
      mapUrl: "https://maps.google.com/?q=Viva+la+Pizza+San+Francisco+Panama",
    },
    {
      name: "Condado del Rey",
      address: "Condado del Rey, Ciudad de Panam\u00e1",
      phone: "+507 6475-3344",
      hours: "Lun-Dom: 11:00 AM - 10:00 PM",
      rating: 4.8,
      reviews: 480,
      mapUrl: "https://maps.google.com/?q=Viva+la+Pizza+Condado+del+Rey+Panama",
    },
    {
      name: "Clayton",
      address: "Clayton, Ciudad de Panam\u00e1",
      phone: "+507 6475-3344",
      hours: "Lun-Dom: 11:00 AM - 10:00 PM",
      rating: 4.9,
      reviews: 450,
      mapUrl: "https://maps.google.com/?q=Viva+la+Pizza+Clayton+Panama",
    },
    {
      name: "V\u00eda Argentina",
      address: "V\u00eda Argentina, Ciudad de Panam\u00e1",
      phone: "+507 6475-3344",
      hours: "Lun-Dom: 11:00 AM - 10:00 PM",
      rating: 4.8,
      reviews: 380,
      mapUrl: "https://maps.google.com/?q=Viva+la+Pizza+Via+Argentina+Panama",
    },
  ],

  menu: {
    categories: [
      {
        name: "Pizzas Cl\u00e1sicas",
        items: [
          { name: "Margherita", description: "Salsa de tomate San Marzano, mozzarella fresca, albahaca", prices: { personal: 6.95, mediana: 11.95, familiar: 16.95 } },
          { name: "Pepperoni", description: "Salsa de tomate, mozzarella, pepperoni artesanal", prices: { personal: 7.95, mediana: 12.95, familiar: 17.95 } },
          { name: "Hawaiana", description: "Salsa de tomate, mozzarella, jam\u00f3n, pi\u00f1a fresca", prices: { personal: 7.95, mediana: 12.95, familiar: 17.95 } },
          { name: "Cuatro Quesos", description: "Mozzarella, gorgonzola, parmesano, provolone", prices: { personal: 8.95, mediana: 13.95, familiar: 18.95 } },
        ],
      },
      {
        name: "Pizzas Premium",
        items: [
          { name: "Trufa Negra", description: "Crema de trufa, mozzarella, hongos portobello, r\u00facola", prices: { personal: 10.95, mediana: 16.95, familiar: 22.95 } },
          { name: "Prosciutto", description: "Salsa de tomate, mozzarella, prosciutto di Parma, r\u00facola, parmesano", prices: { personal: 10.95, mediana: 16.95, familiar: 22.95 } },
          { name: "BBQ Chicken", description: "Salsa BBQ, mozzarella, pollo a la parrilla, cebolla morada", prices: { personal: 9.95, mediana: 15.95, familiar: 21.95 } },
          { name: "Vegetariana", description: "Salsa de tomate, mozzarella, pimientos, champi\u00f1ones, aceitunas, cebolla", prices: { personal: 8.95, mediana: 14.95, familiar: 20.95 } },
        ],
      },
      {
        name: "Entradas",
        items: [
          { name: "Palitos de Ajo", description: "Pan artesanal con mantequilla de ajo y parmesano", prices: { \u00fanico: 5.95 } },
          { name: "Alitas BBQ", description: "Alitas de pollo ba\u00f1adas en salsa BBQ ahumada", prices: { \u00fanico: 8.95 } },
          { name: "Ensalada C\u00e9sar", description: "Lechuga romana, croutones, parmesano, aderezo C\u00e9sar", prices: { \u00fanico: 7.95 } },
          { name: "Bruschetta", description: "Pan tostado con tomate fresco, albahaca y aceite de oliva", prices: { \u00fanico: 6.95 } },
        ],
      },
      {
        name: "Bebidas",
        items: [
          { name: "Limonada Natural", description: "Limonada reci\u00e9n exprimida con hierbabuena", prices: { \u00fanico: 3.50 } },
          { name: "Cerveza Artesanal", description: "Selecci\u00f3n de cervezas locales e importadas", prices: { \u00fanico: 4.50 } },
          { name: "Vino de la Casa", description: "Copa de vino tinto o blanco seleccionado", prices: { \u00fanico: 5.95 } },
          { name: "Refrescos", description: "Coca-Cola, Sprite, Fanta", prices: { \u00fanico: 2.50 } },
        ],
      },
    ],
  },
} as const;

export type Location = (typeof BRAND.locations)[number];
export type MenuCategory = (typeof BRAND.menu.categories)[number];
export type MenuItem = MenuCategory["items"][number];
