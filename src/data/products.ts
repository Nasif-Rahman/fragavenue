// src/data/products.ts

export type Product = {
  id: string
  title: string
  brand: string // REQUIRED: Brand name (e.g., Creed, Dior)
  category: string // REQUIRED: Fragrance type (e.g., Citrus, Woody, Niche)
  description: string
  price: number // Base starting price for the smallest decant (e.g., 3ml)
  regularPrice?: number // Optional retail price of the full bottle equivalent
  images: string[]
}

export const PRODUCTS: Product[] = [
  {
    id: "prod-001",
    title: "Aventus - Signature Decant",
    brand: "Creed",
    category: "Niche",
    description: `
      The iconic, woody and refreshing scent of success. Featuring notes of pineapple, birch, and musk. 
      Available in 3ml, 5ml, 10ml, and 20ml decants.
    `,
    price: 3500, // Starting price for 3ml
    regularPrice: 4500,
    images: ["/perfumes/aventus_main.jpg", "/perfumes/aventus_bottle.jpg"],
  },

  {
    id: "prod-002",
    title: "Sauvage Elixir",
    brand: "Dior",
    category: "Designer",
    description: `
      An ultra-concentrated version, featuring spicy notes of grapefruit, cinnamon, and patchouli. A sophisticated and powerful trail.
    `,
    price: 1800, // Starting price for 3ml
    regularPrice: 2500,
    images: ["/perfumes/sauvage_elixir.jpg", "/perfumes/sauvage_note.jpg"],
  },
  
  {
    id: "prod-003",
    title: "Tobacco Vanille",
    brand: "Tom Ford",
    category: "Gourmand",
    description: `
      An opulent, warm, and spicy fragrance reminiscent of an English gentleman's club. Dominated by tobacco leaf and vanilla.
    `,
    price: 2800, // Starting price for 3ml
    regularPrice: 3800,
    images: ["/perfumes/tobacco_vanille.jpg", "/perfumes/tomford_set.jpg"],
  },
]