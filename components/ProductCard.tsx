'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Star, ShoppingBag, Loader2 } from 'lucide-react';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addItem, openCart, state } = useCart();
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (isAddingToCart) return;

    setIsAddingToCart(true);

    try {
      // Add the product with empty size and color (for jewelry store)
      await addItem(product, '', '', 1);
      openCart();
    } catch (error) {
      console.error('Error adding to cart:', error);
    } finally {
      setIsAddingToCart(false);
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={14}
        className={`${
          i < Math.floor(rating)
            ? 'text-yellow-400 fill-current'
            : i < rating
            ? 'text-yellow-400 fill-current opacity-50'
            : 'text-neutral-300'
        }`}
      />
    ));
  };

  return (
    <Link href={`/product/${product._id}`} className="product-card block group">
      <div className="relative overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          width={400}
          height={500}
          className="product-image"
          priority={false}
        />



        {/* Quick add to cart button */}
        <button
          onClick={handleAddToCart}
          disabled={isAddingToCart || state.isAddingToCart}
          className="absolute bottom-3 right-3 bg-white hover:bg-[#F4EDE4] hover:text-black text-neutral-900 p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 focus:outline-none focus:ring-2 focus:ring-brand-500 disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label="Add to cart"
        >
          {isAddingToCart || state.isAddingToCart ? (
            <Loader2 size={18} className="animate-spin" />
          ) : (
            <ShoppingBag size={18} />
          )}
        </button>
      </div>

      <div className="p-4">
        <h3 className="font-medium text-neutral-900 mb-1 line-clamp-2">
          {product.name}
        </h3>
        <div className="flex items-center space-x-2">
          <span className="text-lg font-semibold text-neutral-900">
            Rs {product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-neutral-500 line-through">
              Rs {product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>


      </div>
    </Link>
  );
};

export default ProductCard;
