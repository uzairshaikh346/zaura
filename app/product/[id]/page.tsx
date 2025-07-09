'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Star, Plus, Minus, ShoppingBag, Heart, Share2, ArrowLeft, Loader2 } from 'lucide-react';
import { Product } from '@/types';
import { getProductById } from '@/lib/sanity-queries';
import { useCart } from '@/context/CartContext';

export default function ProductDetail() {
  const params = useParams();
  const productId = params.id as string;
  
  const { addItem, openCart, state } = useCart();
  
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [errors, setErrors] = useState<{ size?: string; color?: string }>({});

  // Fetch product data from Sanity
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const productData = await getProductById(productId);
        setProduct(productData);
        
        // Set default selections
        if (productData) {
          setSelectedSize(productData.sizes[0] || '');
          setSelectedColor(productData.colors[0] || '');
        }
      } catch (error) {
        console.error('Error fetching product:', error);
      } finally {
        setLoading(false);
      }
    };

    if (productId) {
      fetchProduct();
    }
  }, [productId]);

  const validateSelections = () => {
    const newErrors: { size?: string; color?: string } = {};
    
    if (!selectedSize) {
      newErrors.size = 'Please select a size';
    }
    
    if (!selectedColor) {
      newErrors.color = 'Please select a color';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAddToCart = async () => {
    if (!validateSelections()) {
      return;
    }
    
    if (isAddingToCart) return;
    
    setIsAddingToCart(true);
    
    try {
      await addItem(product!, selectedSize, selectedColor, quantity);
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
        size={16}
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

  const getColorStyle = (color: string) => {
    const colorMap: { [key: string]: string } = {
      'black': '#000000',
      'white': '#ffffff',
      'ivory': '#fffff0',
      'cream': '#f5f5dc',
      'navy': '#1e3a8a',
      'grey': '#6b7280',
      'gray': '#6b7280',
      'brown': '#92400e',
      'burgundy': '#7c2d12',
      'pink': '#ec4899',
      'blush': '#ec4899',
      'gold': '#d97706',
      'silver': '#9ca3af',
      'rose gold': '#f59e0b',
      'camel': '#d2691e',
      'tan': '#d2691e',
      'forest green': '#166534',
    };
    
    return colorMap[color.toLowerCase()] || '#6b7280';
  };

  if (loading) {
    return (
      <div className="container-custom py-20 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-600 mx-auto mb-4"></div>
        <p className="text-neutral-600">Loading product...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container-custom py-20 text-center">
        <h1 className="text-2xl font-serif font-bold mb-4">Product Not Found</h1>
        <p className="text-neutral-600 mb-8">The product you&apos;re looking for doesn&apos;t exist.</p>
        <Link href="/products" className="btn-primary">
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="container-custom">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-sm text-neutral-600 mb-8">
          <Link href="/" className="hover:text-brand-600">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-brand-600">Products</Link>
          <span>/</span>
          <span className="text-neutral-900">{product.name}</span>
        </div>

        {/* Back Button */}
        <Link
          href="/products"
          className="inline-flex items-center space-x-2 text-neutral-600 hover:text-brand-600 mb-8 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Back to Products</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-square overflow-hidden rounded-lg bg-neutral-100">
              <Image
                src={product.images?.[selectedImage] || product.image}
                alt={product.name}
                width={600}
                height={600}
                className="w-full h-full object-cover"
                priority
              />
            </div>
            
            {product.images && product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square overflow-hidden rounded-lg border-2 transition-colors ${
                      selectedImage === index ? 'border-brand-600' : 'border-neutral-200'
                    }`}
                  >
                    <Image
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      width={150}
                      height={150}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-serif font-bold text-neutral-900 mb-2">
                {product.name}
              </h1>
              
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center space-x-1">
                  {renderStars(product.rating)}
                  <span className="text-sm text-neutral-600 ml-2">
                    ({product.reviewCount} reviews)
                  </span>
                </div>
              </div>

              <div className="flex items-center space-x-4 mb-6">
                <span className="text-3xl font-bold text-neutral-900">
                  ${product.price.toFixed(2)}
                </span>
                {product.originalPrice && (
                  <span className="text-xl text-neutral-500 line-through">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>
            </div>

            {/* Color Selection */}
            <div>
              <h3 className="text-lg font-semibold mb-3">Color</h3>
              <div className="flex items-center space-x-3">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => {
                      setSelectedColor(color);
                      setErrors(prev => ({ ...prev, color: undefined }));
                    }}
                    className={`w-8 h-8 rounded-full border-2 transition-all ${
                      selectedColor === color
                        ? 'border-brand-600 ring-2 ring-brand-200'
                        : 'border-neutral-300 hover:border-neutral-400'
                    }`}
                    style={{ backgroundColor: getColorStyle(color) }}
                    title={color}
                  />
                ))}
              </div>
              {selectedColor && (
                <p className="text-sm text-neutral-600 mt-2">Selected: {selectedColor}</p>
              )}
              {errors.color && (
                <p className="text-sm text-red-600 mt-1">{errors.color}</p>
              )}
            </div>

            {/* Size Selection */}
            <div>
              <h3 className="text-lg font-semibold mb-3">Size</h3>
              <div className="grid grid-cols-5 gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => {
                      setSelectedSize(size);
                      setErrors(prev => ({ ...prev, size: undefined }));
                    }}
                    className={`py-2 px-3 border rounded-md text-sm font-medium transition-colors ${
                      selectedSize === size
                        ? 'border-brand-600 bg-brand-50 text-brand-600'
                        : 'border-neutral-300 hover:border-neutral-400'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              {errors.size && (
                <p className="text-sm text-red-600 mt-1">{errors.size}</p>
              )}
            </div>

            {/* Quantity */}
            <div>
              <h3 className="text-lg font-semibold mb-3">Quantity</h3>
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 border border-neutral-300 rounded-md hover:bg-neutral-50"
                  disabled={quantity <= 1}
                >
                  <Minus size={16} />
                </button>
                <span className="text-lg font-medium w-12 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 border border-neutral-300 rounded-md hover:bg-neutral-50"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <div className="space-y-4">
              <button
                onClick={handleAddToCart}
                disabled={isAddingToCart || state.isAddingToCart || !selectedSize || !selectedColor}
                className="btn-primary w-full flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isAddingToCart || state.isAddingToCart ? (
                  <Loader2 size={20} className="animate-spin" />
                ) : (
                  <ShoppingBag size={20} />
                )}
                <span>
                  {isAddingToCart || state.isAddingToCart ? 'Adding to Cart...' : 'Add to Cart'}
                </span>
              </button>
              
              <div className="flex space-x-4">
                <button className="flex-1 btn-secondary flex items-center justify-center space-x-2">
                  <Heart size={18} />
                  <span>Add to Wishlist</span>
                </button>
                <button className="flex-1 btn-secondary flex items-center justify-center space-x-2">
                  <Share2 size={18} />
                  <span>Share</span>
                </button>
              </div>
            </div>

            {/* Product Features */}
            <div className="border-t border-neutral-200 pt-6">
              <h3 className="text-lg font-semibold mb-3">Key Features</h3>
              <ul className="space-y-2">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-center space-x-2 text-neutral-600">
                    <div className="w-1.5 h-1.5 bg-brand-600 rounded-full" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="mt-16">
          <div className="border-b border-neutral-200">
            <nav className="flex space-x-8">
              {['description', 'reviews'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab
                      ? 'border-brand-600 text-brand-600'
                      : 'border-transparent text-neutral-500 hover:text-neutral-700'
                  }`}
                >
                  {tab === 'description' ? 'Description' : `Reviews (${product.reviewCount || 0})`}
                </button>
              ))}
            </nav>
          </div>

          <div className="py-8">
            {activeTab === 'description' && (
              <div className="prose max-w-none">
                <p className="text-neutral-700 leading-relaxed">{product.description}</p>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-6">
                <p className="text-neutral-500">Reviews feature coming soon! This product has {product.reviewCount || 0} reviews.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}