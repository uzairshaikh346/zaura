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

