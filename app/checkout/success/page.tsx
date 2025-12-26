'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { CheckCircle, Package, Truck, MapPin, Phone, Mail, Sparkles, Home, ShoppingBag } from 'lucide-react';

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId');
  
  const [orderDetails, setOrderDetails] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrderDetails = async () => {
      if (!orderId) return;
      
      try {
        const response = await fetch(`/api/orders?orderId=${orderId}`);
        const data = await response.json();
        
        if (data.success) {
          setOrderDetails(data.data);
        }
      } catch (error) {
        console.error('Error fetching order:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrderDetails();
  }, [orderId]);

  // Animation Variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] as const }
    }
  };

  const scaleIn = {
    hidden: { opacity: 0, scale: 0 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] as const }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F4EDE4] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#DCC6A5]"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4EDE4] py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Success Header */}
        <motion.div 
          className="text-center mb-12"
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
        >
          <motion.div
            variants={scaleIn}
            className="inline-block"
          >
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-16 h-16 text-green-600" />
            </div>
          </motion.div>

          <h1 
            className="text-4xl sm:text-5xl font-serif text-[#DCC6A5] mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Order Placed Successfully!
          </h1>
          <p className="text-lg text-[#4B4B4B] mb-2">
            Thank you for your purchase from Zaura
          </p>
          {orderDetails && (
            <p className="text-[#DCC6A5] font-semibold text-xl">
              Order #{orderDetails.orderNumber}
            </p>
          )}
        </motion.div>

        {/* Order Timeline */}
        <motion.div 
          className="bg-white rounded-lg border border-[#DCC6A5]/20 shadow-lg p-8 mb-8"
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
        >
          <h2 
            className="text-2xl font-serif text-[#DCC6A5] mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            What Happens Next?
          </h2>

          <motion.div 
            className="space-y-6"
            variants={staggerContainer}
          >
            {[
              {
                icon: CheckCircle,
                title: "Order Confirmed",
                description: "Your order has been received and is being processed",
                status: "completed"
              },
              {
                icon: Package,
                title: "Preparing Your Order",
                description: "We're carefully packaging your jewellery",
                status: "current"
              },
              {
                icon: Truck,
                title: "Out for Delivery",
                description: "Your order will be delivered to your doorstep",
                status: "upcoming"
              },
              {
                icon: MapPin,
                title: "Delivered",
                description: "Receive and inspect your jewellery before payment",
                status: "upcoming"
              }
            ].map((step, index) => (
              <motion.div 
                key={index}
                className="flex items-start gap-4"
                variants={fadeInUp}
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                  step.status === 'completed' 
                    ? 'bg-green-100' 
                    : step.status === 'current'
                    ? 'bg-[#DCC6A5]/20'
                    : 'bg-gray-100'
                }`}>
                  <step.icon className={`w-6 h-6 ${
                    step.status === 'completed'
                      ? 'text-green-600'
                      : step.status === 'current'
                      ? 'text-[#DCC6A5]'
                      : 'text-gray-400'
                  }`} />
                </div>
                <div className="flex-1">
                  <h3 className={`font-semibold mb-1 ${
                    step.status === 'completed' || step.status === 'current'
                      ? 'text-[#000000]'
                      : 'text-[#4B4B4B]'
                  }`}>
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#4B4B4B]">{step.description}</p>
                </div>
                {step.status === 'completed' && (
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                )}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Order Details */}
        {orderDetails && (
          <motion.div 
            className="bg-white rounded-lg border border-[#DCC6A5]/20 shadow-lg p-8 mb-8"
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
          >
            <h2 
              className="text-2xl font-serif text-[#DCC6A5] mb-6"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Order Summary
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              {/* Delivery Address */}
              <div>
                <h3 className="font-semibold text-[#000000] mb-3 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[#DCC6A5]" />
                  Delivery Address
                </h3>
                <div className="text-[#4B4B4B] space-y-1">
                  <p className="font-medium text-[#000000]">
                    {orderDetails.customer.firstName} {orderDetails.customer.lastName}
                  </p>
                  <p>{orderDetails.customer.address.street}</p>
                  <p>
                    {orderDetails.customer.address.city}, {orderDetails.customer.address.state}
                  </p>
                  <p>{orderDetails.customer.address.zipCode}</p>
                  <p>{orderDetails.customer.address.country}</p>
                </div>
              </div>

              {/* Contact Info */}
              <div>
                <h3 className="font-semibold text-[#000000] mb-3 flex items-center gap-2">
                  <Phone className="w-5 h-5 text-[#DCC6A5]" />
                  Contact Information
                </h3>
                <div className="text-[#4B4B4B] space-y-2">
                  <p className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-[#DCC6A5]" />
                    {orderDetails.customer.phone}
                  </p>
                  <p className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-[#DCC6A5]" />
                    {orderDetails.customer.email}
                  </p>
                </div>
              </div>
            </div>

            {/* Order Items */}
            <div className="border-t border-[#DCC6A5]/30 pt-6">
              <h3 className="font-semibold text-[#000000] mb-4">Items Ordered</h3>
              <div className="space-y-4">
                {orderDetails.items.map((item: any, index: number) => (
                  <div key={index} className="flex gap-4">
                    <img 
                      src={item.image} 
                      alt={item.productName}
                      className="w-16 h-16 object-cover rounded-md border border-[#DCC6A5]/20"
                    />
                    <div className="flex-1">
                      <h4 className="font-medium text-[#000000]">{item.productName}</h4>
                      <p className="text-sm text-[#4B4B4B]">Quantity: {item.quantity}</p>
                    </div>
                    <p className="font-semibold text-[#DCC6A5]">
                      Rs {(item.price * item.quantity).toLocaleString('en-IN')}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Price Summary */}
            <div className="border-t border-[#DCC6A5]/30 mt-6 pt-6 space-y-2">
              <div className="flex justify-between text-[#4B4B4B]">
                <span>Subtotal</span>
                <span>Rs {orderDetails.subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-[#4B4B4B]">
                <span>Shipping</span>
                <span className="text-green-600">Free</span>
              </div>
              <div className="flex justify-between text-xl font-semibold text-[#000000] pt-2 border-t border-[#DCC6A5]/30">
                <span>Total (COD)</span>
                <span className="text-[#DCC6A5]">Rs {orderDetails.total.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </motion.div>
        )}

        {/* Important Information */}
        <motion.div 
          className="bg-gradient-to-br from-[#DCC6A5]/10 to-[#F4EDE4] rounded-lg border border-[#DCC6A5]/20 p-6 mb-8"
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
        >
          <h3 className="font-semibold text-[#000000] mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#DCC6A5]" />
            Important Information
          </h3>
          <ul className="space-y-3 text-[#4B4B4B]">
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-[#DCC6A5] flex-shrink-0 mt-0.5" />
              <span>You will receive an email confirmation shortly with order details</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-[#DCC6A5] flex-shrink-0 mt-0.5" />
              <span>Our team will contact you within 24 hours to confirm delivery</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-[#DCC6A5] flex-shrink-0 mt-0.5" />
              <span>Pay with cash when you receive your order (Cash on Delivery)</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-[#DCC6A5] flex-shrink-0 mt-0.5" />
              <span>Inspect your jewellery carefully before making payment</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-[#DCC6A5] flex-shrink-0 mt-0.5" />
              <span>All items come with authenticity certificates</span>
            </li>
          </ul>
        </motion.div>

        {/* Action Buttons */}
        <motion.div 
          className="flex flex-col sm:flex-row gap-4"
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
        >
          <Link href="/" className="flex-1">
            <motion.button
              className="w-full bg-[#DCC6A5] hover:bg-[#d4ba92] text-white py-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Home className="w-5 h-5" />
              Back to Home
            </motion.button>
          </Link>
          <Link href="/shop" className="flex-1">
            <motion.button
              className="w-full border-2 border-[#DCC6A5] text-[#DCC6A5] hover:bg-[#DCC6A5] hover:text-white py-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <ShoppingBag className="w-5 h-5" />
              Continue Shopping
            </motion.button>
          </Link>
        </motion.div>

        {/* Contact Support */}
        <motion.div 
          className="text-center mt-8 text-[#4B4B4B]"
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
        >
          <p>Need help with your order?</p>
          <Link href="/contact" className="text-[#DCC6A5] hover:underline font-medium">
            Contact our support team
          </Link>
        </motion.div>
      </div>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#F4EDE4] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#DCC6A5]"></div>
      </div>
    }>
      <OrderSuccessContent />
    </Suspense>
  );
}