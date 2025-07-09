'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Plus, Minus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function CartPage() {
  const { state, removeItem, updateQuantity, getTotalPrice, clearCart } = useCart();
  const { items } = state;

  const subtotal = getTotalPrice();
  const shipping = subtotal > 100 ? 0 : 10;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  if (items.length === 0) {
    return (
      <div className="min-h-screen py-16">
        <div className="container-custom text-center">
          <ShoppingBag size={64} className="mx-auto text-neutral-300 mb-6" />
          <h1 className="text-3xl font-serif font-bold text-neutral-900 mb-4">
            Your cart is empty
          </h1>
          <p className="text-lg text-neutral-600 mb-8">
            Looks like you haven&apos;t added any items to your cart yet.
          </p>
          <Link href="/products" className="btn-primary">
            Start Shopping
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
            href="/products"
            className="inline-flex items-center space-x-2 text-neutral-600 hover:text-brand-600 mb-4 transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Continue Shopping</span>
          </Link>
          
          <div className="flex items-center justify-between">
            <h1 className="text-4xl font-serif font-bold text-neutral-900">
              Shopping Cart ({items.length} {items.length === 1 ? 'item' : 'items'})
            </h1>
            <button
              onClick={clearCart}
              className="text-sm text-neutral-500 hover:text-red-600 transition-colors flex items-center space-x-1"
            >
              <Trash2 size={16} />
              <span>Clear Cart</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg border border-neutral-200 overflow-hidden">
              <div className="p-6 border-b border-neutral-200">
                <h2 className="text-xl font-serif font-semibold text-neutral-900">
                  Cart Items
                </h2>
              </div>
              
              <div className="divide-y divide-neutral-200">
                {items.map((item) => (
                  <div key={item.id} className="p-6">
                    <div className="flex space-x-4">
                      <div className="flex-shrink-0">
                        <Image
                          src={item.product.image}
                          alt={item.product.name}
                          width={120}
                          height={120}
                          className="w-24 h-24 object-cover rounded-md"
                        />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h3 className="font-medium text-neutral-900 text-lg mb-1">
                              {item.product.name}
                            </h3>
                            <p className="text-sm text-neutral-500 mb-2">
                              {item.selectedColor} • {item.selectedSize}
                            </p>
                            <p className="font-semibold text-neutral-900 text-lg">
                              ${item.product.price.toFixed(2)}
                            </p>
                          </div>
                          
                          <button
                            onClick={() => removeItem(item.id)}
                            className="text-neutral-400 hover:text-red-600 transition-colors p-1"
                            aria-label="Remove item"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                        
                        {/* Quantity Controls */}
                        <div className="flex items-center space-x-3 mt-4">
                          <span className="text-sm font-medium text-neutral-700">Quantity:</span>
                          <div className="flex items-center space-x-2 border border-neutral-300 rounded-md">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="p-2 hover:bg-neutral-50 transition-colors"
                              disabled={item.quantity <= 1}
                            >
                              <Minus size={16} />
                            </button>
                            <span className="text-sm font-medium w-8 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="p-2 hover:bg-neutral-50 transition-colors"
                            >
                              <Plus size={16} />
                            </button>
                          </div>
                          <span className="text-sm font-medium text-neutral-900">
                            ${(item.product.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:sticky lg:top-8 lg:h-fit">
            <div className="bg-white p-6 rounded-lg border border-neutral-200">
              <h2 className="text-xl font-serif font-semibold text-neutral-900 mb-6">
                Order Summary
              </h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-600">Subtotal ({items.length} {items.length === 1 ? 'item' : 'items'})</span>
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
                
                <div className="flex justify-between text-lg font-semibold text-neutral-900 pt-4 border-t border-neutral-200">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
              
              <div className="space-y-3">
                <Link
                  href="/checkout"
                  className="btn-primary w-full text-center block"
                >
                  Proceed to Checkout
                </Link>
                
                {subtotal < 100 && (
                  <p className="text-xs text-neutral-500 text-center">
                    Add ${(100 - subtotal).toFixed(2)} more for free shipping
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}