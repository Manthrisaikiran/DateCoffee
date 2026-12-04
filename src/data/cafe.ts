/**
 * All editable café content lives here: details, menu, prices, combos,
 * customisation options, reviews and gallery photos.
 *
 * Photos are plain URLs in /public/images so you can swap a file without touching code.
 */

export type Mood = "romantic" | "cosy" | "bold" | "playful" | "calm";
export type Temp = "hot" | "iced";
export type Sweetness = "low" | "medium" | "high";
export type Company = "solo" | "couple" | "friends";

export type MenuCategory = "coffee" | "cold" | "desserts" | "snacks" | "combos";

export interface MenuItem {
  id: string;
  name: string;
  base: string;
  description: string;
  price: number;
  image: string;
  category: MenuCategory;
  /** true = vegetarian, false = non-vegetarian (shown as the classic green/red mark) */
  veg: boolean;
  badge?: string;
}

export interface Drink extends MenuItem {
  moods: Mood[];
  temp: Temp;
  sweetness: Sweetness;
  company: Company;
}

export interface Combo {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  price: number;
  image: string;
  badge?: string;
  includes: string[];
  /** drink pre-selected when the guest taps "Customise" */
  presetDrinkId: string;
}

// ---------------------------------------------------------------------------
// Café details — replace these placeholders with your real ones.
// ---------------------------------------------------------------------------
export const cafe = {
  name: "Date Coffee",
  tagline: "Where every sip becomes a story.",
  city: "Your City",
  currency: "₹",
  address: ["12 Rose Lane, Garden Quarter", "Your City 000 000"],
  phone: "+91 98765 43210",
  whatsapp: "919876543210",
  email: "hello@datecoffee.example",
  instagram: { handle: "@datecoffee", href: "https://instagram.com/datecoffee" },
  facebook: { handle: "Date Coffee", href: "https://facebook.com" },
  hours: [
    { days: "Monday – Thursday", time: "8:00 am – 10:00 pm" },
    { days: "Friday – Sunday", time: "8:00 am – midnight" },
  ],
  // Google Maps embed needs no API key; edit the q= search text.
  mapEmbed: "https://www.google.com/maps?q=12+Rose+Lane,+Garden+Quarter,+Your+City&output=embed",
  directions:
    "https://www.google.com/maps/dir/?api=1&destination=12+Rose+Lane,+Garden+Quarter,+Your+City",
} as const;

export function formatPrice(value: number) {
  return `${cafe.currency}${value.toLocaleString("en-IN")}`;
}

export const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#story", label: "Our Story" },
  { href: "#menu", label: "Menu" },
  { href: "#combos", label: "Date Combos" },
  { href: "#customise", label: "Customise" },
  { href: "#gallery", label: "Gallery" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Visit" },
];

export const categories: { id: MenuCategory; label: string; blurb: string }[] = [
  { id: "coffee", label: "Coffee", blurb: "Slow-pulled espresso and silky milk" },
  { id: "cold", label: "Cold Drinks", blurb: "Iced, shaken and poured over clear cubes" },
  { id: "desserts", label: "Desserts", blurb: "Something sweet to share" },
  { id: "snacks", label: "Snacks", blurb: "Small plates for long conversations" },
  { id: "combos", label: "Combos", blurb: "Two cups, one dessert, one lovely hour" },
];

