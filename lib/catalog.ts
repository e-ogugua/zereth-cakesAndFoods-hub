export type ProductPrice = {
  USD: number
  GBP: number
  NGN: number
}

export type CatalogProduct = {
  id: string
  name: string
  baker: string
  bakerId: string
  price: ProductPrice
  rating: number
  reviewCount: number
  image: string
  category: string
  preparationTime: string
  isCustomizable: boolean
  description: string
}

export type CatalogBaker = {
  id: string
  name: string
  businessName: string
  bio: string
  specialties: string[]
  yearsExperience?: number
  rating?: number
  totalReviews?: number
  isVerified: boolean
  deliveryZones: string[]
  avatar: string
  coverImage: string
  featured: boolean
}

export const products: CatalogProduct[] = [
  {
    id: "1",
    name: "Elegant Three-Tier Wedding Cake",
    baker: "Sarah's Sweet Creations",
    bakerId: "sarah-baker",
    price: { USD: 450, GBP: 350, NGN: 650000 },
    rating: 4.9,
    reviewCount: 127,
    image: "/optimized/elegant-wedding-cake-three-tier.webp",
    category: "Wedding Cakes",
    preparationTime: "72 hours",
    isCustomizable: true,
    description: "A stunning three-tier wedding cake with elegant floral decorations",
  },
  {
    id: "2",
    name: "Rainbow Unicorn Birthday Cake",
    baker: "Mike's Sweet Cakes",
    bakerId: "mike-sweetcakes",
    price: { USD: 85, GBP: 65, NGN: 120000 },
    rating: 4.7,
    reviewCount: 89,
    image: "/optimized/rainbow-unicorn-birthday-cake.webp",
    category: "Birthday Cakes",
    preparationTime: "24 hours",
    isCustomizable: true,
    description: "Magical unicorn cake for birthday celebrations",
  },
  {
    id: "3",
    name: "Gourmet Cupcake Dozen",
    baker: "Emma's Delightful Treats",
    bakerId: "emma-delights",
    price: { USD: 36, GBP: 28, NGN: 52000 },
    rating: 4.8,
    reviewCount: 156,
    image: "/optimized/gourmet-cupcakes-dozen-assorted.webp",
    category: "Cupcakes",
    preparationTime: "4 hours",
    isCustomizable: false,
    description: "Assorted gourmet cupcakes in various flavors",
  },
  {
    id: "4",
    name: "Chocolate Ganache Celebration Cake",
    baker: "Sarah's Sweet Creations",
    bakerId: "sarah-baker",
    price: { USD: 125, GBP: 95, NGN: 180000 },
    rating: 4.9,
    reviewCount: 203,
    image: "/optimized/chocolate-ganache-celebration-cake.webp",
    category: "Birthday Cakes",
    preparationTime: "48 hours",
    isCustomizable: true,
    description: "Rich chocolate ganache cake",
  },
  {
    id: "5",
    name: "Beautiful Custom Wedding Cake",
    baker: "Joshua's Masterpiece",
    bakerId: "joshua-masterpiece",
    price: { USD: 380, GBP: 290, NGN: 550000 },
    rating: 4.8,
    reviewCount: 94,
    image: "/optimized/beautiful-custom-wedding-cake-elegant-design.webp",
    category: "Wedding Cakes",
    preparationTime: "72 hours",
    isCustomizable: true,
    description: "Custom designed wedding cake with intricate details",
  },
  {
    id: "6",
    name: "Mother's Day Special Cake",
    baker: "Emma's Delightful Treats",
    bakerId: "emma-delights",
    price: { USD: 95, GBP: 75, NGN: 135000 },
    rating: 4.9,
    reviewCount: 167,
    image: "/optimized/mothers-cake.webp",
    category: "Birthday Cakes",
    preparationTime: "48 hours",
    isCustomizable: true,
    description: "Special cake for Mother's Day celebrations",
  },
  {
    id: "7",
    name: "Corporate Logo Cake",
    baker: "Mike's Sweet Cakes",
    bakerId: "mike-sweetcakes",
    price: { USD: 150, GBP: 115, NGN: 215000 },
    rating: 4.7,
    reviewCount: 78,
    image: "/optimized/corporate-logo-cake-professional.webp",
    category: "Corporate Events",
    preparationTime: "48 hours",
    isCustomizable: true,
    description: "Professional cake with company logo",
  },
  {
    id: "8",
    name: "Artisanal Pastries Selection",
    baker: "Sarah's Sweet Creations",
    bakerId: "sarah-baker",
    price: { USD: 45, GBP: 35, NGN: 65000 },
    rating: 4.6,
    reviewCount: 112,
    image: "/optimized/artisanal-pastries-fresh-baked.webp",
    category: "Pastries",
    preparationTime: "6 hours",
    isCustomizable: false,
    description: "Fresh baked artisanal pastries",
  },
  {
    id: "9",
    name: "Bento Cake Collection",
    baker: "Emma's Delightful Treats",
    bakerId: "emma-delights",
    price: { USD: 25, GBP: 20, NGN: 36000 },
    rating: 4.8,
    reviewCount: 89,
    image: "/optimized/birthday2.webp",
    category: "Bento Cakes",
    preparationTime: "12 hours",
    isCustomizable: true,
    description: "Adorable mini bento cakes",
  },
  {
    id: "10",
    name: "Savory Baked Goods Selection",
    baker: "Joshua's Masterpiece",
    bakerId: "joshua-masterpiece",
    price: { USD: 55, GBP: 42, NGN: 78000 },
    rating: 4.7,
    reviewCount: 134,
    image: "/optimized/savory-baked-goods-selection.webp",
    category: "Savory Items",
    preparationTime: "8 hours",
    isCustomizable: false,
    description: "Delicious savory baked goods",
  },
]

