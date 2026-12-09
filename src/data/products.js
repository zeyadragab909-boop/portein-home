import wheyImg from '../assets/products/whey-protein.png'
import creatineImg from '../assets/products/creatine.png'
import preWorkoutImg from '../assets/products/pre-workout.png'
import massGainerImg from '../assets/products/mass-gainer.png'
import aminoImg from '../assets/products/amino-bcaa.png'

export const categories = [
  {
    slug: 'protein',
    name: 'Protein',
    tagline: 'Build & recover',
    description:
      'Clean, fast-absorbing protein built to repair muscle and fuel your next session. No fillers, no shortcuts.',
    image: wheyImg,
  },
  {
    slug: 'creatine',
    name: 'Creatine',
    tagline: 'More strength',
    description:
      'Pure micronized creatine monohydrate. The most researched supplement in sports science, dosed right.',
    image: creatineImg,
  },
  {
    slug: 'pre-workout',
    name: 'Pre-Workout',
    tagline: 'More energy',
    description:
      'Clean stimulant energy and focus without the crash. Formulated for training that demands more.',
    image: preWorkoutImg,
  },
  {
    slug: 'amino',
    name: 'Amino',
    tagline: 'Better recovery',
    description:
      'Essential amino acids to reduce breakdown and speed recovery between sessions.',
    image: aminoImg,
  },
  {
    slug: 'mass-gainer',
    name: 'Mass Gainer',
    tagline: 'Build size',
    description:
      'Calorie-dense fuel for hard gainers. Quality carbs and protein in every scoop.',
    image: massGainerImg,
  },
]