// ---------------------------------------------------------------------------
// Drinks — these six also power the Coffee Soulmate Quiz.
// ---------------------------------------------------------------------------
export const drinks: [Drink, ...Drink[]] = [
  {
    id: "first-blush",
    name: "First Blush",
    base: "Rose latte",
    description:
      "Silky espresso and steamed milk, kissed with rose and finished with dried petals.",
    price: 280,
    image: "/images/menu-first-blush.jpg",
    category: "coffee",
    veg: true,
    badge: "House favourite",
    moods: ["romantic"],
    temp: "hot",
    sweetness: "medium",
    company: "couple",
  },
  {
    id: "midnight-confession",
    name: "Midnight Confession",
    base: "Dark chocolate mocha",
    description:
      "Deep single-origin cocoa melted into a double shot. Rich, slow and a little dangerous.",
    price: 320,
    image: "/images/menu-midnight-confession.jpg",
    category: "coffee",
    veg: true,
    moods: ["cosy"],
    temp: "hot",
    sweetness: "high",
    company: "couple",
  },
  {
    id: "love-at-first-sip",
    name: "Love at First Sip",
    base: "Signature espresso",
    description:
      "Our house roast, pulled short with a golden crema. Honest, intense, unforgettable.",
    price: 180,
    image: "/images/menu-love-at-first-sip.jpg",
    category: "coffee",
    veg: true,
    moods: ["bold"],
    temp: "hot",
    sweetness: "low",
    company: "solo",
  },
  {
    id: "golden-hour-flirt",
    name: "Golden Hour Flirt",
    base: "Iced salted caramel latte",
    description: "Cold milk, espresso and ribbons of salted caramel over ice. Sunshine in a glass.",
    price: 300,
    image: "/images/menu-golden-hour-flirt.jpg",
    category: "cold",
    veg: true,
    badge: "Iced",
    moods: ["playful"],
    temp: "iced",
    sweetness: "high",
    company: "friends",
  },
  {
    id: "slow-dance",
    name: "Slow Dance",
    base: "Vanilla bean cappuccino",
    description:
      "Velvet foam, real vanilla and a dusting of cinnamon. Made for long conversations.",
    price: 260,
    image: "/images/menu-slow-dance.jpg",
    category: "coffee",
    veg: true,
    moods: ["calm"],
    temp: "hot",
    sweetness: "medium",
    company: "solo",
  },
  {
    id: "secret-admirer",
    name: "Secret Admirer",
    base: "Hazelnut cold brew",
    description:
      "Steeped for eighteen hours, poured over a single clear cube with roasted hazelnut.",
    price: 290,
    image: "/images/menu-secret-admirer.jpg",
    category: "cold",
    veg: true,
    badge: "Iced",
    moods: ["calm", "bold"],
    temp: "iced",
    sweetness: "low",
    company: "solo",
  },
];

// ---------------------------------------------------------------------------
// Combos — featured in the "Signature Date Combos" section.
// ---------------------------------------------------------------------------
export const combos: Combo[] = [
  {
    id: "sweetheart-set",
    name: "The Sweetheart Set",
    subtitle: "Coffee date for two",
    description:
      "Two signature coffees and one dessert to share — the simplest way to say it without saying it.",
    price: 780,
    image: "/images/combo-table-for-two.jpg",
    badge: "Most loved",
    includes: ["Any 2 signature coffees", "One dessert to share", "A love note on the tray"],
    presetDrinkId: "first-blush",
  },
  {
    id: "candlelight-confessions",
    name: "Candlelight & Confessions",
    subtitle: "Evening for two",
    description:
      "A candlelit corner, two personalised cups and something chocolate. Stay as long as the conversation does.",
    price: 1150,
    image: "/images/gallery-table-for-two.jpg",
    includes: ["2 personalised coffees", "Chocolate dessert", "Candle-lit corner table"],
    presetDrinkId: "midnight-confession",
  },
  {
    id: "double-date",
    name: "The Double Date",
    subtitle: "For four",
    description:
      "Four drinks, two desserts and a table big enough for the stories that need an audience.",
    price: 1480,
    image: "/images/combo-gathering.jpg",
    badge: "Best value",
    includes: ["4 coffees or cold drinks", "2 desserts", "Reserved table for four"],
    presetDrinkId: "golden-hour-flirt",
  },
];