export const bakers: CatalogBaker[] = [
  {
    id: "sarah-baker",
    name: "Sarah Johnson",
    businessName: "Sarah's Sweet Creations",
    bio: "Passionate baker specializing in custom wedding cakes and elegant desserts. Every cake tells a story.",
    specialties: ["Wedding Cakes", "Custom Designs", "Fondant Work"],
    yearsExperience: 8,
    rating: 4.9,
    totalReviews: 127,
    isVerified: true,
    deliveryZones: ["Downtown", "Midtown", "Uptown"],
    avatar: "/baker-Joshua-potrait.png",
    coverImage: "/baker-sarah-workspace.jpg",
    featured: true,
  },
  {
    id: "mike-sweetcakes",
    name: "Mike Chen",
    businessName: "Mike's Sweet Cakes",
    bio: "Fun and creative baker bringing joy through colorful birthday cakes and themed designs.",
    specialties: ["Birthday Cakes", "Themed Cakes", "Character Cakes"],
    yearsExperience: 5,
    rating: 4.7,
    totalReviews: 89,
    isVerified: true,
    deliveryZones: ["Eastside", "Westside", "Central"],
    avatar: "/optimized/baker-mike-workspace.webp",
    coverImage: "/optimized/baker-mike-workspace.webp",
    featured: false,
  },
  {
    id: "emma-delights",
    name: "Emma Williams",
    businessName: "Emma's Delightful Treats",
    bio: "Artisanal baker focused on organic ingredients and beautiful presentation for all occasions.",
    specialties: ["Cupcakes", "Organic Baking", "Gluten-Free"],
    yearsExperience: 6,
    rating: 4.8,
    totalReviews: 156,
    isVerified: true,
    deliveryZones: ["Northside", "Downtown", "Suburbs"],
    avatar: "/optimized/baker-emma-workspace.webp",
    coverImage: "/optimized/baker-emma-workspace.webp",
    featured: true,
  },
  {
    id: "joshua-masterpiece",
    name: "Chukwuka Emmanuel Ogugua",
    businessName: "Joshua's Masterpiece",
    bio: "Founder and head baker of Zereth Cakes Hub in Enugu. Oversees bakery operations, custom cake design, and the quality of each order.",
    specialties: ["Custom Designs", "Wedding Cakes", "Savory Items"],
    isVerified: false,
    deliveryZones: ["Enugu"],
    avatar: "/optimized/josh.webp",
    coverImage: "/optimized/beautiful-custom-wedding-cake-elegant-design.webp",
    featured: true,
  },
]

export function getProduct(id: string) {
  return products.find((product) => product.id === id)
}

export function getBaker(slug: string) {
  return bakers.find((baker) => baker.id === slug)
}

export function getProductsByBaker(slug: string) {
  return products.filter((product) => product.bakerId === slug)
}

export function formatCatalogPrice(amount: number, currency: keyof ProductPrice) {
  const symbols: Record<keyof ProductPrice, string> = {
    USD: "$",
    GBP: "£",
    NGN: "₦",
  }
  const rounded = Math.round(amount).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")
  return `${symbols[currency]}${rounded}`
}
