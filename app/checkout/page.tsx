'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Lock, Sparkles, Shield, Check, Loader2 } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function CheckoutPage() {
  const router = useRouter();
  const { state, getTotalPrice, clearCart } = useCart();
  const { items } = state;

  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'Pakistan',
    phone: '',
  });

  const [isFormValid, setIsFormValid] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const subtotal = getTotalPrice();
  const shipping = 0; // Free shipping
  const total = subtotal + shipping;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Check if form is valid
  useEffect(() => {
    const requiredFields = ['email', 'firstName', 'lastName', 'address', 'city', 'state', 'zipCode', 'phone'];
    const isValid = requiredFields.every(field => formData[field as keyof typeof formData].trim() !== '');
    setIsFormValid(isValid);
  }, [formData]);

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isFormValid || isSubmitting) return;

    setIsSubmitting(true);

    try {
      // Create order in Sanity
      const orderData = {
        customer: {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          address: {
            street: formData.address,
            city: formData.city,
            state: formData.state,
            zipCode: formData.zipCode,
            country: formData.country
          }
        },
        items: items.map(item => ({
          productId: item.product._id,
          productName: item.product.name,
          quantity: item.quantity,
          price: item.product.price,
          image: item.product.image
        })),
        subtotal: subtotal,
        shipping: shipping,
        total: total,
        paymentMethod: 'Cash on Delivery',
        status: 'Pending'
      };

      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      });

      const data = await response.json();
      
      if (data.success) {
        setOrderPlaced(true);
        clearCart();
        
        // Redirect to success page after 2 seconds
        setTimeout(() => {
          router.push(`/checkout/success?orderId=${data.orderId}`);
        }, 2000);
      } else {
        alert('Failed to place order. Please try again.');
        setIsSubmitting(false);
      }
    } catch (error) {
      console.error('Error placing order:', error);
      alert('An error occurred. Please try again.');
      setIsSubmitting(false);
    }
  };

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

  if (items.length === 0 && !orderPlaced) {
    return (
      <div className="min-h-screen bg-[#F4EDE4] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center"
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
          >
            <h1 
              className="text-4xl font-serif text-[#DCC6A5] mb-4"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Your Cart is Empty
            </h1>
            <p className="text-lg text-[#4B4B4B] mb-8">
              Add some items to your cart before checking out
            </p>
            <Link href="/shop">
              <motion.button
                className="bg-[#DCC6A5] hover:bg-[#d4ba92] text-white px-8 py-4 rounded-lg font-medium transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Continue Shopping
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </div>
    );
  }

  // Success Animation
  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-[#F4EDE4] flex items-center justify-center py-16">
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          >
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-12 h-12 text-green-600" />
            </div>
          </motion.div>
          <h2 
            className="text-3xl font-serif text-[#DCC6A5] mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Order Placed Successfully!
          </h2>
          <p className="text-[#4B4B4B]">Redirecting to order confirmation...</p>
        </motion.div>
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
            href="/cart"
            className="inline-flex items-center space-x-2 text-[#4B4B4B] hover:text-[#DCC6A5] mb-4 transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Back to Cart</span>
          </Link>
          
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="w-8 h-8 text-[#DCC6A5]" />
            <h1 
              className="text-3xl sm:text-4xl font-serif text-[#DCC6A5]"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Checkout
            </h1>
          </div>
          <div className="flex items-center space-x-2 text-sm text-[#4B4B4B]">
            <Lock size={16} className="text-[#DCC6A5]" />
            <span>Secure checkout with Cash on Delivery</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Checkout Form */}
          <motion.div 
            className="space-y-6"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <form onSubmit={handlePlaceOrder} className="space-y-6">
              {/* Contact Information */}
              <motion.div 
                className="bg-white p-6 rounded-lg border border-[#DCC6A5]/20 shadow-sm"
                variants={fadeInUp}
              >
                <h2 
                  className="text-xl font-serif text-[#DCC6A5] mb-4"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  Contact Information
                </h2>
                <div className="space-y-4">
                  <input
                    type="email"
                    name="email"
                    placeholder="Email address *"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-[#DCC6A5]/30 rounded-lg focus:outline-none focus:border-[#DCC6A5] transition-colors"
                    required
                  />
                </div>
              </motion.div>

              {/* Shipping Address */}
              <motion.div 
                className="bg-white p-6 rounded-lg border border-[#DCC6A5]/20 shadow-sm"
                variants={fadeInUp}
              >
                <h2 
                  className="text-xl font-serif text-[#DCC6A5] mb-4"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  Shipping Address
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="firstName"
                    placeholder="First name *"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-[#DCC6A5]/30 rounded-lg focus:outline-none focus:border-[#DCC6A5] transition-colors"
                    required
                  />
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Last name *"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-[#DCC6A5]/30 rounded-lg focus:outline-none focus:border-[#DCC6A5] transition-colors"
                    required
                  />
                  <div className="md:col-span-2">
                    <input
                      type="text"
                      name="address"
                      placeholder="Street Address *"
                      value={formData.address}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-[#DCC6A5]/30 rounded-lg focus:outline-none focus:border-[#DCC6A5] transition-colors"
                      required
                    />
                  </div>
                  <input
                    type="text"
                    name="city"
                    placeholder="City *"
                    value={formData.city}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-[#DCC6A5]/30 rounded-lg focus:outline-none focus:border-[#DCC6A5] transition-colors"
                    required
                  />
                  <input
                    type="text"
                    name="state"
                    placeholder="State/Province *"
                    value={formData.state}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-[#DCC6A5]/30 rounded-lg focus:outline-none focus:border-[#DCC6A5] transition-colors"
                    required
                  />
                  <input
                    type="text"
                    name="zipCode"
                    placeholder="ZIP / Postal Code *"
                    value={formData.zipCode}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-[#DCC6A5]/30 rounded-lg focus:outline-none focus:border-[#DCC6A5] transition-colors"
                    required
                  />
                  <select
                    name="country"
                    value={formData.country}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-[#DCC6A5]/30 rounded-lg focus:outline-none focus:border-[#DCC6A5] transition-colors bg-white"
                    required
                  >
                    <option value="Pakistan">Pakistan</option>
                    <option value="India">India</option>
                    <option value="Bangladesh">Bangladesh</option>
                    <option value="UAE">UAE</option>
                  </select>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone number *"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-[#DCC6A5]/30 rounded-lg focus:outline-none focus:border-[#DCC6A5] transition-colors"
                    required
                  />
                </div>
              </motion.div>

              {/* Payment Method Info */}
              <motion.div 
                className="bg-white p-6 rounded-lg border border-[#DCC6A5]/20 shadow-sm"
                variants={fadeInUp}
              >
                <h2 
                  className="text-xl font-serif text-[#DCC6A5] mb-4"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  Payment Method
                </h2>
                <div className="flex items-start gap-4 p-4 bg-[#F4EDE4] rounded-lg">
                  <svg className="w-6 h-6 text-[#DCC6A5] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <h3 className="font-semibold text-[#000000] mb-1">Cash on Delivery</h3>
                    <p className="text-sm text-[#4B4B4B]">
                      Pay with cash when your order is delivered to your doorstep. Inspect your jewellery before payment.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Place Order Button */}
              <motion.button
                type="submit"
                disabled={!isFormValid || isSubmitting}
                className="bg-[#DCC6A5] hover:bg-[#d4ba92] text-white w-full py-4 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-lg sticky bottom-4 z-10 shadow-lg"
                whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                variants={fadeInUp}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Placing Order...</span>
                  </>
                ) : (
                  <>
                    <span>Place Order - ₹{total.toLocaleString('en-IN')}</span>
                  </>
                )}
              </motion.button>
            </form>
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
              
              {/* Items */}
              <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="relative flex-shrink-0">
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        width={60}
                        height={60}
                        className="w-15 h-15 object-cover rounded-md"
                      />
                      <span className="absolute -top-2 -right-2 bg-[#DCC6A5] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-[#000000] text-sm line-clamp-2">
                        {item.product.name}
                      </h4>
                      {(item.selectedColor || item.selectedSize) && (
                        <p className="text-xs text-[#4B4B4B]">
                          {item.selectedColor && item.selectedColor}
                          {item.selectedColor && item.selectedSize && ' • '}
                          {item.selectedSize && item.selectedSize}
                        </p>
                      )}
                    </div>
                    <div className="text-sm font-semibold text-[#DCC6A5]">
                      ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Totals */}
              <div className="space-y-3 pt-4 border-t border-[#DCC6A5]/30">
                <div className="flex justify-between text-sm">
                  <span className="text-[#4B4B4B]">Subtotal</span>
                  <span className="font-medium text-[#000000]">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                
                <div className="flex justify-between text-sm">
                  <span className="text-[#4B4B4B]">Shipping</span>
                  <span className="font-medium text-green-600">Free</span>
                </div>
                
                <div className="flex justify-between text-xl font-semibold text-[#000000] pt-3 border-t border-[#DCC6A5]/30">
                  <span>Total</span>
                  <span className="text-[#DCC6A5]">₹{total.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="space-y-3 pt-6 border-t border-[#DCC6A5]/30 mt-6">
                <div className="flex items-center gap-3 text-sm text-[#4B4B4B]">
                  <Shield className="w-5 h-5 text-[#DCC6A5] flex-shrink-0" />
                  <span>100% Secure & Certified</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-[#4B4B4B]">
                  <Check className="w-5 h-5 text-[#DCC6A5] flex-shrink-0" />
                  <span>Free Lifetime Maintenance</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-[#4B4B4B]">
                  <svg className="w-5 h-5 text-[#DCC6A5] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  <span>7-Day Return Policy</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}