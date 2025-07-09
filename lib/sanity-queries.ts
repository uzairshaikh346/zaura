import { client } from '@/sanity/lib/client';
import { urlFor } from '@/sanity/lib/image';
import { Product } from '@/types';

// Query to get all products
export const getAllProducts = async (): Promise<Product[]> => {
  const query = `*[_type == "product"]{
    _id,
    name,
    price,
    originalPrice,
    image,
    images,
    category,
    description,
    features,
    sizes,
    colors,
    rating,
    reviewCount,
    inStock
  }`;

  try {
    const products = await client.fetch(query);
    
    // Transform image URLs
    return products.map((product: any) => ({
      ...product,
      image: product.image ? urlFor(product.image).url() : '',
      images: product.images ? product.images.map((img: any) => urlFor(img).url()) : []
    }));
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
};

// Query to get a single product by ID
export const getProductById = async (productId: string): Promise<Product | null> => {
  const query = `*[_type == "product" && _id == $productId][0]{
    _id,
    name,
    price,
    originalPrice,
    image,
    images,
    category,
    description,
    features,
    sizes,
    colors,
    rating,
    reviewCount,
    inStock
  }`;

  try {
    const product = await client.fetch(query, { productId });
    
    if (!product) return null;
    
    // Transform image URLs
    return {
      ...product,
      image: product.image ? urlFor(product.image).url() : '',
      images: product.images ? product.images.map((img: any) => urlFor(img).url()) : []
    };
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
};

// Query to get products by category
export const getProductsByCategory = async (category: string): Promise<Product[]> => {
  const query = `*[_type == "product" && category == $category]{
    _id,
    name,
    price,
    originalPrice,
    image,
    images,
    category,
    description,
    features,
    sizes,
    colors,
    rating,
    reviewCount,
    inStock
  }`;

  try {
    const products = await client.fetch(query, { category });
    
    // Transform image URLs
    return products.map((product: any) => ({
      ...product,
      image: product.image ? urlFor(product.image).url() : '',
      images: product.images ? product.images.map((img: any) => urlFor(img).url()) : []
    }));
  } catch (error) {
    console.error('Error fetching products by category:', error);
    return [];
  }
};

// Query to search products by name
export const searchProducts = async (searchTerm: string): Promise<Product[]> => {
  const query = `*[_type == "product" && name match $searchTerm]{
    _id,
    name,
    price,
    originalPrice,
    image,
    images,
    category,
    description,
    features,
    sizes,
    colors,
    rating,
    reviewCount,
    inStock
  }`;

  try {
    const products = await client.fetch(query, { searchTerm: `*${searchTerm}*` });
    
    // Transform image URLs
    return products.map((product: any) => ({
      ...product,
      image: product.image ? urlFor(product.image).url() : '',
      images: product.images ? product.images.map((img: any) => urlFor(img).url()) : []
    }));
  } catch (error) {
    console.error('Error searching products:', error);
    return [];
  }
};