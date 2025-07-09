"use client"
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Star, Truck, Shield, Headphones } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { getAllProducts } from '@/lib/sanity-queries';
import { Product } from '@/types';

export default function Home() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

      useEffect(() => {
        const loadProducts = async () => {
          setLoading(true);
          const fetchedProducts = await getAllProducts();
          setProducts(fetchedProducts);
          setLoading(false);
        };
        
        loadProducts();
      }, []);





  const featuredProducts = products.slice(0, 8);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&h=1080&fit=crop"
            alt="Fashion hero background"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black bg-opacity-40" />
        </div>
        
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 animate-fade-in">
            New Season Arrivals
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-neutral-200 max-w-2xl mx-auto animate-slide-up">
            Discover our latest collection of premium fashion pieces crafted for the modern woman
          </p>
          <Link
            href="/products"
            className="inline-flex items-center space-x-2 bg-white text-neutral-900 hover:bg-neutral-100 px-8 py-4 rounded-md font-semibold text-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black"
          >
            <span>Shop Collection</span>
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-neutral-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="text-brand-600" size={24} />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-2">Free Shipping</h3>
              <p className="text-neutral-600">Free shipping on orders over $100</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="text-brand-600" size={24} />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-2">Secure Payment</h3>
              <p className="text-neutral-600">Your payment information is safe with us</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Headphones className="text-brand-600" size={24} />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-2">24/7 Support</h3>
              <p className="text-neutral-600">Get help whenever you need it</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold text-neutral-900 mb-4">
              Featured Products
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              Handpicked pieces from our latest collection, designed to elevate your wardrobe
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {featuredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/products"
              className="btn-primary inline-flex items-center space-x-2"
            >
              <span>View All Products</span>
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="relative py-32">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1920&h=800&fit=crop"
            alt="Promotional banner"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-50" />
        </div>
        
        <div className="relative z-10 container-custom text-center text-white">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
            Winter Sale
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Up to 50% off on selected items. Limited time offer on our premium collection.
          </p>
          <Link
            href="/products?sale=true"
            className="btn-primary inline-flex items-center space-x-2"
          >
            <span>Shop Sale</span>
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-neutral-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold text-neutral-900 mb-4">
              What Our Customers Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Johnson",
                rating: 5,
                comment: "Absolutely love the quality and style. The silk blouse I ordered exceeded my expectations!",
                image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face"
              },
              {
                name: "Emma Davis",
                rating: 5,
                comment: "Fast shipping and beautiful packaging. The cashmere sweater is incredibly soft and well-made.",
                image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
              },
              {
                name: "Jessica Wilson",
                rating: 5,
                comment: "Great customer service and amazing products. I've become a regular customer!",
                image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face"
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
                <div className="flex items-center mb-4">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    width={50}
                    height={50}
                    className="rounded-full mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-neutral-900">{testimonial.name}</h4>
                    <div className="flex items-center">
                      {Array.from({ length: testimonial.rating }, (_, i) => (
                        <Star key={i} size={14} className="text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-neutral-600 italic">&apos;{testimonial.comment}&apos;</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