// Menu items for the tabbed menu: drinks + desserts + snacks + combos.
const desserts: MenuItem[] = [
  {
    id: "midnight-chocolate",
    name: "Midnight Chocolate",
    base: "Dark chocolate layer cake",
    description:
      "Four layers of bitter chocolate ganache with a pinch of sea salt. Meant to be eaten slowly, with two forks.",
    price: 340,
    image: "/images/dessert-midnight-chocolate.jpg",
    category: "desserts",
    veg: true,
    badge: "For sharing",
  },
  {
    id: "rose-cheesecake",
    name: "Rose & Raspberry",
    base: "Baked cheesecake",
    description: "Creamy baked cheesecake with rosewater, raspberry coulis and crushed pistachio.",
    price: 320,
    image: "/images/dessert-rose-cheesecake.jpg",
    category: "desserts",
    veg: true,
  },
  {
    id: "butter-croissant",
    name: "The Butter Croissant",
    base: "Baked fresh at 7 am",
    description:
      "Laminated for three days, baked until the layers shatter. Best torn apart and shared.",
    price: 180,
    image: "/images/gallery-morning-ritual.jpg",
    category: "desserts",
    veg: true,
  },
  {
    id: "strawberry-cheesecake",
    name: "Strawberry Cheesecake",
    base: "Creamy baked cheesecake",
    description:
      "Smooth cream cheese filling on a buttery biscuit base, topped with fresh strawberry sauce.",
    price: 320,
    image: "/images/dessert-strawberry-cheesecake.jpeg",
    category: "desserts",
    veg: true,
  },
  {
    id: "chocolate-lava-cake",
    name: "Chocolate Lava Cake",
    base: "Warm chocolate cake",
    description:
      "Rich chocolate cake with a warm, gooey molten centre, served with a touch of sweetness.",
    price: 280,
    image: "/images/dessert-chocolate-lava.jpeg",
    category: "desserts",
    veg: true,
  },
  {
    id: "classic-tiramisu",
    name: "Classic Tiramisu",
    base: "Italian coffee dessert",
    description:
      "Coffee-soaked sponge layered with creamy mascarpone and finished with cocoa powder.",
    price: 300,
    image: "/images/dessert-tiramisu.jpeg",
    category: "desserts",
    veg: true,
  },
  {
    id: "red-velvet-pastry",
    name: "Red Velvet Pastry",
    base: "Soft red velvet sponge",
    description: "Moist red velvet layers with smooth cream cheese frosting in every bite.",
    price: 260,
    image: "/images/dessert-red-velvet.jpg",
    category: "desserts",
    veg: true,
  },
  {
    id: "chocolate-donut",
    name: "Chocolate Dream Donut",
    base: "Soft glazed chocolate donut",
    description:
      "Fluffy freshly baked donut coated with rich Belgian chocolate glaze and chocolate sprinkles.",
    price: 160,
    image: "/images/dessert-chocolate-donut.jpeg",
    category: "desserts",
    veg: true,
  },
];

const snacks: MenuItem[] = [
  {
    id: "tomato-bruschetta",
    name: "Tomato Basil Bruschetta",
    base: "Toasted sourdough",
    description: "Vine tomatoes, torn basil, garlic oil and aged balsamic on charred sourdough.",
    price: 280,
    image: "/images/snack-tomato-bruschetta.jpg",
    category: "snacks",
    veg: true,
  },
  {
    id: "truffle-fries",
    name: "Truffle Parmesan Fries",
    base: "Crispy, golden, generous",
    description:
      "Hand-cut fries tossed in truffle oil, parmesan and rosemary. Dangerous for a first date.",
    price: 300,
    image: "/images/snack-truffle-fries.jpg",
    category: "snacks",
    veg: true,
    badge: "Shareable",
  },
  {
    id: "chicken-slider",
    name: "Grilled Chicken Slider",
    base: "Brioche & herb aioli",
    description: "Char-grilled chicken, pickled onion and herbed aioli in a warm brioche bun.",
    price: 340,
    image: "/images/snack-chicken-slider.jpg",
    category: "snacks",
    veg: false,
  },

  {
    id: "peri-peri-wedges",
    name: "Peri Peri Potato Wedges",
    base: "Crispy potato wedges",
    description:
      "Golden potato wedges tossed in spicy peri peri seasoning, served with a creamy dip.",
    price: 220,
    image: "/images/snack-peri-peri-wedges.jpeg",
    category: "snacks",
    veg: true,
  },
  {
    id: "cheesy-garlic-bread",
    name: "Cheesy Garlic Bread",
    base: "Toasted garlic bread",
    description: "Freshly toasted bread topped with melted cheese, garlic butter and herbs.",
    price: 240,
    image: "/images/snack-cheesy-garlic-bread.jpeg",
    category: "snacks",
    veg: true,
  },
  {
    id: "mozzarella-sticks",
    name: "Crispy Mozzarella Sticks",
    base: "Golden mozzarella bites",
    description: "Crunchy golden mozzarella sticks served with a rich marinara dip.",
    price: 280,
    image: "/images/snack-mozzarella-sticks.jpeg",
    category: "snacks",
    veg: true,
  },
  {
    id: "paneer-tikka-skewers",
    name: "Paneer Tikka Skewers",
    base: "Smoky grilled paneer",
    description: "Marinated paneer grilled with aromatic spices and served with mint chutney.",
    price: 290,
    image: "/images/snack-paneer-tikka.jpeg",
    category: "snacks",
    veg: true,
  },
  {
    id: "chicken-popcorn",
    name: "Crispy Chicken Popcorn",
    base: "Bite-sized crispy chicken",
    description: "Juicy chicken bites coated in a crunchy golden crust with a spicy dip.",
    price: 290,
    image: "/images/snack-chicken-popcorn.jpeg",
    category: "snacks",
    veg: false,
  },
  {
    id: "loaded-cheese-nachos",
    name: "Loaded Cheese Nachos",
    base: "Crunchy tortilla chips",
    description: "Crispy nachos loaded with cheese sauce, salsa and jalapeños.",
    price: 260,
    image: "/images/snack-loaded-nachos.jpeg",
    category: "snacks",
    veg: true,
  },
];

