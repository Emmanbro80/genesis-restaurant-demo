import hero from "./assets/images/genesis_hero_banner_1783071697798.jpg";
import jollof from "./assets/images/genesis_jollof_rice_1783071714859.jpg";
import chicken from "./assets/images/genesis_spicy_chicken_1783071727423.jpg";
import snacks from "./assets/images/genesis_snacks_platter_1783071742264.jpg";
import drinks from "./assets/images/genesis_chapman_drink_1783071760903.jpg";


export const RESTAURANT_INFO = {
  name: "Genesis Restaurant",
  tagline: "Experience the Authentic Taste of Nigeria",
  aboutShort: "Serving authentic Nigerian cuisine with love and passion in the heart of GRA, Port Harcourt.",
  aboutFull: "Genesis Restaurant was born from a love of authentic Nigerian food and a desire to share that passion with the people of Port Harcourt. Located in the prestigious GRA district, we serve dishes crafted from the freshest locally sourced ingredients.",
  address: "GRA, Port Harcourt, Rivers State, Nigeria",
  phone: "+234 901 859 8225",
  whatsapp: "+2349018598225",
  email: "gra.orders@genesisrestaurant.com",
  socials: {
    instagram: "https://instagram.com/genesisrestaurantph",
    instagramHandle: "@genesisrestaurantph",
    facebook: "https://facebook.com/genesisrestaurantph",
    facebookHandle: "Genesis Restaurant PH"
  },
  openingHours: [
    { days: "Mon - Sun", hours: "9:00 AM - 10:00 PM" }
  ],
  images: {
    hero: hero,
    jollof: jollof,
    chicken: chicken,
    snacks: snacks,
    drinks: drinks
  }
};

export const FEATURED_ITEMS = [
  {
    id: "featured-jollof",
    name: "Signature Jollof Rice",
    description: "Slow-cooked tomato-based rice cooked in rich aromatic spices, served with fried plantain.",
    price: 3500,
    category: "Rice",
    image: RESTAURANT_INFO.images.jollof,
    isPopular: true
  },
  {
    id: "featured-chicken",
    name: "Grilled Chicken Special",
    description: "Perfectly marinated whole chicken grilled to perfection with suya spices.",
    price: 5200,
    category: "Chicken",
    image: RESTAURANT_INFO.images.chicken,
    isPopular: true
  },
  {
    id: "featured-snacks",
    name: "Puff-Puff & Samosa Platter",
    description: "Golden fried puff-puff and crispy samosas with sweet chili dip.",
    price: 1800,
    category: "Snacks",
    image: RESTAURANT_INFO.images.snacks,
    isPopular: false
  },
  {
    id: "featured-zobo",
    name: "Freshly Squeezed Zobo",
    description: "Chilled hibiscus drink infused with ginger, cloves, and pineapple.",
    price: 800,
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&q=80&w=600",
    isPopular: true
  }
];

