// Full menu data — OCR'd from vivalapizza.net/menuqr/ (11 pages)
// Last updated: 2026-02-11

export interface MenuItemPrice {
  label: string;
  value: number;
}

export interface FullMenuItem {
  id: string;
  name: string;
  description: string;
  prices: MenuItemPrice[];
  image: string;
}

export interface FullMenuCategory {
  id: string;
  name: string;
  items: FullMenuItem[];
}

function slug(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const FULL_MENU: FullMenuCategory[] = [
  // ─── ENTRADAS ───
  {
    id: "entradas",
    name: "Entradas",
    items: [
      {
        id: "bruschetta-viva-la-pizza",
        name: "Bruschetta Viva la Pizza",
        description: "Pan artesanal de masa madre, tomate cherry, ajo rostizado con una base de stracciatella, albahaca y aceite de oliva.",
        prices: [{ label: "Único", value: 7.50 }],
        image: "/images/menu/bruschetta-viva-la-pizza.webp",
      },
      {
        id: "volcan-de-ricotta",
        name: "Volcán de Ricotta",
        description: "Queso ricotta trufado y miel picante, acompañado con focaccia de masa madre.",
        prices: [{ label: "Único", value: 7.50 }],
        image: "/images/menu/volcan-de-ricotta.webp",
      },
      {
        id: "carpaccio-de-res",
        name: "Carpaccio de Res",
        description: "Finas lajas de lomito de res, arúgula, pesto de albahaca, hojuelas de almendra, lajas de queso parmesano grana padano, glaze de balsámico y salsa ranch.",
        prices: [{ label: "Único", value: 9.95 }],
        image: "/images/menu/carpaccio-de-res.webp",
      },
      {
        id: "carpaccio-de-salmon",
        name: "Carpaccio de Salmón",
        description: "Finas lajas de salmón ahumado, aderezo de miel y limón, alcaparras, aceitunas negras y arúgula.",
        prices: [{ label: "Único", value: 10.95 }],
        image: "/images/menu/carpaccio-de-salmon.webp",
      },
      {
        id: "mozzarella-fingers",
        name: "Mozzarella Fingers",
        description: "Barritas de mozzarella apanadas en casa servidas con dip de salsa pomodoro ahumado.",
        prices: [{ label: "Único", value: 6.50 }],
        image: "/images/menu/mozzarella-fingers.webp",
      },
      {
        id: "focaccia-paradiso",
        name: "Focaccia Paradiso",
        description: "Prosciutto, stracciatella, arúgula, salsa pesto, aceite de oliva y glaze de balsámico.",
        prices: [{ label: "Único", value: 12.50 }],
        image: "/images/menu/focaccia-paradiso.webp",
      },
      {
        id: "focaccia-tradicional",
        name: "Focaccia Tradicional",
        description: "Masa fresca de la casa, queso parmesano grana padano, orégano y aceite de oliva.",
        prices: [{ label: "Único", value: 3.00 }],
        image: "/images/menu/focaccia-tradicional.webp",
      },
      {
        id: "cazuela-de-queso-fundido",
        name: "Cazuela de Queso Fundido",
        description: "Combinación de queso provolone y queso mozzarella fundido, chistorra, acompañado con focaccia de masa madre.",
        prices: [{ label: "Único", value: 7.50 }],
        image: "/images/menu/cazuela-de-queso-fundido.webp",
      },
    ],
  },

  // ─── ENSALADAS ───
  {
    id: "ensaladas",
    name: "Ensaladas",
    items: [
      {
        id: "ensalada-caprese",
        name: "Ensalada Caprese",
        description: "Cubos de tomate, mozzarella, albahaca, salsa pesto y glaze de balsámico.",
        prices: [{ label: "Único", value: 8.95 }],
        image: "/images/menu/ensalada-caprese.webp",
      },
      {
        id: "burrata-bowl",
        name: "Burrata Bowl",
        description: "Burrata de 130 gr, prosciutto, arúgula, tomate cherry y parmesano grana padano, acompañada con focaccia de masa madre.",
        prices: [{ label: "Único", value: 13.50 }],
        image: "/images/menu/burrata-bowl.webp",
      },
      {
        id: "ensalada-cesar",
        name: "Ensalada César",
        description: "Lechuga romana, crispy bacon, parmesano grana padano, crotones de masa madre y aderezo César VLP. Opción de pollo adicional +$2.50.",
        prices: [{ label: "Único", value: 8.95 }],
        image: "/images/menu/ensalada-cesar.webp",
      },
    ],
  },

  // ─── PIZZAS CLÁSICAS ───
  {
    id: "pizzas-clasicas",
    name: "Pizzas Clásicas",
    items: [
      {
        id: "margarita",
        name: "Margarita",
        description: "Mozzarella y albahaca.",
        prices: [
          { label: "Personal 10\"", value: 7.95 },
          { label: "Mediana 12\"", value: 9.95 },
          { label: "Familiar 16\"", value: 14.95 },
        ],
        image: "/images/menu/margarita.webp",
      },
      {
        id: "pepperoni",
        name: "Pepperoni",
        description: "Mozzarella y pepperoni. Opción pepperoni premium Ezzo.",
        prices: [
          { label: "Personal 10\"", value: 8.95 },
          { label: "Mediana 12\"", value: 11.95 },
          { label: "Familiar 16\"", value: 18.95 },
        ],
        image: "/images/menu/pepperoni.webp",
      },
      {
        id: "jamon",
        name: "Jamón",
        description: "Mozzarella y jamón.",
        prices: [
          { label: "Personal 10\"", value: 8.95 },
          { label: "Mediana 12\"", value: 11.95 },
          { label: "Familiar 16\"", value: 18.95 },
        ],
        image: "/images/menu/jamon.webp",
      },
      {
        id: "funghi-especial",
        name: "Funghi Especial",
        description: "Mozzarella y hongos al ajillo.",
        prices: [
          { label: "Personal 10\"", value: 8.95 },
          { label: "Mediana 12\"", value: 11.95 },
          { label: "Familiar 16\"", value: 18.95 },
        ],
        image: "/images/menu/funghi-especial.webp",
      },
      {
        id: "hawaiana",
        name: "Hawaiana",
        description: "Mozzarella, jamón, piña y miel.",
        prices: [
          { label: "Personal 10\"", value: 9.95 },
          { label: "Mediana 12\"", value: 12.95 },
          { label: "Familiar 16\"", value: 20.95 },
        ],
        image: "/images/menu/hawaiana.webp",
      },
      {
        id: "jamon-y-hongos",
        name: "Jamón y Hongos",
        description: "Mozzarella, jamón y hongos.",
        prices: [
          { label: "Personal 10\"", value: 9.95 },
          { label: "Mediana 12\"", value: 12.95 },
          { label: "Familiar 16\"", value: 20.95 },
        ],
        image: "/images/menu/jamon-y-hongos.webp",
      },
    ],
  },

  // ─── PIZZAS PREMIUM HITS ───
  {
    id: "pizzas-premium",
    name: "Pizzas Premium Hits",
    items: [
      {
        id: "viva-la-pizza",
        name: "Viva la Pizza",
        description: "Mozzarella, pepperoni, hongos y shot de miel picante.",
        prices: [
          { label: "Personal 10\"", value: 12.95 },
          { label: "Mediana 12\"", value: 15.95 },
          { label: "Familiar 16\"", value: 24.95 },
        ],
        image: "/images/menu/viva-la-pizza.webp",
      },
      {
        id: "the-queen",
        name: "The Queen",
        description: "Mozzarella, pepperoni premium Ezzo, stracciatella, miel picante, albahaca y parmesano.",
        prices: [
          { label: "Personal 10\"", value: 15.95 },
          { label: "Mediana 12\"", value: 19.95 },
          { label: "Familiar 16\"", value: 28.95 },
        ],
        image: "/images/menu/the-queen.webp",
      },
      {
        id: "mortal-dela",
        name: "Mortal-Dela",
        description: "Mozzarella, mortadela de pistacho, stracciatella, almendras y crema de pistacho.",
        prices: [
          { label: "Personal 10\"", value: 13.50 },
          { label: "Mediana 12\"", value: 16.95 },
          { label: "Familiar 16\"", value: 25.95 },
        ],
        image: "/images/menu/mortal-dela.webp",
      },
      {
        id: "tsunami",
        name: "Tsunami",
        description: "Mozzarella, salmón, kani, aguacate, salsa dinamita y salsa anguila.",
        prices: [
          { label: "Personal 10\"", value: 16.95 },
          { label: "Mediana 12\"", value: 21.95 },
          { label: "Familiar 16\"", value: 31.95 },
        ],
        image: "/images/menu/tsunami.webp",
      },
      {
        id: "mafiosa",
        name: "Mafiosa",
        description: "Mozzarella, pepperoni, chorizo, bacon y shot de salsa secreta.",
        prices: [
          { label: "Personal 10\"", value: 12.95 },
          { label: "Mediana 12\"", value: 15.95 },
          { label: "Familiar 16\"", value: 24.95 },
        ],
        image: "/images/menu/mafiosa.webp",
      },
      {
        id: "chistorra-4-quesos",
        name: "Chistorra 4 Quesos",
        description: "Mozzarella, chistorra crispy, provolone, pecorino y parmesano.",
        prices: [
          { label: "Personal 10\"", value: 13.50 },
          { label: "Mediana 12\"", value: 16.95 },
          { label: "Familiar 16\"", value: 25.95 },
        ],
        image: "/images/menu/chistorra-4-quesos.webp",
      },
      {
        id: "san-francisco",
        name: "San Francisco",
        description: "Mozzarella, pepperoni, bacon, cebolla y shot de salsa pesto.",
        prices: [
          { label: "Personal 10\"", value: 12.95 },
          { label: "Mediana 12\"", value: 15.95 },
          { label: "Familiar 16\"", value: 24.95 },
        ],
        image: "/images/menu/san-francisco.webp",
      },
      {
        id: "smoked-salmon",
        name: "Smoked Salmon",
        description: "Mozzarella, salmón ahumado, arúgula y alcaparras.",
        prices: [
          { label: "Personal 10\"", value: 13.50 },
          { label: "Mediana 12\"", value: 16.95 },
          { label: "Familiar 16\"", value: 25.95 },
        ],
        image: "/images/menu/smoked-salmon.webp",
      },
      {
        id: "fabi-fabi",
        name: "Fabi Fabi",
        description: "Mozzarella, prosciutto, arúgula y queso de cabra.",
        prices: [
          { label: "Personal 10\"", value: 13.95 },
          { label: "Mediana 12\"", value: 17.95 },
          { label: "Familiar 16\"", value: 27.95 },
        ],
        image: "/images/menu/fabi-fabi.webp",
      },
      {
        id: "3-carnes",
        name: "3 Carnes",
        description: "Mozzarella, jamón, chorizo, pepperoni y queso crema.",
        prices: [
          { label: "Personal 10\"", value: 12.50 },
          { label: "Mediana 12\"", value: 15.50 },
          { label: "Familiar 16\"", value: 23.95 },
        ],
        image: "/images/menu/3-carnes.webp",
      },
      {
        id: "trufa-lover",
        name: "Trufa Lover",
        description: "Mozzarella, provolone, hongos y aceite de trufa blanca.",
        prices: [
          { label: "Personal 10\"", value: 12.50 },
          { label: "Mediana 12\"", value: 15.50 },
          { label: "Familiar 16\"", value: 23.95 },
        ],
        image: "/images/menu/trufa-lover.webp",
      },
      {
        id: "esto-es-pesto",
        name: "Esto es Pesto",
        description: "Mozzarella, cubos de tomate, parmesano y shot de pesto.",
        prices: [
          { label: "Personal 10\"", value: 10.95 },
          { label: "Mediana 12\"", value: 13.95 },
          { label: "Familiar 16\"", value: 21.95 },
        ],
        image: "/images/menu/esto-es-pesto.webp",
      },
      {
        id: "jamon-bacon-maiz",
        name: "Jamón-Bacon-Maíz",
        description: "Mozzarella, jamón, bacon y maíz.",
        prices: [
          { label: "Personal 10\"", value: 11.95 },
          { label: "Mediana 12\"", value: 14.95 },
          { label: "Familiar 16\"", value: 22.95 },
        ],
        image: "/images/menu/jamon-bacon-maiz.webp",
      },
      {
        id: "combinacion",
        name: "Combinación",
        description: "Mozzarella, jamón, hongos, pepperoni, pimentón, cebolla y aceitunas negras.",
        prices: [
          { label: "Personal 10\"", value: 12.95 },
          { label: "Mediana 12\"", value: 15.95 },
          { label: "Familiar 16\"", value: 24.95 },
        ],
        image: "/images/menu/combinacion.webp",
      },
      {
        id: "bacon-pollo",
        name: "Bacon Pollo",
        description: "Mozzarella, pollo, bacon y queso cheddar.",
        prices: [
          { label: "Personal 10\"", value: 12.50 },
          { label: "Mediana 12\"", value: 15.50 },
          { label: "Familiar 16\"", value: 23.95 },
        ],
        image: "/images/menu/bacon-pollo.webp",
      },
      {
        id: "sweet-summer",
        name: "Sweet Summer",
        description: "Mozzarella, cebolla caramelizada, bacon y queso crema.",
        prices: [
          { label: "Personal 10\"", value: 11.95 },
          { label: "Mediana 12\"", value: 14.95 },
          { label: "Familiar 16\"", value: 22.95 },
        ],
        image: "/images/menu/sweet-summer.webp",
      },
      {
        id: "veggie-al-ajillo",
        name: "Veggie al Ajillo",
        description: "Mozzarella, hongos al ajillo, aceitunas negras y pimentón.",
        prices: [
          { label: "Personal 10\"", value: 11.95 },
          { label: "Mediana 12\"", value: 14.95 },
          { label: "Familiar 16\"", value: 22.95 },
        ],
        image: "/images/menu/veggie-al-ajillo.webp",
      },
      {
        id: "pulled-pork",
        name: "Pulled Pork",
        description: "Mozzarella, cerdo desmenuzado con BBQ, bacon, cebolla y queso cheddar.",
        prices: [
          { label: "Personal 10\"", value: 12.95 },
          { label: "Mediana 12\"", value: 15.95 },
          { label: "Familiar 16\"", value: 24.95 },
        ],
        image: "/images/menu/pulled-pork.webp",
      },
    ],
  },

  // ─── PIZZAS CON BURRATA ───
  {
    id: "pizzas-burrata",
    name: "Pizzas con Burrata",
    items: [
      {
        id: "serrano-burrata",
        name: "Serrano Burrata",
        description: "Mozzarella, prosciutto, arúgula, tomate cherry, burrata con pesto y parmesano.",
        prices: [{ label: "Mediana 12\"", value: 21.95 }],
        image: "/images/menu/serrano-burrata.webp",
      },
      {
        id: "pep-burrata",
        name: "Pep Burrata",
        description: "Mozzarella, pepperoni premium Ezzo, albahaca, burrata con pesto y parmesano.",
        prices: [{ label: "Mediana 12\"", value: 21.95 }],
        image: "/images/menu/pep-burrata.webp",
      },
      {
        id: "mushroom-burrata",
        name: "Mushroom Burrata",
        description: "Mozzarella, hongos al ajillo, burrata con pesto y parmesano.",
        prices: [{ label: "Mediana 12\"", value: 19.95 }],
        image: "/images/menu/mushroom-burrata.webp",
      },
      {
        id: "tomato-burrata",
        name: "Tomato Burrata",
        description: "Mozzarella, cubos de tomate marinados, albahaca, burrata con pesto y parmesano.",
        prices: [{ label: "Mediana 12\"", value: 19.95 }],
        image: "/images/menu/tomato-burrata.webp",
      },
    ],
  },

  // ─── PASTAS ───
  {
    id: "pastas",
    name: "Pastas",
    items: [
      {
        id: "king-bolognesa",
        name: "King Bolognesa",
        description: "Salsa pomodoro con carne molida.",
        prices: [{ label: "Único", value: 10.95 }],
        image: "/images/menu/king-bolognesa.webp",
      },
      {
        id: "queen-carbonara",
        name: "Queen Carbonara",
        description: "Pecorino, huevo, pimienta negra y crispy bacon.",
        prices: [{ label: "Único", value: 12.95 }],
        image: "/images/menu/queen-carbonara.webp",
      },
      {
        id: "al-pesto",
        name: "Al Pesto",
        description: "Pesto de albahaca y parmesano grana padano.",
        prices: [{ label: "Único", value: 11.95 }],
        image: "/images/menu/al-pesto.webp",
      },
      {
        id: "fileto-burrata",
        name: "Fileto & Burrata",
        description: "Salsa fileto de pomodoro coronada con burrata, albahaca y aceite de trufa blanca.",
        prices: [{ label: "Único", value: 17.95 }],
        image: "/images/menu/fileto-burrata.webp",
      },
      {
        id: "lulilu",
        name: "Lulilu",
        description: "Crema de cebolla caramelizada, prosciutto y bacon.",
        prices: [{ label: "Único", value: 13.95 }],
        image: "/images/menu/lulilu.webp",
      },
      {
        id: "don-alfredo",
        name: "Don Alfredo",
        description: "Parmesano grana padano, mantequilla, jamón y perejil.",
        prices: [{ label: "Único", value: 10.95 }],
        image: "/images/menu/don-alfredo.webp",
      },
      {
        id: "ravioli-de-carne",
        name: "Ravioli de Carne",
        description: "Ravioli de carne, salsa bolognesa y mozzarella gratinado.",
        prices: [{ label: "Único", value: 14.95 }],
        image: "/images/menu/ravioli-de-carne.webp",
      },
      {
        id: "ravioli-de-hongos-porcini",
        name: "Ravioli de Hongos Porcini",
        description: "Ravioli de hongos porcini y hongos salteados en reducción de vino tinto.",
        prices: [{ label: "Único", value: 16.95 }],
        image: "/images/menu/ravioli-de-hongos-porcini.webp",
      },
      {
        id: "ravioli-vlp",
        name: "Ravioli VLP",
        description: "Ravioli de 4 quesos en salsa pomodoro, salsa bechamel y prosciutto.",
        prices: [{ label: "Único", value: 15.95 }],
        image: "/images/menu/ravioli-vlp.webp",
      },
      {
        id: "3-salsas",
        name: "3 Salsas",
        description: "Salsa bolognesa, salsa pesto y salsa fileto de pomodoro.",
        prices: [{ label: "Único", value: 13.95 }],
        image: "/images/menu/3-salsas.webp",
      },
    ],
  },

  // ─── SPECIAL DISHES ───
  {
    id: "special-dishes",
    name: "Special Dishes",
    items: [
      {
        id: "lasana-aka-el-pasticho-de-rafa",
        name: "Lasaña aka El Pasticho de Rafa",
        description: "Láminas de pasta intercaladas con salsa bolognesa, salsa bechamel, gratinada con mozzarella, acompañada de pan con ajo.",
        prices: [{ label: "Único", value: 11.95 }],
        image: "/images/menu/lasana-aka-el-pasticho-de-rafa.webp",
      },
      {
        id: "la-intrusa",
        name: "La Intrusa",
        description: "Hamburguesa con 7 onzas de carne angus, doble queso cheddar, mozzarella, crispy bacon, cebolla caramelizada, arúgula y mayonesa trufada, con side de papas fritas.",
        prices: [{ label: "Único", value: 14.95 }],
        image: "/images/menu/la-intrusa.webp",
      },
      {
        id: "crispy-chicken-parm",
        name: "Crispy Chicken Parm",
        description: "Filete de pollo crispy bañado en salsa pomodoro, gratinado con mozzarella y parmesano, acompañado con spaghetti en salsa fileto o pesto.",
        prices: [{ label: "Único", value: 16.95 }],
        image: "/images/menu/crispy-chicken-parm.webp",
      },
      {
        id: "steak-and-fries",
        name: "Steak & Fries",
        description: "Filete de res de 270 gramos acompañado con papas fritas y alioli de ajo.",
        prices: [{ label: "Único", value: 17.95 }],
        image: "/images/menu/steak-and-fries.webp",
      },
      {
        id: "honey-salmon",
        name: "Honey Salmon",
        description: "Filete de salmón con aderezo de miel y limón, acompañado con ensalada mixta.",
        prices: [{ label: "Único", value: 18.95 }],
        image: "/images/menu/honey-salmon.webp",
      },
    ],
  },

  // ─── MENÚ INFANTIL ───
  {
    id: "menu-infantil",
    name: "Menú Infantil",
    items: [
      {
        id: "chicken-tenders",
        name: "Chicken Tenders",
        description: "Tiras de pollo crujientes con papas fritas.",
        prices: [{ label: "Único", value: 6.00 }],
        image: "/images/menu/chicken-tenders.webp",
      },
      {
        id: "cheeseburger",
        name: "Cheeseburger",
        description: "Mini hamburguesa con queso y papas fritas.",
        prices: [{ label: "Único", value: 6.00 }],
        image: "/images/menu/cheeseburger.webp",
      },
      {
        id: "mac-and-cheese",
        name: "Mac & Cheese",
        description: "Macarrones con queso cremoso.",
        prices: [{ label: "Único", value: 6.00 }],
        image: "/images/menu/mac-and-cheese.webp",
      },
    ],
  },

  // ─── DIPS ───
  {
    id: "dips",
    name: "Dips",
    items: [
      {
        id: "garlic-butter",
        name: "Garlic Butter",
        description: "Mantequilla de ajo artesanal.",
        prices: [{ label: "Único", value: 1.50 }],
        image: "/images/menu/garlic-butter.webp",
      },
      {
        id: "salsa-mafiosa",
        name: "Salsa Mafiosa",
        description: "Salsa secreta de la casa.",
        prices: [{ label: "Único", value: 1.50 }],
        image: "/images/menu/salsa-mafiosa.webp",
      },
      {
        id: "miel-picante",
        name: "Miel Picante",
        description: "Miel con un toque de chile.",
        prices: [{ label: "Único", value: 1.95 }],
        image: "/images/menu/miel-picante.webp",
      },
      {
        id: "pomodoro-ahumado",
        name: "Pomodoro Ahumado",
        description: "Salsa de tomate ahumada.",
        prices: [{ label: "Único", value: 1.50 }],
        image: "/images/menu/pomodoro-ahumado.webp",
      },
      {
        id: "ajo-parmesano",
        name: "Ajo Parmesano",
        description: "Dip de ajo con parmesano.",
        prices: [{ label: "Único", value: 1.50 }],
        image: "/images/menu/ajo-parmesano.webp",
      },
      {
        id: "salsa-ranch",
        name: "Salsa Ranch",
        description: "Salsa ranch cremosa.",
        prices: [{ label: "Único", value: 1.50 }],
        image: "/images/menu/salsa-ranch.webp",
      },
    ],
  },

  // ─── POSTRES ───
  {
    id: "postres",
    name: "Postres",
    items: [
      {
        id: "brownie-con-helado",
        name: "Brownie con Helado",
        description: "Brownie de chocolate caliente con helado de vainilla.",
        prices: [{ label: "Único", value: 6.00 }],
        image: "/images/menu/brownie-con-helado.webp",
      },
      {
        id: "flan-de-coco",
        name: "Flan de Coco",
        description: "Flan artesanal de coco.",
        prices: [{ label: "Único", value: 6.00 }],
        image: "/images/menu/flan-de-coco.webp",
      },
      {
        id: "chocolate-chip-cookie-con-helado",
        name: "Chocolate Chip Cookie con Helado",
        description: "Cookie de chocolate caliente con helado de vainilla.",
        prices: [{ label: "Único", value: 5.00 }],
        image: "/images/menu/chocolate-chip-cookie-con-helado.webp",
      },
    ],
  },

  // ─── BEBIDAS ───
  {
    id: "bebidas",
    name: "Bebidas",
    items: [
      {
        id: "te-viva-la-pizza",
        name: "Té Viva la Pizza",
        description: "Té de la casa.",
        prices: [{ label: "Único", value: 4.50 }],
        image: "/images/menu/te-viva-la-pizza.webp",
      },
      {
        id: "raspadura-con-limon",
        name: "Raspadura con Limón",
        description: "Bebida tradicional panameña.",
        prices: [{ label: "Único", value: 3.95 }],
        image: "/images/menu/raspadura-con-limon.webp",
      },
      {
        id: "jugo-de-maracuya",
        name: "Jugo de Maracuyá",
        description: "Jugo natural de maracuyá.",
        prices: [{ label: "Único", value: 3.95 }],
        image: "/images/menu/jugo-de-maracuya.webp",
      },
      {
        id: "limonada",
        name: "Limonada",
        description: "Limonada natural.",
        prices: [{ label: "Único", value: 3.95 }],
        image: "/images/menu/limonada.webp",
      },
      {
        id: "jugo-de-naranja",
        name: "Jugo de Naranja",
        description: "Jugo de naranja recién exprimido.",
        prices: [{ label: "Único", value: 3.95 }],
        image: "/images/menu/jugo-de-naranja.webp",
      },
      {
        id: "sodas",
        name: "Sodas",
        description: "Coca-Cola, Sprite, Ginger, Naranja, Uva y Fresa.",
        prices: [{ label: "Único", value: 2.50 }],
        image: "/images/menu/sodas.webp",
      },
      {
        id: "agua",
        name: "Agua",
        description: "Agua purificada.",
        prices: [{ label: "Único", value: 1.50 }],
        image: "/images/menu/agua.webp",
      },
      {
        id: "agua-perrier",
        name: "Agua Perrier",
        description: "Agua mineral con gas.",
        prices: [{ label: "Único", value: 3.50 }],
        image: "/images/menu/agua-perrier.webp",
      },
    ],
  },

  // ─── SODAS ARTESANALES ───
  {
    id: "sodas-artesanales",
    name: "Sodas Artesanales",
    items: [
      {
        id: "mango-pasion",
        name: "Mango Pasión",
        description: "Soda artesanal de mango y maracuyá.",
        prices: [{ label: "Único", value: 2.95 }],
        image: "/images/menu/mango-pasion.webp",
      },
      {
        id: "ginguru",
        name: "Gingurú",
        description: "Soda artesanal de jengibre.",
        prices: [{ label: "Único", value: 2.95 }],
        image: "/images/menu/ginguru.webp",
      },
      {
        id: "mansa-cola",
        name: "Mansa Cola",
        description: "Cola artesanal panameña.",
        prices: [{ label: "Único", value: 2.95 }],
        image: "/images/menu/mansa-cola.webp",
      },
      {
        id: "napi-colada",
        name: "Napi Colada",
        description: "Soda artesanal de piña colada.",
        prices: [{ label: "Único", value: 2.95 }],
        image: "/images/menu/napi-colada.webp",
      },
      {
        id: "pepimon",
        name: "Pepimón",
        description: "Soda artesanal de pepino y limón.",
        prices: [{ label: "Único", value: 2.95 }],
        image: "/images/menu/pepimon.webp",
      },
    ],
  },

  // ─── CAFÉ ───
  {
    id: "cafe",
    name: "Café",
    items: [
      {
        id: "espresso",
        name: "Espresso",
        description: "Shot de espresso.",
        prices: [{ label: "Único", value: 1.50 }],
        image: "/images/menu/espresso.webp",
      },
      {
        id: "americano",
        name: "Americano",
        description: "Espresso con agua caliente.",
        prices: [{ label: "Único", value: 1.95 }],
        image: "/images/menu/americano.webp",
      },
      {
        id: "capuccino",
        name: "Capuccino",
        description: "Espresso con leche espumosa.",
        prices: [{ label: "Único", value: 2.95 }],
        image: "/images/menu/capuccino.webp",
      },
      {
        id: "latte",
        name: "Latte",
        description: "Espresso con leche cremosa.",
        prices: [{ label: "Único", value: 2.95 }],
        image: "/images/menu/latte.webp",
      },
      {
        id: "macchiato",
        name: "Macchiato",
        description: "Espresso manchado con leche.",
        prices: [{ label: "Único", value: 2.95 }],
        image: "/images/menu/macchiato.webp",
      },
    ],
  },

  // ─── CÓCTELES ───
  {
    id: "cocteles",
    name: "Cócteles",
    items: [
      {
        id: "mojito",
        name: "Mojito",
        description: "Ron, hierbabuena, limón y soda.",
        prices: [{ label: "Único", value: 6.95 }],
        image: "/images/menu/mojito.webp",
      },
      {
        id: "margarita-coctel",
        name: "Margarita",
        description: "Tequila, triple sec y limón.",
        prices: [{ label: "Único", value: 6.95 }],
        image: "/images/menu/margarita-coctel.webp",
      },
      {
        id: "moscow-mule",
        name: "Moscow Mule",
        description: "Vodka, cerveza de jengibre y limón.",
        prices: [{ label: "Único", value: 7.95 }],
        image: "/images/menu/moscow-mule.webp",
      },
      {
        id: "aperol",
        name: "Aperol",
        description: "Aperol spritz con prosecco y soda.",
        prices: [{ label: "Único", value: 8.95 }],
        image: "/images/menu/aperol.webp",
      },
      {
        id: "gin-tonic",
        name: "Gin Tonic",
        description: "Gin con agua tónica.",
        prices: [{ label: "Único", value: 6.95 }],
        image: "/images/menu/gin-tonic.webp",
      },
      {
        id: "sangria",
        name: "Sangría",
        description: "Vino tinto con frutas frescas.",
        prices: [{ label: "Único", value: 7.95 }],
        image: "/images/menu/sangria.webp",
      },
    ],
  },

  // ─── CERVEZAS ───
  {
    id: "cervezas",
    name: "Cervezas",
    items: [
      {
        id: "balboa",
        name: "Balboa",
        description: "Cerveza panameña clásica.",
        prices: [{ label: "Único", value: 2.75 }],
        image: "/images/menu/balboa.webp",
      },
      {
        id: "atlas-golden",
        name: "Atlas Golden",
        description: "Cerveza panameña premium.",
        prices: [{ label: "Único", value: 2.75 }],
        image: "/images/menu/atlas-golden.webp",
      },
      {
        id: "panama",
        name: "Panamá",
        description: "Cerveza nacional.",
        prices: [{ label: "Único", value: 2.75 }],
        image: "/images/menu/panama.webp",
      },
      {
        id: "corona",
        name: "Corona",
        description: "Cerveza mexicana.",
        prices: [{ label: "Único", value: 3.50 }],
        image: "/images/menu/corona.webp",
      },
      {
        id: "modelo",
        name: "Modelo",
        description: "Cerveza mexicana especial.",
        prices: [{ label: "Único", value: 3.50 }],
        image: "/images/menu/modelo.webp",
      },
      {
        id: "casa-bruja",
        name: "Casa Bruja",
        description: "Cerveza artesanal panameña.",
        prices: [{ label: "Único", value: 4.50 }],
        image: "/images/menu/casa-bruja.webp",
      },
      {
        id: "central",
        name: "Central",
        description: "Cerveza artesanal panameña.",
        prices: [{ label: "Único", value: 4.50 }],
        image: "/images/menu/central.webp",
      },
    ],
  },

  // ─── VINOS ───
  {
    id: "vinos",
    name: "Vinos",
    items: [
      {
        id: "copa-de-vino",
        name: "Copa de Vino",
        description: "Vino tinto o blanco seleccionado.",
        prices: [{ label: "Copa", value: 5.95 }],
        image: "/images/menu/copa-de-vino.webp",
      },
      {
        id: "botella-de-vino",
        name: "Botella",
        description: "Botella de vino seleccionado.",
        prices: [{ label: "Botella", value: 18.95 }],
        image: "/images/menu/botella-de-vino.webp",
      },
    ],
  },
];

// Utility: get all items flat
export function getAllMenuItems(): FullMenuItem[] {
  return FULL_MENU.flatMap((cat) => cat.items);
}

// Utility: total item count
export const TOTAL_MENU_ITEMS = FULL_MENU.reduce(
  (sum, cat) => sum + cat.items.length,
  0
);