const comboMenuItems: MenuItem[] = combos.map((combo) => ({
  id: combo.id,
  name: combo.name,
  base: combo.subtitle,
  description: combo.description,
  price: combo.price,
  image: combo.image,
  category: "combos",
  veg: true,
  ...(combo.badge ? { badge: combo.badge } : {}),
}));

export const menu: MenuItem[] = [...drinks, ...desserts, ...snacks, ...comboMenuItems];

// ---------------------------------------------------------------------------
// Coffee Soulmate Quiz
// ---------------------------------------------------------------------------
export interface QuizAnswers {
  mood: Mood;
  temp: Temp;
  sweetness: Sweetness;
  company: Company;
}

export const quizQuestions = [
  {
    key: "mood",
    title: "How is your heart feeling today?",
    options: [
      { value: "romantic", label: "Romantic", hint: "Butterflies and soft light" },
      { value: "cosy", label: "Cosy", hint: "Blankets and slow evenings" },
      { value: "bold", label: "Bold", hint: "Ready for anything" },
      { value: "playful", label: "Playful", hint: "Laughing a little too loudly" },
      { value: "calm", label: "Calm", hint: "Quiet and content" },
    ],
  },
  {
    key: "company",
    title: "Who are you sharing this cup with?",
    options: [
      { value: "solo", label: "Just me", hint: "A date with myself" },
      { value: "couple", label: "Someone special", hint: "Table for two" },
      { value: "friends", label: "My favourite people", hint: "The whole table" },
    ],
  },
  {
    key: "temp",
    title: "Warm embrace or cool touch?",
    options: [
      { value: "hot", label: "Warm", hint: "Steam rising from the cup" },
      { value: "iced", label: "Iced", hint: "Chilled and refreshing" },
    ],
  },
  {
    key: "sweetness",
    title: "How sweet should this romance be?",
    options: [
      { value: "low", label: "Barely sweet", hint: "Let the coffee speak" },
      { value: "medium", label: "A gentle sweetness", hint: "Just a whisper" },
      { value: "high", label: "Indulgent", hint: "Dessert in a cup" },
    ],
  },
] as const;

// Mood is worth more than every other answer combined, so the recommended
// drink always suits the mood; the other answers only break ties.
export function recommendDrink(answers: QuizAnswers, items: Drink[] = drinks): Drink {
  let best: Drink | undefined;
  let bestScore = -1;
  for (const item of items) {
    const score =
      (item.moods.includes(answers.mood) ? 5 : 0) +
      (item.temp === answers.temp ? 2 : 0) +
      (item.sweetness === answers.sweetness ? 1 : 0) +
      (item.company === answers.company ? 1 : 0);
    if (score > bestScore) {
      best = item;
      bestScore = score;
    }
  }
  if (!best) throw new Error("The menu is empty");
  return best;
}

// ---------------------------------------------------------------------------
// Customisation options (the customiser adds these prices to the drink price)
// ---------------------------------------------------------------------------
export const sizes = [
  { id: "regular", label: "Regular", detail: "300 ml", price: 0 },
  { id: "large", label: "Large", detail: "450 ml", price: 60 },
] as const;

