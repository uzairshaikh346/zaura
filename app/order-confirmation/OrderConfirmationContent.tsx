'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { CheckCircle, Package, Truck, Home, ShoppingBag, XCircle } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useRouter, useSearchParams } from 'next/navigation';

export default function OrderConfirmationPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { clearCart } = useCart();
  const [orderNumber, setOrderNumber] = useState('');
  const [paymentStatus, setPaymentStatus] = useState<'loading' | 'succeeded' | 'failed'>('loading');
  const [paymentError, setPaymentError] = useState<string | null>(null);

  useEffect(() => {
    const paymentIntent = searchParams.get('payment_intent');
    const paymentIntentClientSecret = searchParams.get('payment_intent_client_secret');
    const redirectStatus = searchParams.get('redirect_status');

    if (paymentIntent && redirectStatus) {
      if (redirectStatus === 'succeeded') {
        // Generate a random order number
        const generateOrderNumber = () => {
          const timestamp = Date.now().toString().slice(-6);
          const random = Math.random().toString(36).substring(2, 8).toUpperCase();
          return `LUXE-${timestamp}-${random}`;
        };

        setOrderNumber(generateOrderNumber());
        setPaymentStatus('succeeded');
        clearCart();
      } else {
        setPaymentStatus('failed');
        setPaymentError('Payment was not completed successfully.');
      }
    } else {
      // Fallback for direct navigation (non-Stripe flow)
      const generateOrderNumber = () => {
        const timestamp = Date.now().toString().slice(-6);
        const random = Math.random().toString(36).substring(2, 8).toUpperCase();
        return `LUXE-${timestamp}-${random}`;
      };

      setOrderNumber(generateOrderNumber());
      setPaymentStatus('succeeded');
      clearCart();
    }
  }, [searchParams, clearCart]);

  const handleContinueShopping = () => {
    router.push('/products');
  };

  if (paymentStatus === 'loading') {
    return (
      <div className="min-h-screen py-16 bg-neutral-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-600 mx-auto mb-4"></div>
          <p className="text-lg text-neutral-600">Processing your order...</p>
        </div>
      </div>
    );
  }

  if (paymentStatus === 'failed') {
    return (
      <div className="min-h-screen py-16 bg-neutral-50">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto text-center">
            <div className="mb-8">
              <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <XCircle size={40} className="text-red-600" />
              </div>
              <h1 className="text-4xl font-serif font-bold text-neutral-900 mb-4">
                Payment Failed
              </h1>
              <p className="text-lg text-neutral-600 mb-2">
                {paymentError || 'There was an issue processing your payment.'}
              </p>
              <p className="text-sm text-neutral-500 mb-8">
                Please try again or contact our support team for assistance.
              </p>
              
              <div className="space-y-4">
                <Link
                  href="/checkout"
                  className="btn-primary inline-flex items-center justify-center space-x-2"
                >
                  <span>Try Again</span>
                </Link>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    href="/cart"
                    className="btn-secondary flex items-center justify-center space-x-2"
                  >
                    <span>Back to Cart</span>
                  </Link>
                  
                  <Link
                    href="/contact"
                    className="btn-secondary flex items-center justify-center space-x-2"
                  >
                    <span>Contact Support</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-16 bg-neutral-50">
      <div className="container-custom">
        <div className="max-w-2xl mx-auto text-center">
          {/* Success Icon */}
          <div className="mb-8">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={40} className="text-green-600" />
            </div>
            <h1 className="text-4xl font-serif font-bold text-neutral-900 mb-4">
              Thank You for Your Order!
            </h1>
            <p className="text-lg text-neutral-600 mb-2">
              Your payment has been processed successfully and your order is being prepared.
            </p>
            <p className="text-sm text-neutral-500">
              Order Number: <span className="font-mono font-medium text-neutral-900">{orderNumber}</span>
            </p>
          </div>

          {/* Order Details */}
          <div className="bg-white rounded-lg border border-neutral-200 p-8 mb-8">
            <h2 className="text-xl font-serif font-semibold text-neutral-900 mb-6">
              Order Details
            </h2>
            
            <div className="space-y-4 text-left">
              <div className="flex items-center justify-between py-3 border-b border-neutral-100">
                <span className="text-neutral-600">Order Status</span>
                <span className="text-green-600 font-medium">Confirmed</span>
              </div>
              
              <div className="flex items-center justify-between py-3 border-b border-neutral-100">
                <span className="text-neutral-600">Payment Status</span>
                <span className="text-green-600 font-medium">Paid</span>
              </div>
              
              <div className="flex items-center justify-between py-3 border-b border-neutral-100">
                <span className="text-neutral-600">Estimated Delivery</span>
                <span className="font-medium text-neutral-900">3-5 business days</span>
              </div>
              
              <div className="flex items-center justify-between py-3">
                <span className="text-neutral-600">Shipping Method</span>
                <span className="font-medium text-neutral-900">Standard Shipping</span>
              </div>
            </div>
          </div>

          {/* Next Steps */}
          <div className="bg-white rounded-lg border border-neutral-200 p-8 mb-8">
            <h2 className="text-xl font-serif font-semibold text-neutral-900 mb-6">
              What&apos;s Next?
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Package size={24} className="text-brand-600" />
                </div>
                <h3 className="font-medium text-neutral-900 mb-2">Order Processing</h3>
                <p className="text-sm text-neutral-600">
                  We&apos;ll prepare your items and get them ready for shipping.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Truck size={24} className="text-brand-600" />
                </div>
                <h3 className="font-medium text-neutral-900 mb-2">Shipping</h3>
                <p className="text-sm text-neutral-600">
                  You&apos;ll receive tracking information once your order ships.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <CheckCircle size={24} className="text-brand-600" />
                </div>
                <h3 className="font-medium text-neutral-900 mb-2">Delivery</h3>
                <p className="text-sm text-neutral-600">
                  Your order will arrive at your doorstep in 3-5 business days.
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-4">
            <button
              onClick={handleContinueShopping}
              className="btn-primary w-full md:w-auto flex items-center justify-center space-x-2"
            >
              <ShoppingBag size={20} />
              <span>Continue Shopping</span>
            </button>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/"
                className="btn-secondary flex items-center justify-center space-x-2"
              >
                <Home size={18} />
                <span>Back to Home</span>
              </Link>
              
              <Link
                href="/contact"
                className="btn-secondary flex items-center justify-center space-x-2"
              >
                <span>Contact Support</span>
              </Link>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-12 text-sm text-neutral-500">
            <p className="mb-2">
              A confirmation email has been sent to your email address with order details.
            </p>
            <p>
              If you have any questions about your order, please contact our customer support team.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
} 