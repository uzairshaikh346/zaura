'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Lock } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { Elements } from '@stripe/react-stripe-js';
import { stripePromise } from '@/lib/stripe';
import StripeCheckoutForm from '@/components/StripeCheckoutForm';

export default function CheckoutPage() {
  const { state, getTotalPrice } = useCart();
  const { items } = state;

  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States',
    phone: '',
  });

  const [clientSecret, setClientSecret] = useState('');
  const [isFormValid, setIsFormValid] = useState(false);
  const [showPayment, setShowPayment] = useState(false);

  const subtotal = getTotalPrice();
  const shipping = subtotal > 100 ? 0 : 10;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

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

  const handleContinueToPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isFormValid) return;

    try {
      // Create payment intent
      const response = await fetch('/api/create-payment-intent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          items,
          customerInfo: formData,
        }),
      });

      const data = await response.json();
      
      if (data.clientSecret) {
        setClientSecret(data.clientSecret);
        setShowPayment(true);
      } else {
        console.error('Failed to create payment intent');
      }
    } catch (error) {
      console.error('Error creating payment intent:', error);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen py-16">
        <div className="container-custom text-center">
          <h1 className="text-3xl font-serif font-bold text-neutral-900 mb-4">
            Your cart is empty
          </h1>
          <p className="text-lg text-neutral-600 mb-8">
            Add some items to your cart before checking out.
          </p>
          <Link href="/products" className="btn-primary">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 bg-neutral-50">
      <div className="container-custom">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/cart"
            className="inline-flex items-center space-x-2 text-neutral-600 hover:text-brand-600 mb-4 transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Back to Cart</span>
          </Link>
          
          <h1 className="text-4xl font-serif font-bold text-neutral-900 mb-2">
            Checkout
          </h1>
          <div className="flex items-center space-x-2 text-sm text-neutral-600">
            <Lock size={16} />
            <span>Secure checkout</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Checkout Form */}
          <div className="space-y-8">
            {!showPayment ? (
              <form onSubmit={handleContinueToPayment} className="space-y-8">
              {/* Contact Information */}
              <div className="bg-white p-6 rounded-lg border border-neutral-200">
                <h2 className="text-xl font-serif font-semibold text-neutral-900 mb-4">
                  Contact Information
                </h2>
                <div className="space-y-4">
                  <input
                    type="email"
                    name="email"
                    placeholder="Email address"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="input-field"
                    required
                  />
                </div>
              </div>

              {/* Shipping Address */}
              <div className="bg-white p-6 rounded-lg border border-neutral-200">
                <h2 className="text-xl font-serif font-semibold text-neutral-900 mb-4">
                  Shipping Address
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="firstName"
                    placeholder="First name"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="input-field"
                    required
                  />
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Last name"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="input-field"
                    required
                  />
                  <div className="md:col-span-2">
                    <input
                      type="text"
                      name="address"
                      placeholder="Address"
                      value={formData.address}
                      onChange={handleInputChange}
                      className="input-field"
                      required
                    />
                  </div>
                  <input
                    type="text"
                    name="city"
                    placeholder="City"
                    value={formData.city}
                    onChange={handleInputChange}
                    className="input-field"
                    required
                  />
                  <input
                    type="text"
                    name="state"
                    placeholder="State"
                    value={formData.state}
                    onChange={handleInputChange}
                    className="input-field"
                    required
                  />
                  <input
                    type="text"
                    name="zipCode"
                    placeholder="ZIP code"
                    value={formData.zipCode}
                    onChange={handleInputChange}
                    className="input-field"
                    required
                  />
                  <select
                    name="country"
                    value={formData.country}
                    onChange={handleInputChange}
                    className="input-field"
                    required
                  >
                    <option value="United States">United States</option>
                    <option value="Canada">Canada</option>
                    <option value="United Kingdom">United Kingdom</option>
                  </select>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone number"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="input-field"
                    required
                  />
                </div>
              </div>

                {/* Continue to Payment Button */}
                <button
                  type="submit"
                  disabled={!isFormValid}
                  className="btn-primary w-full text-lg py-4 sticky bottom-4 z-10 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue to Payment - ${total.toFixed(2)}
                </button>
              </form>
            ) : (
              <div className="space-y-8">
                {/* Customer Info Summary */}
                <div className="bg-white p-6 rounded-lg border border-neutral-200">
                  <h2 className="text-xl font-serif font-semibold text-neutral-900 mb-4">
                    Shipping Information
                  </h2>
                  <div className="text-sm text-neutral-600 space-y-1">
                    <p>{formData.firstName} {formData.lastName}</p>
                    <p>{formData.email}</p>
                    <p>{formData.address}</p>
                    <p>{formData.city}, {formData.state} {formData.zipCode}</p>
                    <p>{formData.country}</p>
                    <p>{formData.phone}</p>
                  </div>
                  <button
                    onClick={() => setShowPayment(false)}
                    className="text-brand-600 hover:text-brand-700 text-sm mt-3 underline"
                  >
                    Edit Information
                  </button>
                </div>

                {/* Stripe Payment Form */}
                {clientSecret && (
                  <Elements 
                    stripe={stripePromise} 
                    options={{
                      clientSecret,
                      appearance: {
                        theme: 'stripe',
                        variables: {
                          colorPrimary: '#8B5A3C',
                        },
                      },
                    }}
                  >
                    <StripeCheckoutForm
                      clientSecret={clientSecret}
                      customerInfo={formData}
                      total={total}
                    />
                  </Elements>
                )}
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:sticky lg:top-8 lg:h-fit">
            <div className="bg-white p-6 rounded-lg border border-neutral-200">
              <h2 className="text-xl font-serif font-semibold text-neutral-900 mb-6">
                Order Summary
              </h2>
              
              {/* Items */}
              <div className="space-y-4 mb-6">
                {items.map((item) => (
                  <div key={item.id} className="flex space-x-4">
                    <div className="relative">
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        width={60}
                        height={60}
                        className="w-15 h-15 object-cover rounded-md"
                      />
                      <span className="absolute -top-2 -right-2 bg-neutral-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-neutral-900 text-sm">
                        {item.product.name}
                      </h4>
                      <p className="text-xs text-neutral-500">
                        {item.selectedColor} • {item.selectedSize}
                      </p>
                    </div>
                    <div className="text-sm font-medium text-neutral-900">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Totals */}
              <div className="space-y-3 pt-4 border-t border-neutral-200">
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-600">Subtotal</span>
                  <span className="font-medium">${subtotal.toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-600">Shipping</span>
                  <span className="font-medium">
                    {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-600">Tax</span>
                  <span className="font-medium">${tax.toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between text-lg font-semibold text-neutral-900 pt-3 border-t border-neutral-200">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}