export const milks = [
  { id: "whole", label: "Whole milk", price: 0 },
  { id: "oat", label: "Oat milk", price: 50 },
  { id: "almond", label: "Almond milk", price: 50 },
  { id: "skim", label: "Skimmed milk", price: 0 },
  { id: "black", label: "No milk", price: 0 },
] as const;

export const sweetnessLevels = [
  { id: "none", label: "No sugar", price: 0 },
  { id: "light", label: "A little", price: 0 },
  { id: "classic", label: "Classic", price: 0 },
  { id: "extra", label: "Extra sweet", price: 0 },
] as const;

export const addOns = [
  { id: "shot", label: "Extra espresso shot", price: 60 },
  { id: "cream", label: "Whipped cream", price: 50 },
  { id: "petals", label: "Rose petals", price: 40 },
  { id: "caramel", label: "Salted caramel drizzle", price: 50 },
  { id: "cookie", label: "Warm butter cookie", price: 90 },
] as const;

export const dateSetups = [
  { id: "none", label: "No setup", detail: "Just a lovely cup", price: 0 },
  { id: "candle", label: "Candle-lit table", detail: "Warm light, private corner", price: 350 },
  { id: "window", label: "Window seat", detail: "Street views, soft afternoon light", price: 200 },
  { id: "birthday", label: "Birthday setup", detail: "Balloons, sparkler & a note", price: 550 },
  {
    id: "anniversary",
    label: "Anniversary setup",
    detail: "Petals, candles & a hand-written card",
    price: 550,
  },
] as const;

export const loveNoteMax = 90;

// ---------------------------------------------------------------------------
// Reservation
// ---------------------------------------------------------------------------
export const occasions = [
  "Just because",
  "First date",
  "Birthday",
  "Anniversary",
  "Proposal",
  "Friends catch-up",
];

export const timeSlots = [
  "9:00 am",
  "10:00 am",
  "11:00 am",
  "12:00 pm",
  "1:00 pm",
  "2:00 pm",
  "3:00 pm",
  "4:00 pm",
  "5:00 pm",
  "6:00 pm",
  "7:00 pm",
  "8:00 pm",
  "9:00 pm",
  "10:00 pm",
];

// ---------------------------------------------------------------------------
// Social proof & gallery
// ---------------------------------------------------------------------------
export const testimonials = [
  {
    name: "Aanya & Rohan",
    meta: "Anniversary date",
    rating: 5,
    text: "They lit a candle before we even sat down and wrote our names on the cups. We came for coffee and stayed three hours. This is our place now.",
  },
  {
    name: "Meera S.",
    meta: "Regular, window seat",
    rating: 5,
    text: "The rose latte tastes like a warm hug, and the staff remember how I like it. I come here to write, and I always leave with a full heart.",
  },
  {
    name: "Karan & Dev",
    meta: "First date",
    rating: 5,
    text: "The soulmate quiz broke the ice better than I ever could have. She still talks about the Midnight Confession.",
  },
  {
    name: "Ishita P.",
    meta: "Birthday surprise",
    rating: 5,
    text: "Booked the birthday setup as a surprise. The petals, the sparkler, the little hand-written card — my best friend actually cried.",
  },
  {
    name: "Tara & friends",
    meta: "Double date",
    rating: 4,
    text: "Four drinks, two desserts, and nobody wanted to leave. The truffle fries disappear suspiciously fast.",
  },
  {
    name: "Nikhil M.",
    meta: "Solo coffee",
    rating: 5,
    text: "A café that treats a table for one like a date worth dressing up for. Soft light, kind music, excellent espresso.",
  },
];

export const loveNotes = [
  { quote: "You are the cream to my coffee.", author: "A regular, table six" },
  {
    quote: "I like my mornings like I like you — warm, and a little strong.",
    author: "Left on a napkin",
  },
  {
    quote: "We met over a spilled latte. I have never been so glad to be clumsy.",
    author: "A & R",
  },
  { quote: "Love is brewed slowly.", author: "House motto" },
  { quote: "Some conversations deserve a second cup.", author: "Overheard at the window seat" },
  { quote: "Every cup has a love story. Ours began with this one.", author: "Anniversary table" },
  { quote: "Stay a little longer. The coffee is still warm.", author: "Written in the guest book" },
  {
    quote: "First dates and first sips — both should make your heart beat faster.",
    author: "Our barista",
  },
];

