'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Plus, Minus, ShoppingBag, Trash2, Sparkles, Award, Shield } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function CartPage() {
  const { state, removeItem, updateQuantity, getTotalPrice, clearCart } = useCart();
  const { items } = state;

  const subtotal = getTotalPrice();
  const shipping = 0; // Free shipping for jewellery
  const total = subtotal + shipping;

  // Animation Variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" as const }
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
    hidden: { opacity: 0, scale: 0.9 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.4, ease: "easeOut" as const }
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#F4EDE4] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center"
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
          >
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <ShoppingBag size={80} className="mx-auto text-[#DCC6A5]/30 mb-6" />
            </motion.div>
            <h1 
              className="text-4xl font-serif text-[#DCC6A5] mb-4"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Your Cart is Empty
            </h1>
            <p className="text-lg text-[#4B4B4B] mb-8">
              Discover our exquisite jewellery collection and find your perfect piece
            </p>
            <Link href="/shop">
              <motion.button
                className="bg-[#DCC6A5] hover:bg-[#d4ba92] text-white px-8 py-4 rounded-lg font-medium transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Start Shopping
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
        {/* Header */}
        <motion.div 
          className="mb-8"
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
        >
          <Link
            href="/shop"
            className="inline-flex items-center space-x-2 text-[#4B4B4B] hover:text-[#DCC6A5] mb-4 transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Continue Shopping</span>
          </Link>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Sparkles className="w-8 h-8 text-[#DCC6A5]" />
              <h1 
                className="text-3xl sm:text-4xl font-serif text-[#DCC6A5]"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Shopping Cart
                <span className="text-xl text-[#4B4B4B] ml-2">
                  ({items.length} {items.length === 1 ? 'item' : 'items'})
                </span>
              </h1>
            </div>
            <motion.button
              onClick={clearCart}
              className="text-sm text-[#4B4B4B] hover:text-red-600 transition-colors flex items-center gap-2 px-4 py-2 border border-[#DCC6A5]/30 rounded-lg hover:border-red-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Trash2 size={16} />
              <span>Clear Cart</span>
            </motion.button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <motion.div 
            className="lg:col-span-2"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <div className="bg-white rounded-lg border border-[#DCC6A5]/20 overflow-hidden shadow-md">
              <div className="p-6 border-b border-[#DCC6A5]/20 bg-[#F4EDE4]/30">
                <h2 
                  className="text-xl font-serif text-[#000000]"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  Your Items
                </h2>
              </div>

              <AnimatePresence mode="popLayout">
                {items.map((item, index) => (
                  <motion.div 
                    key={item.id} 
                    className="p-6 border-b border-[#DCC6A5]/10 last:border-b-0"
                    variants={scaleIn}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -100, height: 0 }}
                    transition={{ delay: index * 0.1 }}
                    layout
                  >
                    <div className="flex gap-4">
                      <motion.div 
                        className="flex-shrink-0"
                        whileHover={{ scale: 1.05 }}
                      >
                        <Image
                          src={item.product.image}
                          alt={item.product.name}
                          width={120}
                          height={120}
                          className="w-24 h-24 sm:w-28 sm:h-28 object-cover rounded-lg border border-[#DCC6A5]/20"
                        />
                      </motion.div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <h3 className="font-medium text-[#000000] text-base sm:text-lg mb-1">
                              {item.product.name}
                            </h3>
                            {(item.selectedColor || item.selectedSize) && (
                              <p className="text-sm text-[#4B4B4B] mb-2">
                                {item.selectedColor && item.selectedColor}
                                {item.selectedColor && item.selectedSize && ' • '}
                                {item.selectedSize && item.selectedSize}
                              </p>
                            )}
                            <p className="font-semibold text-[#DCC6A5] text-lg">
                              ₹{item.product.price.toLocaleString('en-IN')}
                            </p>
                          </div>

                          <motion.button
                            onClick={() => removeItem(item.id)}
                            className="text-[#4B4B4B] hover:text-red-600 transition-colors p-2 hover:bg-red-50 rounded-lg"
                            aria-label="Remove item"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            <Trash2 size={18} />
                          </motion.button>
                        </div>

                        {/* Quantity Controls */}
                        <div className="flex items-center gap-4 mt-4 flex-wrap">
                          <span className="text-sm font-medium text-[#4B4B4B]">Quantity:</span>
                          <div className="flex items-center gap-2 border-2 border-[#DCC6A5]/30 rounded-lg overflow-hidden">
                            <motion.button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="p-2 bg-[#F4EDE4] hover:bg-[#DCC6A5] hover:text-white transition-colors disabled:opacity-50"
                              disabled={item.quantity <= 1}
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              <Minus size={16} />
                            </motion.button>
                            <motion.span 
                              className="text-sm font-semibold w-10 text-center text-[#000000]"
                              key={item.quantity}
                              initial={{ scale: 1.3 }}
                              animate={{ scale: 1 }}
                            >
                              {item.quantity}
                            </motion.span>
                            <motion.button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="p-2 bg-[#F4EDE4] hover:bg-[#DCC6A5] hover:text-white transition-colors"
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              <Plus size={16} />
                            </motion.button>
                          </div>
                          <span className="text-sm font-semibold text-[#000000]">
                            ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Order Summary */}
          <motion.div 
            className="lg:sticky lg:top-8 lg:h-fit"
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
          >
            <div className="bg-white p-6 rounded-lg border border-[#DCC6A5]/20 shadow-lg">
              <h2 
                className="text-2xl font-serif text-[#DCC6A5] mb-6"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Order Summary
              </h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-[#4B4B4B]">
                    Subtotal ({items.length} {items.length === 1 ? 'item' : 'items'})
                  </span>
                  <span className="font-medium text-[#000000]">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-[#4B4B4B]">Shipping</span>
                  <span className="font-medium text-green-600">Free</span>
                </div>

                <motion.div 
                  className="flex justify-between text-xl font-semibold text-[#000000] pt-4 border-t border-[#DCC6A5]/30"
                  initial={{ scale: 0.9 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                >
                  <span>Total</span>
                  <span className="text-[#DCC6A5]">₹{total.toLocaleString('en-IN')}</span>
                </motion.div>
              </div>

              <div className="space-y-3 mb-6">
                <Link href="/checkout">
                  <motion.button
                    className="bg-[#DCC6A5] hover:bg-[#d4ba92] text-white w-full py-4 rounded-lg font-medium transition-colors text-center"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Proceed to Checkout
                  </motion.button>
                </Link>

                <Link href="/shop">
                  <motion.button
                    className="border-2 border-[#DCC6A5] text-[#DCC6A5] hover:bg-[#DCC6A5] hover:text-white w-full py-4 rounded-lg font-medium transition-colors text-center"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Continue Shopping
                  </motion.button>
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="space-y-3 pt-6 border-t border-[#DCC6A5]/30">
                <div className="flex items-center gap-3 text-sm text-[#4B4B4B]">
                  <Shield className="w-5 h-5 text-[#DCC6A5] flex-shrink-0" />
                  <span>Certified & Authentic</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-[#4B4B4B]">
                  <svg className="w-5 h-5 text-[#DCC6A5] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Cash on Delivery</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-[#4B4B4B]">
                  <Award className="w-5 h-5 text-[#DCC6A5] flex-shrink-0" />
                  <span>Free Lifetime Maintenance</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}