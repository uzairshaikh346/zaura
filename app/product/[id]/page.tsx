'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Plus, Minus, ShoppingBag, Heart, Share2, ArrowLeft, Loader2, Check, Award, Shield, Sparkles } from 'lucide-react';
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
  const [quantity, setQuantity] = useState(1);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Fetch product data from Sanity
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const productData = await getProductById(productId);
        setProduct(productData);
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

  const handleAddToCart = async () => {
    if (isAddingToCart) return;

    setIsAddingToCart(true);

    try {
      await addItem(product!, '', '', quantity);
      setShowSuccess(true);
      setTimeout(() => {
        openCart();
        setShowSuccess(false);
      }, 1000);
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
            ? 'text-[#DCC6A5] fill-current'
            : i < rating
            ? 'text-[#DCC6A5] fill-current opacity-50'
            : 'text-[#DCC6A5]/30'
        }`}
      />
    ));
  };

  // Animation Variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] as const }
    }
  };

  const fadeInLeft = {
    hidden: { opacity: 0, x: -40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] as const }
    }
  };

  const fadeInRight = {
    hidden: { opacity: 0, x: 40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] as const }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const scaleIn = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] as const }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F4EDE4] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-center">
            <motion.div 
              className="w-16 h-16 border-4 border-[#DCC6A5] border-t-transparent rounded-full mb-4"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
            <p className="text-[#4B4B4B]">Loading product...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[#F4EDE4] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 
              className="text-3xl font-serif text-[#DCC6A5] mb-4"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Product Not Found
            </h1>
            <p className="text-[#4B4B4B] mb-8">The product you&apos;re looking for doesn&apos;t exist.</p>
            <Link href="/shop">
              <motion.button 
                className="bg-[#DCC6A5] hover:bg-[#d4ba92] text-white px-8 py-3 rounded-lg font-medium transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Back to Shop
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4EDE4] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <motion.div 
          className="flex items-center space-x-2 text-sm text-[#4B4B4B] mb-6"
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
        >
          <Link href="/" className="hover:text-[#DCC6A5] transition-colors">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-[#DCC6A5] transition-colors">Shop</Link>
          <span>/</span>
          <span className="text-[#000000]">{product.name}</span>
        </motion.div>

        {/* Back Button */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
        >
          <Link
            href="/shop"
            className="inline-flex items-center space-x-2 text-[#4B4B4B] hover:text-[#DCC6A5] mb-8 transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Back to Shop</span>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <motion.div 
            className="space-y-4"
            initial="hidden"
            animate="visible"
            variants={fadeInLeft}
          >
            <motion.div 
              className="aspect-square overflow-hidden rounded-lg bg-white border border-[#DCC6A5]/20 shadow-lg"
              layoutId="productImage"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedImage}
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full"
                >
                  <Image
                    src={product.images?.[selectedImage] || product.image}
                    alt={product.name}
                    width={600}
                    height={600}
                    className="w-full h-full object-cover"
                    priority
                  />
                </motion.div>
              </AnimatePresence>
            </motion.div>

            {product.images && product.images.length > 1 && (
              <motion.div 
                className="grid grid-cols-4 gap-4"
                variants={staggerContainer}
              >
                {product.images.map((image, index) => (
                  <motion.button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square overflow-hidden rounded-lg border-2 transition-all duration-300 ${
                      selectedImage === index 
                        ? 'border-[#DCC6A5] shadow-md' 
                        : 'border-[#DCC6A5]/20 hover:border-[#DCC6A5]/50'
                    }`}
                    variants={scaleIn}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Image
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      width={150}
                      height={150}
                      className="w-full h-full object-cover"
                    />
                  </motion.button>
                ))}
              </motion.div>
            )}
          </motion.div>

          {/* Product Info */}
          <motion.div 
            className="space-y-6"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div variants={fadeInRight}>
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-5 h-5 text-[#DCC6A5]" />
                <span className="text-[#DCC6A5] text-sm font-medium">{product.category}</span>
              </div>
              <h1 
                className="text-3xl sm:text-4xl font-serif text-[#DCC6A5] mb-4"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                {product.name}
              </h1>

              <div className="flex items-center space-x-4 mb-4">
                <span className="text-3xl font-bold text-[#000000]">
                  Rs {product.price.toLocaleString('en-IN')}
                </span>
                {product.originalPrice && (
                  <span className="text-xl text-[#4B4B4B] line-through">
                    Rs {product.originalPrice.toLocaleString('en-IN')}
                  </span>
                )}
              </div>

            
            </motion.div>

            <motion.div 
              className="border-t border-b border-[#DCC6A5]/20 py-6"
              variants={fadeInRight}
            >
              <h3 className="text-lg font-semibold text-[#000000] mb-3">Description</h3>
              <p className="text-[#4B4B4B] leading-relaxed">
                {product.description || "A beautiful piece of jewellery crafted with precision and care. Made from premium materials to ensure lasting beauty and elegance."}
              </p>
            </motion.div>

            {/* Quantity */}
            <motion.div variants={fadeInRight}>
              <h3 className="text-lg font-semibold text-[#000000] mb-3">Quantity</h3>
              <div className="flex items-center space-x-3">
                <motion.button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 border-2 border-[#DCC6A5]/30 rounded-lg hover:bg-[#DCC6A5]/10 transition-colors disabled:opacity-50"
                  disabled={quantity <= 1}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Minus size={18} className="text-[#DCC6A5]" />
                </motion.button>
                <span className="text-xl font-semibold text-[#000000] w-16 text-center">{quantity}</span>
                <motion.button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-3 border-2 border-[#DCC6A5]/30 rounded-lg hover:bg-[#DCC6A5]/10 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Plus size={18} className="text-[#DCC6A5]" />
                </motion.button>
              </div>
            </motion.div>

            {/* Add to Cart */}
            <motion.div 
              className="space-y-4"
              variants={fadeInRight}
            >
              <motion.button
                onClick={handleAddToCart}
                className="bg-[#DCC6A5] hover:bg-[#d4ba92] text-white w-full py-4 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                disabled={isAddingToCart || state.isAddingToCart}
                whileHover={{ scale: isAddingToCart ? 1 : 1.02 }}
                whileTap={{ scale: isAddingToCart ? 1 : 0.98 }}
              >
                {showSuccess ? (
                  <>
                    <Check size={20} />
                    <span>Added to Cart!</span>
                  </>
                ) : isAddingToCart || state.isAddingToCart ? (
                  <>
                    <Loader2 size={20} className="animate-spin" />
                    <span>Adding to Cart...</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag size={20} />
                    <span>Add to Cart</span>
                  </>
                )}
              </motion.button>

            </motion.div>

            {/* Trust Badges */}
            <motion.div 
              className="bg-white border border-[#DCC6A5]/20 rounded-lg p-6 space-y-4"
              variants={fadeInRight}
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-[#DCC6A5]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Shield className="w-5 h-5 text-[#DCC6A5]" />
                </div>
                <div>
                  <h4 className="font-semibold text-[#000000] mb-1">Certified Authentic</h4>
                  <p className="text-sm text-[#4B4B4B]">Comes with authenticity certificate</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-[#DCC6A5]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Award className="w-5 h-5 text-[#DCC6A5]" />
                </div>
                <div>
                  <h4 className="font-semibold text-[#000000] mb-1">Premium Quality</h4>
                  <p className="text-sm text-[#4B4B4B]">Crafted with finest materials</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-[#DCC6A5]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-[#DCC6A5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-[#000000] mb-1">Cash on Delivery</h4>
                  <p className="text-sm text-[#4B4B4B]">Pay when you receive</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}