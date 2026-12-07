export type Product = {
  id: string
  name: string
  tagline: string
  image: string
  rating: number
  reviews: number
  mrp: number
  price: number
  weights: string[]
  bestseller?: boolean
}

export const products: Product[] = [
  {
    id: 'alphonso-mango',
    name: 'Alphonso Mango Pickle',
    tagline: 'Sun-ripened mangoes in cold-pressed mustard oil',
    image: '/product-mango.png',
    rating: 4.9,
    reviews: 1284,
    mrp: 499,
    price: 379,
    weights: ['250g', '500g', '1kg'],
    bestseller: true,
  },
  {
    id: 'andhra-lemon',
    name: 'Andhra Lemon Pickle',
    tagline: 'Tangy hand-cut lemons, aged for 21 days',
    image: '/product-lemon.png',
    rating: 4.8,
    reviews: 942,
    mrp: 449,
    price: 349,
    weights: ['250g', '500g', '1kg'],
    bestseller: true,
  },
  {
    id: 'guntur-chilli',
    name: 'Guntur Chilli Pickle',
    tagline: 'Bold Guntur chillies with roasted spices',
    image: '/product-chilli.png',
    rating: 4.7,
    reviews: 768,
    mrp: 469,
    price: 359,
    weights: ['250g', '500g', '1kg'],
    bestseller: true,
  },
  {
    id: 'garlic',
    name: 'Heritage Garlic Pickle',
    tagline: 'Whole garlic cloves slow-cured in spice oil',
    image: '/product-garlic.png',
    rating: 4.8,
    reviews: 611,
    mrp: 479,
    price: 369,
    weights: ['250g', '500g'],
    bestseller: true,
  },
  {
    id: 'mixed',
    name: 'Royal Mixed Pickle',
    tagline: 'A regal medley of five seasonal vegetables',
    image: '/product-mixed.png',
    rating: 4.9,
    reviews: 1032,
    mrp: 529,
    price: 399,
    weights: ['250g', '500g', '1kg'],
    bestseller: true,
  },
  {
    id: 'gongura',
    name: 'Gongura Pickle',
    tagline: 'Tangy sorrel leaves, a Telugu delicacy',
    image: '/product-gongura.png',
    rating: 4.8,
    reviews: 528,
    mrp: 499,
    price: 389,
    weights: ['250g', '500g'],
    bestseller: true,
  },
]

export const categories = [
  { name: 'Mango Pickle', short: 'Mango', image: '/cat-mango.png' },
  { name: 'Lemon Pickle', short: 'Lemon', image: '/cat-lemon.png' },
  { name: 'Chilli Pickle', short: 'Chilli', image: '/cat-chilli.png' },
  { name: 'Garlic Pickle', short: 'Garlic', image: '/cat-garlic.png' },
  { name: 'Mixed Pickle', short: 'Mixed', image: '/cat-mixed.png' },
]