export const MENU_ITEMS = [
  // --- RICE CATEGORY ---
  {
    id: "rice-jollof",
    name: "Jollof Rice",
    description: "Smoky Nigerian jollof rice cooked in rich tomato base with aromatic spices.",
    price: 3500,
    category: "Rice",
    image: RESTAURANT_INFO.images.jollof,
    isPopular: true,
    spicyLevel: 1
  },
  {
    id: "rice-fried",
    name: "Fried Rice",
    description: "Fragrant rice stir-fried with rich vegetables, chicken strips, and liver cubes.",
    price: 3200,
    category: "Rice",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&q=80&w=600",
    isPopular: false,
    spicyLevel: 0
  },
  {
    id: "rice-coconut",
    name: "Coconut Rice",
    description: "Creamy coconut-infused rice served with spicy tomato stew.",
    price: 3800,
    category: "Rice",
    image: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&q=80&w=600",
    isPopular: false,
    spicyLevel: 0
  },
  {
    id: "rice-ofada",
    name: "Ofada Rice & Sauce",
    description: "Local brown rice served with the iconic spicy green pepper sauce.",
    price: 4500,
    category: "Rice",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&q=80&w=600",
    isPopular: true,
    spicyLevel: 3
  },

  // --- CHICKEN CATEGORY ---
  {
    id: "chicken-grilled",
    name: "Grilled Chicken",
    description: "Whole chicken marinated in suya spices and grilled to perfection.",
    price: 5200,
    category: "Chicken",
    image: RESTAURANT_INFO.images.chicken,
    isPopular: true,
    spicyLevel: 1
  },
  {
    id: "chicken-peppered",
    name: "Peppered Chicken",
    description: "Tender chicken in rich, spicy pepper sauce with local herbs.",
    price: 3500,
    category: "Chicken",
    image: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&q=80&w=600",
    isPopular: true,
    spicyLevel: 3
  },
  {
    id: "chicken-fried",
    name: "Fried Chicken",
    description: "Crispy seasoned fried chicken pieces, golden and juicy inside.",
    price: 3800,
    category: "Chicken",
    image: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&q=80&w=600",
    isPopular: false,
    spicyLevel: 0
  },
  {
    id: "chicken-wings",
    name: "Chicken Wings",
    description: "Spicy buffalo-style chicken wings with honey glaze or pepper dip.",
    price: 4000,
    category: "Chicken",
    image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&q=80&w=600",
    isPopular: false,
    spicyLevel: 2
  },

  // --- SNACKS CATEGORY ---
  {
    id: "snack-puffpuff",
    name: "Puff-Puff",
    description: "Soft, fluffy, deep-fried dough balls lightly sweetened.",
    price: 800,
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&q=80&w=600",
    isPopular: true,
    spicyLevel: 0
  },
  {
    id: "snack-meatpie",
    name: "Meat Pie",
    description: "Flaky baked pastry filled with minced meat, potatoes, and carrots.",
    price: 1200,
    category: "Snacks",
    image: RESTAURANT_INFO.images.snacks,
    isPopular: true,
    spicyLevel: 0
  },
  {
    id: "snack-springrolls",
    name: "Spring Rolls",
    description: "Crispy pastry rolls filled with shredded cabbage and chicken.",
    price: 1200,
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600",
    isPopular: false,
    spicyLevel: 0
  },
  {
    id: "snack-samosa",
    name: "Samosa Platter",
    description: "Crispy triangles packed with spicy minced meat or seasoned vegetables.",
    price: 1500,
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&q=80&w=600",
    isPopular: true,
    spicyLevel: 1
  },

  // --- DRINKS CATEGORY ---
  {
    id: "drink-zobo",
    name: "Zobo Drink",
    description: "Chilled hibiscus drink infused with ginger, cloves, and pineapple juice.",
    price: 800,
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&q=80&w=600",
    isPopular: true,
    spicyLevel: 0
  },
  {
    id: "drink-kunu",
    name: "Kunu",
    description: "Traditional sweet millet drink with aromatic ginger, served chilled.",
    price: 1000,
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1608885898957-a599fb15ec36?auto=format&fit=crop&q=80&w=600",
    isPopular: false,
    spicyLevel: 0
  },
  {
    id: "drink-juice",
    name: "Fresh Fruit Juice",
    description: "Freshly blended seasonal fruits including pineapple, orange, and watermelon.",
    price: 1000,
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&q=80&w=600",
    isPopular: false,
    spicyLevel: 0
  },
  {
    id: "drink-chapman",
    name: "Chapman",
    description: "Classic Nigerian mocktail with carbonated fruit soda, bitters, and cucumber.",
    price: 1200,
    category: "Drinks",
    image: RESTAURANT_INFO.images.drinks,
    isPopular: true,
    spicyLevel: 0
  }
];

export const LIMITED_TIME_DEALS = [
  {
    id: "deal-1",
    name: "Family Feast Combo",
    badge: "Today Only",
    badgeType: "best_value",
    originalPrice: 12500,
    price: 8999,
    savings: 3501,
    description: "2 large Jollof rice + 4 pieces Grilled Chicken + 2 Zobo drinks. Perfect for the whole family!",
    image: RESTAURANT_INFO.images.jollof
  },
  {
    id: "deal-2",
    name: "Lovers' Dinner Deal",
    badge: "Weekend Special",
    badgeType: "date_night",
    originalPrice: 9000,
    price: 6499,
    savings: 2501,
    description: "2 Pepper Soup + 2 Fried Rice with Chicken + 1 bottle of Premium juice. Perfect date night!",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "deal-3",
    name: "Office Lunch Special",
    badge: "Lunch Deal",
    badgeType: "quick_serve",
    originalPrice: 4200,
    price: 2999,
    savings: 1201,
    description: "1 portion of White Rice + Stew + 1 Protein of choice + 1 chilled juice. Mon-Fri 12PM-3PM.",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&q=80&w=600"
  }
];

export const TESTIMONIALS = [
  {
    id: "test-1",
    name: "Chioma Adeyemi",
    comment: "The jollof rice at Genesis is absolutely divine! I've been coming here for 3 years and it never disappoints. Best restaurant in GRA, Port Harcourt!",
    rating: 5,
    date: "June 2026",
    avatar: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "test-2",
    name: "Emeka Okafor",
    comment: "Genesis Restaurant has mastered the art of Nigerian cuisine. The grilled chicken melts in your mouth. Highly recommend to anyone visiting Port Harcourt.",
    rating: 5,
    date: "May 2026",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "test-3",
    name: "Adaeze Nwosu",
    comment: "We always order from Genesis for our office events. The food quality is consistent, delivery is on time, and the staff are incredibly friendly.",
    rating: 5,
    date: "April 2026",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150"
  }
];
