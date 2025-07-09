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
      // Add with default selections (first available size and color)
      const defaultSize = product.sizes[0];
      const defaultColor = product.colors[0];
      
      await addItem(product, defaultSize, defaultColor, 1);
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
        
        {/* Sale badge */}
        {product.originalPrice && (
          <div className="absolute top-3 left-3 bg-brand-600 text-white text-xs font-medium px-2 py-1 rounded">
            SALE
          </div>
        )}

        {/* Quick add to cart button */}
        <button
          onClick={handleAddToCart}
          disabled={isAddingToCart || state.isAddingToCart}
          className="absolute bottom-3 right-3 bg-white hover:bg-brand-600 hover:text-white text-neutral-900 p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 focus:outline-none focus:ring-2 focus:ring-brand-500 disabled:opacity-50 disabled:cursor-not-allowed"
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
        
        <div className="flex items-center space-x-1 mb-2">
          {renderStars(product.rating)}
          <span className="text-xs text-neutral-500 ml-1">
            ({product.reviewCount})
          </span>
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-lg font-semibold text-neutral-900">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-neutral-500 line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        {/* Color options preview */}
        {product.colors.length > 1 && (
          <div className="flex items-center space-x-1 mt-2">
            {product.colors.slice(0, 4).map((color, index) => (
              <div
                key={index}
                className="w-4 h-4 rounded-full border border-neutral-300"
                style={{
                  backgroundColor: color.toLowerCase() === 'black' ? '#000' :
                                 color.toLowerCase() === 'white' || color.toLowerCase() === 'ivory' || color.toLowerCase() === 'cream' ? '#fff' :
                                 color.toLowerCase() === 'navy' ? '#1e3a8a' :
                                 color.toLowerCase() === 'grey' || color.toLowerCase() === 'gray' ? '#6b7280' :
                                 color.toLowerCase() === 'brown' ? '#92400e' :
                                 color.toLowerCase() === 'burgundy' ? '#7c2d12' :
                                 color.toLowerCase() === 'pink' || color.toLowerCase() === 'blush' ? '#ec4899' :
                                 color.toLowerCase() === 'gold' ? '#d97706' :
                                 color.toLowerCase() === 'silver' ? '#9ca3af' :
                                 color.toLowerCase() === 'rose gold' ? '#f59e0b' :
                                 color.toLowerCase() === 'camel' || color.toLowerCase() === 'tan' ? '#d2691e' :
                                 color.toLowerCase() === 'forest green' ? '#166534' :
                                 '#6b7280'
                }}
                title={color}
              />
            ))}
            {product.colors.length > 4 && (
              <span className="text-xs text-neutral-500">
                +{product.colors.length - 4}
              </span>
            )}
          </div>
        )}
      </div>
    </Link>
  );
};

export default ProductCard;