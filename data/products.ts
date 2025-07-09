import { Product, Review } from '@/types';

// lib/queries.ts
export const getAllProductsQuery = `*[_type == "product"]{
  _id,
  name,
  slug,
  price,
  originalPrice,
  "image": image.asset->url,
  "images": images[].asset->url,
  category,
  description,
  features,
  sizes,
  colors,
  rating,
  reviewCount,
  inStock
}`;


export const products: Product[] = [
  {
    _id: '1',
    name: 'Elegant Silk Blouse',
    price: 129.99,
    originalPrice: 159.99,
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500&h=600&fit=crop',
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500&h=600&fit=crop',
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500&h=600&fit=crop',
    ],
    category: 'Tops',
    description: 'A luxurious silk blouse perfect for both professional and casual settings. Made from 100% mulberry silk with a relaxed fit and elegant drape.',
    features: [
      '100% Mulberry Silk',
      'Relaxed Fit',
      'Button-up Front',
      'Long Sleeves',
      'Machine Washable'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Ivory', 'Black', 'Navy', 'Blush'],
    rating: 4.8,
    reviewCount: 124,
    inStock: true,
  },
  {
    _id: '2',
    name: 'Classic Wool Coat',
    price: 299.99,
    image: 'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=500&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=500&h=600&fit=crop',
      'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=500&h=600&fit=crop',
    ],
    category: 'Outerwear',
    description: 'A timeless wool coat that combines warmth with sophisticated style. Perfect for the colder months.',
    features: [
      '80% Wool, 20% Polyester',
      'Double-breasted Design',
      'Lined Interior',
      'Side Pockets',
      'Dry Clean Only'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Camel', 'Black', 'Grey'],
    rating: 4.6,
    reviewCount: 89,
    inStock: true,
  },
  {
    _id: '3',
    name: 'Designer Handbag',
    price: 189.99,
    originalPrice: 229.99,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=600&fit=crop',
    ],
    category: 'Accessories',
    description: 'A sophisticated leather handbag with modern design elements. Features multiple compartments for organization.',
    features: [
      'Genuine Leather',
      'Multiple Compartments',
      'Adjustable Strap',
      'Gold Hardware',
      'Dust Bag Included'
    ],
    sizes: ['One Size'],
    colors: ['Black', 'Brown', 'Burgundy'],
    rating: 4.9,
    reviewCount: 156,
    inStock: true,
  },
  {
    _id: '4',
    name: 'Cashmere Sweater',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=500&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=500&h=600&fit=crop',
    ],
    category: 'Knitwear',
    description: 'Ultra-soft cashmere sweater with a classic crew neck design. Perfect for layering or wearing alone.',
    features: [
      '100% Cashmere',
      'Crew Neck',
      'Ribbed Cuffs and Hem',
      'Relaxed Fit',
      'Hand Wash Only'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Cream', 'Grey', 'Navy', 'Pink'],
    rating: 4.7,
    reviewCount: 203,
    inStock: true,
  },
  {
    _id: '5',
    name: 'Midi Dress',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&h=600&fit=crop',
    ],
    category: 'Dresses',
    description: 'An elegant midi dress with a flattering A-line silhouette. Perfect for both day and evening occasions.',
    features: [
      'A-line Silhouette',
      'Midi Length',
      'Side Zip Closure',
      '3/4 Sleeves',
      'Machine Washable'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Black', 'Navy', 'Burgundy', 'Forest Green'],
    rating: 4.5,
    reviewCount: 78,
    inStock: true,
  },
  {
    _id: '6',
    name: 'Leather Boots',
    price: 249.99,
    image: 'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=500&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=500&h=600&fit=crop',
    ],
    category: 'Shoes',
    description: 'Premium leather ankle boots with a comfortable heel. Versatile enough for any occasion.',
    features: [
      'Genuine Leather Upper',
      '2-inch Heel',
      'Side Zip Closure',
      'Cushioned Insole',
      'Rubber Sole'
    ],
    sizes: ['6', '6.5', '7', '7.5', '8', '8.5', '9', '9.5', '10'],
    colors: ['Black', 'Brown', 'Tan'],
    rating: 4.4,
    reviewCount: 92,
    inStock: true,
  },
  {
    _id: '7',
    name: 'Statement Necklace',
    price: 79.99,
    originalPrice: 99.99,
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500&h=600&fit=crop',
    ],
    category: 'Jewelry',
    description: 'A bold statement necklace that adds glamour to any outfit. Features hand-set crystals.',
    features: [
      'Hand-set Crystals',
      'Gold-plated Chain',
      'Adjustable Length',
      'Lobster Clasp',
      'Gift Box Included'
    ],
    sizes: ['One Size'],
    colors: ['Gold', 'Silver', 'Rose Gold'],
    rating: 4.6,
    reviewCount: 67,
    inStock: true,
  },
  {
    _id: '8',
    name: 'Tailored Blazer',
    price: 219.99,
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500&h=600&fit=crop',
    ],
    category: 'Blazers',
    description: 'A perfectly tailored blazer that transitions seamlessly from office to evening. Classic and versatile.',
    features: [
      'Tailored Fit',
      'Single Button Closure',
      'Notched Lapels',
      'Functional Pockets',
      'Dry Clean Only'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Black', 'Navy', 'Grey', 'Cream'],
    rating: 4.8,
    reviewCount: 134,
    inStock: true,
  },
];

export const reviews: Review[] = [
  {
    id: '1',
    productId: '1',
    userName: 'Sarah M.',
    rating: 5,
    comment: 'Absolutely love this blouse! The silk is so soft and the fit is perfect. Great quality.',
    date: '2024-01-15',
  },
  {
    id: '2',
    productId: '1',
    userName: 'Emma K.',
    rating: 4,
    comment: 'Beautiful blouse, runs a bit large so consider sizing down.',
    date: '2024-01-10',
  },
  {
    id: '3',
    productId: '2',
    userName: 'Jessica L.',
    rating: 5,
    comment: 'This coat is everything! So warm and stylish. Worth every penny.',
    date: '2024-01-08',
  },
  {
    id: '4',
    productId: '3',
    userName: 'Amanda R.',
    rating: 5,
    comment: 'Perfect size and so many compartments. The leather quality is excellent.',
    date: '2024-01-05',
  },
];