/* -------------------------------------------------------------------------- */
/* Our Story — the slow plate sequence                                     */
/* -------------------------------------------------------------------------- */
export interface StoryPhoto {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface StorySequenceItem extends StoryPhoto {
  /** shown on the sliding caption card */
  name: string;
  /** one romantic line, kept short so it fits on the card */
  line: string;
  price: number;
}

/**
 * The plates that appear one by one inside the story collage.
 *
 * To add a plate: drop the image into /public/images, copy one block below and
 * edit `name`, `line`, `price`, `src` (and the alt text). Removing a block
 * shortens the sequence — the dots and the gold progress line follow along.
 * The order here is the order they appear on screen.
 */
export const storySequence: StorySequenceItem[] = [
  {
    name: "Heart Latte",
    line: "Rose, velvet milk and a heart poured by hand. Made for two.",
    price: 280,
    src: "/images/menu-first-blush.jpg",
    alt: "Rose latte with a heart poured into the milk foam",
    width: 816,
    height: 816,
  },
  {
    name: "Slow Dance",
    line: "Vanilla bean cappuccino dusted with cinnamon, for long conversations.",
    price: 260,
    src: "/images/menu-slow-dance.jpg",
    alt: "Vanilla bean cappuccino with a dusting of cinnamon",
    width: 816,
    height: 816,
  },
  {
    name: "Golden Hour Flirt",
    line: "Iced salted caramel over clear cubes, sunshine in a glass.",
    price: 300,
    src: "/images/menu-golden-hour-flirt.jpg",
    alt: "Iced salted caramel latte in a tall glass with clear ice",
    width: 816,
    height: 816,
  },
  {
    name: "The Butter Croissant",
    line: "Baked at seven, torn apart over a second cup.",
    price: 180,
    src: "/images/gallery-morning-ritual.jpg",
    alt: "Butter croissant beside a cappuccino and a rose on blush linen",
    width: 1024,
    height: 1280,
  },
  {
    name: "Midnight Chocolate",
    line: "Four layers of dark ganache, sea salt and two forks.",
    price: 340,
    src: "/images/dessert-midnight-chocolate.jpg",
    alt: "Dark chocolate layer cake with sea salt and two forks",
    width: 1184,
    height: 880,
  },
  {
    name: "Warm Chicken Slider",
    line: "Brioche, herb aioli, and a reason to stay one more hour.",
    price: 340,
    src: "/images/snack-chicken-slider.jpg",
    alt: "Grilled chicken slider in a warm brioche bun",
    width: 1184,
    height: 880,
  },
];

/** How long each plate rests on the arch, in milliseconds. */
export const storySequenceInterval = 2800;

export const storySteps = [
  {
    icon: "roast" as const,
    title: "Slow-roasted",
    text: "Small batches, roasted in-house every week.",
  },
  {
    icon: "pour" as const,
    title: "Hand-poured",
    text: "Every cup finished by hand, never rushed.",
  },
  {
    icon: "two" as const,
    title: "Made for two",
    text: "Or one, or ten. Every table is a date.",
  },
];

/* -------------------------------------------------------------------------- */
/* Gallery — filter chips, photos and the ambience strip                      */
/* -------------------------------------------------------------------------- */
export type GalleryTag = "interior" | "coffee" | "dates" | "evenings";

export interface GalleryPhoto {
  src: string;
  alt: string;
  caption: string;
  /** which filter chip the photo belongs to */
  tag: GalleryTag;
  width: number;
  height: number;
}

export const galleryFilters: { id: GalleryTag | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "interior", label: "Interior" },
  { id: "coffee", label: "Coffee & Desserts" },
  { id: "dates", label: "Date Setups" },
  { id: "evenings", label: "Evenings" },
];

/**
 * To add a photo: drop the file into /public/images, then add an entry below.
 * To replace one: change `src` (and the alt text). Order controls the masonry.
 * Tall photos (portrait) look best in the 2-column phone layout.
 */
