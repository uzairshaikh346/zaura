'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, ShoppingBag, Sparkles } from 'lucide-react';
import { useCart } from '@/context/CartContext';

const CartSidebar = () => {
  const { state, closeCart, removeItem, updateQuantity, getTotalPrice } = useCart();
  const { items, isOpen } = state;

  const total = getTotalPrice();
  const shipping = 0; // Free shipping for jewellery
  const finalTotal = total + shipping;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeCart}
          />

          {/* Sidebar */}
          <motion.div 
            className="fixed right-0 top-0 h-full w-full max-w-md bg-[#F4EDE4] shadow-2xl z-50"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          >
            <div className="flex flex-col h-full">
              {/* Header */}
              <motion.div 
                className="flex items-center justify-between p-6 border-b border-[#DCC6A5]/30 bg-white"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#DCC6A5]" />
                  <h2 
                    className="text-xl font-serif text-[#DCC6A5]"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                  >
                    Shopping Cart
                  </h2>
                </div>
                <motion.button
                  onClick={closeCart}
                  className="p-2 bg-[#DCC6A5]/10 hover:bg-[#DCC6A5] hover:text-white rounded-full transition-colors"
                  aria-label="Close cart"
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <X size={20} />
                </motion.button>
              </motion.div>

              {/* Cart Items */}
              <div className="flex-1 overflow-y-auto p-6">
                <AnimatePresence mode="wait">
                  {items.length === 0 ? (
                    <motion.div 
                      className="text-center py-12"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.3 }}
                    >
                      <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <ShoppingBag size={64} className="mx-auto text-[#DCC6A5]/30 mb-4" />
                      </motion.div>
                      <h3 
                        className="text-xl font-serif text-[#DCC6A5] mb-2"
                        style={{ fontFamily: 'Playfair Display, serif' }}
                      >
                        Your Cart is Empty
                      </h3>
                      <p className="text-[#4B4B4B] mb-6">Discover our exquisite jewellery collection</p>
                      <Link href="/shop" onClick={closeCart}>
                        <motion.button
                          className="bg-[#DCC6A5] hover:bg-[#d4ba92] text-white px-8 py-3 rounded-lg font-medium transition-colors"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          Continue Shopping
                        </motion.button>
                      </Link>
                    </motion.div>
                  ) : (
                    <motion.div 
                      className="space-y-4"
                      initial="hidden"
                      animate="visible"
                      variants={{
                        visible: {
                          transition: {
                            staggerChildren: 0.1
                          }
                        }
                      }}
                    >
                      {items.map((item, index) => (
                        <motion.div 
                          key={item.id} 
                          className="flex gap-4 p-4 bg-white rounded-lg border border-[#DCC6A5]/20 shadow-sm"
                          variants={{
                            hidden: { opacity: 0, x: 50 },
                            visible: { 
                              opacity: 1, 
                              x: 0,
                              transition: { duration: 0.3 }
                            }
                          }}
                          layout
                          initial={{ opacity: 0, x: 50 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -50 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <motion.div 
                            className="flex-shrink-0"
                            whileHover={{ scale: 1.05 }}
                          >
                            <Image
                              src={item.product.image}
                              alt={item.product.name}
                              width={80}
                              height={80}
                              className="w-20 h-20 object-cover rounded-md"
                            />
                          </motion.div>

                          <div className="flex-1 min-w-0">
                            <h3 className="font-medium text-[#000000] text-sm mb-1 line-clamp-2">
                              {item.product.name}
                            </h3>
                            {(item.selectedColor || item.selectedSize) && (
                              <p className="text-xs text-[#4B4B4B] mb-2">
                                {item.selectedColor && item.selectedColor} 
                                {item.selectedColor && item.selectedSize && ' • '} 
                                {item.selectedSize && item.selectedSize}
                              </p>
                            )}
                            <p className="font-semibold text-[#DCC6A5]">
                              Rs {item.product.price.toLocaleString('en-IN')}
                            </p>

                            {/* Quantity Controls */}
                            <div className="flex items-center gap-2 mt-3">
                              <motion.button
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="p-1.5 bg-[#DCC6A5]/10 hover:bg-[#DCC6A5] hover:text-white rounded transition-colors disabled:opacity-50"
                                disabled={item.quantity <= 1}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                              >
                                <Minus size={14} />
                              </motion.button>
                              <motion.span 
                                className="text-sm font-semibold w-8 text-center text-[#000000]"
                                key={item.quantity}
                                initial={{ scale: 1.3 }}
                                animate={{ scale: 1 }}
                              >
                                {item.quantity}
                              </motion.span>
                              <motion.button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="p-1.5 bg-[#DCC6A5]/10 hover:bg-[#DCC6A5] hover:text-white rounded transition-colors"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                              >
                                <Plus size={14} />
                              </motion.button>
                              <motion.button
                                onClick={() => removeItem(item.id)}
                                className="text-xs text-[#4B4B4B] hover:text-red-600 ml-auto transition-colors"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                              >
                                Remove
                              </motion.button>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Footer */}
              <AnimatePresence>
                {items.length > 0 && (
                  <motion.div 
                    className="border-t border-[#DCC6A5]/30 p-6 bg-white space-y-4"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 50 }}
                    transition={{ delay: 0.2 }}
                  >
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm text-[#4B4B4B]">
                        <span>Subtotal</span>
                        <span>Rs {total.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between text-sm text-[#4B4B4B]">
                        <span>Shipping</span>
                        <span className="text-green-600 font-medium">Free</span>
                      </div>
                      <motion.div 
                        className="flex justify-between font-semibold text-lg border-t border-[#DCC6A5]/30 pt-3 text-[#000000]"
                        initial={{ scale: 0.9 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 200 }}
                      >
                        <span>Total</span>
                        <span className="text-[#DCC6A5]">Rs {finalTotal.toLocaleString('en-IN')}</span>
                      </motion.div>
                    </div>

                    <div className="space-y-2">
                      <Link href="/checkout" onClick={closeCart}>
                        <motion.button
                          className="bg-[#DCC6A5] hover:bg-[#d4ba92] text-white w-full py-3 rounded-lg font-medium transition-colors"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          Proceed to Checkout
                        </motion.button>
                      </Link>
                      <Link href="/cart" onClick={closeCart}>
                        <motion.button
                          className="border-2 border-[#DCC6A5] text-[#DCC6A5] hover:bg-[#DCC6A5] hover:text-white w-full py-3 rounded-lg font-medium transition-colors"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          View Full Cart
                        </motion.button>
                      </Link>
                    </div>

                    <motion.div
                      className="flex items-center justify-center gap-2 text-xs text-[#4B4B4B] pt-2"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.4 }}
                    >
                      <svg className="w-4 h-4 text-[#DCC6A5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>Cash on Delivery Available</span>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartSidebar;