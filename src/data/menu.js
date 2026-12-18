// Mock menu: 6 dishes, 2 per category. The restaurant has no server yet.

export const CATEGORIES = ["Plov", "Salads", "Drinks"];

/** @type {import("./types").MenuItem[]} */
export const menu = [
  {
    id: 1,
    name: "Plov",
    category: "Plov",
    description: "Beef, rice, carrot, chickpeas",
    priceUZS: 65000,
    prepMinutes: 60,
    image: null,
  },
  {
    id: 2,
    name: "Samsa",
    category: "Plov",
    description: "Baked pastry with beef and onion",
    priceUZS: 12000,
    prepMinutes: 40,
    image: null,
  },
  {
    id: 3,
    name: "Achichuk salad",
    category: "Salads",
    description: "Tomato, onion and fresh herbs",
    priceUZS: 25000,
    prepMinutes: 10,
    image: null,
  },
  {
    id: 4,
    name: "Fresh salad",
    category: "Salads",
    description: "Cucumber, tomato and lettuce",
    priceUZS: 30000,
    prepMinutes: 10,
    image: null,
  },
  {
    id: 5,
    name: "Green tea",
    category: "Drinks",
    description: "Hot tea in a teapot",
    priceUZS: 10000,
    prepMinutes: 5,
    image: null,
  },
  {
    id: 6,
    name: "Compot",
    category: "Drinks",
    description: "Cold dried fruit drink",
    priceUZS: 15000,
    prepMinutes: 5,
    image: null,
  },
];