export const products = [
  {
    slug: 'whey-protein',
    name: 'Whey Protein',
    subtitle: 'Protein',
    category: 'protein',
    price: 49.99,
    oldPrice: 69.99,
    rating: 4.8,
    reviewCount: 134,
    image: wheyImg,
    badge: 'Best Seller',
    flavors: ['Chocolate', 'Vanilla', 'Cookies & Cream', 'Strawberry'],
    sizes: ['1 lb', '2 lb', '5 lb'],
    description:
      'Whey Protein Isolate engineered for maximum absorption and faster recovery. 25g of protein per scoop, low sugar, great taste — pure nutrition with real results.',
    benefits: [
      'High-quality complete protein',
      'Supports lean muscle recovery',
      'Fast-absorbing isolate blend',
      'Low sugar, mixes clean',
    ],
    ingredients:
      'Whey Protein Isolate, Whey Protein Concentrate, Cocoa Powder, Natural & Artificial Flavors, Sunflower Lecithin, Salt, Sucralose.',
    nutrition: [
      { label: 'Calories', value: '120' },
      { label: 'Protein', value: '25g' },
      { label: 'Carbs', value: '3g' },
      { label: 'Fat', value: '1.5g' },
      { label: 'Sugar', value: '1g' },
    ],
  },
  {
    slug: 'creatine-monohydrate',
    name: 'Creatine Monohydrate',
    subtitle: 'Creatine',
    category: 'creatine',
    price: 29.99,
    oldPrice: 39.99,
    rating: 4.9,
    reviewCount: 98,
    image: creatineImg,
    badge: 'Top Rated',
    flavors: ['Unflavored'],
    sizes: ['300g', '500g', '1kg'],
    description:
      'Micronized Creatine Monohydrate for strength, power and lean muscle gains. The single most-studied supplement in sports nutrition — simple, effective, no loading required.',
    benefits: [
      'Increases strength & power output',
      'Supports lean muscle growth',
      'Improves high-intensity performance',
      '100% pure micronized creatine',
    ],
    ingredients: 'Micronized Creatine Monohydrate (100%).',
    nutrition: [
      { label: 'Calories', value: '0' },
      { label: 'Creatine', value: '5g' },
      { label: 'Carbs', value: '0g' },
      { label: 'Sugar', value: '0g' },
    ],
  },
  {
    slug: 'pre-workout',
    name: 'Pre-Workout',
    subtitle: 'Pre-Workout',
    category: 'pre-workout',
    price: 34.99,
    oldPrice: 44.99,
    rating: 4.7,
    reviewCount: 76,
    image: preWorkoutImg,
    badge: 'New',
    flavors: ['Blue Raspberry', 'Watermelon', 'Fruit Punch'],
    sizes: ['30 servings', '60 servings'],
    description:
      'Clean, dialed-in energy and focus for training that demands more. Explosive pumps, zero crash, built for serious sessions.',
    benefits: [
      'Explosive energy & focus',
      'Enhanced muscle pumps',
      'No crash formula',
      'Clinically dosed actives',
    ],
    ingredients:
      'L-Citrulline, Beta-Alanine, Caffeine Anhydrous, L-Tyrosine, Niacin, Natural & Artificial Flavors, Citric Acid, Sucralose.',
    nutrition: [
      { label: 'Calories', value: '5' },
      { label: 'Caffeine', value: '200mg' },
      { label: 'Citrulline', value: '6g' },
      { label: 'Beta-Alanine', value: '3.2g' },
    ],
  },
  {
    slug: 'mass-gainer',
    name: 'Mass Gainer',
    subtitle: 'Mass Gainer',
    category: 'mass-gainer',
    price: 44.99,
    oldPrice: 59.99,
    rating: 4.6,
    reviewCount: 62,
    image: massGainerImg,
    badge: null,
    flavors: ['Chocolate', 'Vanilla'],
    sizes: ['3 lb', '6 lb', '12 lb'],
    description:
      'Calorie-dense fuel built for hard gainers. Quality protein and complex carbs in every scoop, designed to help you build serious size.',
    benefits: [
      '1,250 calories per serving',
      '50g protein per scoop',
      'Supports muscle & weight gain',
      'Mixes smooth, tastes clean',
    ],
    ingredients:
      'Maltodextrin, Whey Protein Concentrate, Oat Flour, Cocoa Powder, Natural & Artificial Flavors, Medium Chain Triglycerides, Salt.',
    nutrition: [
      { label: 'Calories', value: '1250' },
      { label: 'Protein', value: '50g' },
      { label: 'Carbs', value: '235g' },
      { label: 'Fat', value: '8g' },
    ],
  },
  {
    slug: 'amino-bcaa',
    name: 'Amino BCAA',
    subtitle: 'Amino',
    category: 'amino',
    price: 27.99,
    oldPrice: null,
    rating: 4.7,
    reviewCount: 51,
    image: aminoImg,
    badge: null,
    flavors: ['Green Apple', 'Peach', 'Blue Raspberry'],
    sizes: ['30 servings', '60 servings'],
    description:
      'Essential aminos to reduce muscle breakdown and speed recovery between sessions, so you can train hard again sooner.',
    benefits: [
      'Reduces muscle breakdown',
      'Supports faster recovery',
      '2:1:1 BCAA ratio',
      'Zero sugar, refreshing taste',
    ],
    ingredients:
      'L-Leucine, L-Isoleucine, L-Valine, Citric Acid, Natural & Artificial Flavors, Sucralose, FD&C Colors.',
    nutrition: [
      { label: 'Calories', value: '5' },
      { label: 'BCAAs', value: '7g' },
      { label: 'Carbs', value: '0g' },
      { label: 'Sugar', value: '0g' },
    ],
  },
]

export const goals = [
  {
    slug: 'build-muscle',
    name: 'Build Muscle',
    tagline: 'Increase lean mass & size',
    description:
      'A stack built around consistent protein intake and enough fuel to grow — for lifters focused on adding quality size.',
    recommended: ['whey-protein', 'mass-gainer', 'creatine-monohydrate'],
  },
  {
    slug: 'gain-strength',
    name: 'Gain Strength',
    tagline: 'Push your limits',
    description:
      'Power output starts with what you take before you touch the bar. Built for lifters chasing new numbers.',
    recommended: ['creatine-monohydrate', 'pre-workout', 'whey-protein'],
  },
  {
    slug: 'recovery',
    name: 'Recovery',
    tagline: 'Repair & come back stronger',
    description:
      'Recovery is where the work actually pays off. Aminos and protein to reduce breakdown and get you back sooner.',
    recommended: ['amino-bcaa', 'whey-protein'],
  },
  {
    slug: 'daily-health',
    name: 'Daily Health',
    tagline: 'Fuel your everyday',
    description:
      'The fundamentals — consistent protein and hydration support for training and everyday performance.',
    recommended: ['whey-protein', 'amino-bcaa'],
  },
]

export function getProductBySlug(slug) {
  return products.find((p) => p.slug === slug)
}

export function getCategoryBySlug(slug) {
  return categories.find((c) => c.slug === slug)
}

export function getProductsByCategory(slug) {
  return products.filter((p) => p.category === slug)
}
