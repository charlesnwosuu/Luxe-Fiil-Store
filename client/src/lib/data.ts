import heroLuxury from "@/assets/hero-luxury.png";
import productSantal from "@/assets/product-santal.png";
import productOud from "@/assets/product-oud.png";
import productFig from "@/assets/product-fig.png";

export const products = [
  {
    id: 1,
    name: "Santal Noir",
    price: 185,
    category: "Diffuser Oil",
    mood: "Sensual & Deep",
    notes: "Sandalwood, Amber, Leather",
    image: productSantal,
    bestseller: true,
    intensity: "High"
  },
  {
    id: 2,
    name: "Royal Oud",
    price: 210,
    category: "Reed Diffuser",
    mood: "Regal & Woody",
    notes: "Agarwood, Rose, Spices",
    image: productOud,
    bestseller: false,
    intensity: "Medium"
  },
  {
    id: 3,
    name: "Wild Fig",
    price: 145,
    category: "Room Spray",
    mood: "Fresh & Green",
    notes: "Fig Leaf, Coconut, Cedar",
    image: productFig,
    bestseller: true,
    intensity: "Medium"
  },
  {
    id: 4,
    name: "Golden Bergamot",
    price: 165,
    category: "Candle",
    mood: "Bright & Citrus",
    notes: "Bergamot, Neroli, Musk",
    image: productOud, // Reusing for mock
    bestseller: false,
    intensity: "Low"
  }
];

export const reviews = [
  {
    id: 1,
    author: "Elena R.",
    role: "Interior Designer",
    text: "The scent profile of Santal Noir is unlike anything I've experienced. It transformed my studio instantly.",
    rating: 5
  },
  {
    id: 2,
    author: "Marcus T.",
    role: "Hotelier",
    text: "We use Royal Oud in our lobby. Guests ask about it daily. Pure luxury.",
    rating: 5
  }
];