export const gallery: GalleryPhoto[] = [
  {
    src: "/images/gallery-salon.jpg",
    alt: "Velvet banquettes and arched mirrors inside the candlelit café",
    caption: "The salon",
    tag: "interior",
    width: 1024,
    height: 1280,
  },
  {
    src: "/images/combo-table-for-two.jpg",
    alt: "A candlelit corner table set for two with rose petals and menus",
    caption: "Candlelit corner",
    tag: "dates",
    width: 896,
    height: 1024,
  },
  {
    src: "/images/gallery-bar.jpg",
    alt: "Brass espresso machine with stacked cream cups and blush roses",
    caption: "Our golden espresso bar",
    tag: "interior",
    width: 1024,
    height: 1024,
  },
  {
    src: "/images/dessert-rose-cheesecake.jpg",
    alt: "Slice of rose and raspberry cheesecake with crushed pistachio",
    caption: "Rose & raspberry",
    tag: "coffee",
    width: 1184,
    height: 880,
  },
  {
    src: "/images/gallery-rainy-evening.jpg",
    alt: "Two cups on a window sill at dusk with rain on the street outside",
    caption: "Rainy evenings",
    tag: "evenings",
    width: 1024,
    height: 768,
  },
  {
    src: "/images/gallery-morning-ritual.jpg",
    alt: "Cappuccino, croissant, a note card and a rose on blush linen",
    caption: "Morning ritual",
    tag: "coffee",
    width: 1024,
    height: 1280,
  },
  {
    src: "/images/combo-solo-date.jpg",
    alt: "A single coffee and a book at a quiet window table",
    caption: "A date with myself",
    tag: "dates",
    width: 896,
    height: 1024,
  },
  {
    src: "/images/dessert-midnight-chocolate.jpg",
    alt: "Dark chocolate layer cake with sea salt and two forks",
    caption: "Midnight chocolate",
    tag: "coffee",
    width: 1184,
    height: 880,
  },
  {
    src: "/images/gallery-roast.jpg",
    alt: "Roasted coffee beans spilling from a brass scoop among rose petals",
    caption: "The weekly roast",
    tag: "coffee",
    width: 1024,
    height: 768,
  },
  {
    src: "/images/combo-gathering.jpg",
    alt: "A long table of friends sharing coffees and desserts",
    caption: "The whole table",
    tag: "dates",
    width: 896,
    height: 1024,
  },
  {
    src: "/images/menu-midnight-confession.jpg",
    alt: "Dark chocolate mocha in a warm cup under evening light",
    caption: "Midnight confession",
    tag: "evenings",
    width: 816,
    height: 816,
  },
  {
    src: "/images/menu-secret-admirer.jpg",
    alt: "Hazelnut cold brew over a single clear ice cube",
    caption: "Late, slow evenings",
    tag: "evenings",
    width: 816,
    height: 816,
  },
];

/** The slow auto-scrolling ambience row under the grid. */
export const ambienceStrip: StoryPhoto[] = [
  {
    src: "/images/menu-first-blush.jpg",
    alt: "Rose latte finished with dried petals",
    width: 816,
    height: 816,
  },
  {
    src: "/images/menu-golden-hour-flirt.jpg",
    alt: "Iced salted caramel latte in a tall glass",
    width: 816,
    height: 816,
  },
  {
    src: "/images/snack-truffle-fries.jpg",
    alt: "Truffle parmesan fries in a warm ceramic bowl",
    width: 1184,
    height: 880,
  },
  {
    src: "/images/menu-love-at-first-sip.jpg",
    alt: "Signature espresso with a golden crema",
    width: 816,
    height: 816,
  },
  {
    src: "/images/snack-tomato-bruschetta.jpg",
    alt: "Tomato basil bruschetta on charred sourdough",
    width: 1184,
    height: 880,
  },
  {
    src: "/images/menu-slow-dance.jpg",
    alt: "Vanilla bean cappuccino dusted with cinnamon",
    width: 816,
    height: 816,
  },
  {
    src: "/images/snack-chicken-slider.jpg",
    alt: "Grilled chicken slider in a warm brioche bun",
    width: 1184,
    height: 880,
  },
];
