"use client";
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Star, Sparkles, Award, Shield } from 'lucide-react';
import { getAllProducts } from '@/lib/sanity-queries';
import { Product } from '@/types';
import ProductCard from '@/components/ProductCard';
import Link from 'next/link';

const ZauraHome = () => {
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

  const testimonials = [
    {
      name: "Ayesha Khan",
      location: "Karachi",
      rating: 5,
      text: "The craftsmanship is exceptional! I purchased a diamond necklace and it exceeded all my expectations. The quality is outstanding.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80"
    },
    {
      name: "Sara Ahmed",
      location: "Lahore",
      rating: 5,
      text: "Zaura has the most exquisite collection. The customer service is amazing and the cash on delivery option made it so convenient.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80"
    },
    {
      name: "Fatima Ali",
      location: "Islamabad",
      rating: 5,
      text: "I'm absolutely in love with my gold earrings! The attention to detail is remarkable. Highly recommend Zaura for premium jewellery.",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80"
    }
  ];

  // Animation Variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] as const }
    }
  };

  const fadeInLeft = {
    hidden: { opacity: 0, x: -60 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] as const }
    }
  };

  const fadeInRight = {
    hidden: { opacity: 0, x: 60 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] as const }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  };

  const scaleIn = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] as const }
    }
  };

  return (
    <div className="min-h-screen bg-[#F4EDE4]">
      {/* Hero Section */}
      <section className="relative h-[600px] sm:h-[700px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1200&q=80')",
            filter: 'brightness(0.7)'
          }}
        />
        <motion.div 
          className="relative z-10 text-center px-4 max-w-4xl mx-auto"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.h2 
            className="text-5xl sm:text-6xl lg:text-7xl font-serif text-white mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}
            variants={fadeInUp}
          >
            Timeless Elegance
          </motion.h2>
          <motion.p 
            className="text-lg sm:text-xl text-white/90 mb-8 max-w-2xl mx-auto"
            variants={fadeInUp}
          >
            Discover our curated collection of premium jewellery, crafted to perfection for those who appreciate luxury
          </motion.p>
          <motion.div variants={fadeInUp}>
            <Link href="/shop">
              <motion.button 
                className="bg-[#DCC6A5] hover:bg-[#d4ba92] text-white px-8 py-4 text-lg font-medium transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Explore Collection
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div 
          className="text-center mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <h3 
            className="text-4xl sm:text-5xl font-serif text-[#DCC6A5] mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Featured Collection
          </h3>
          <p className="text-[#4B4B4B] text-lg max-w-2xl mx-auto">
            Handpicked pieces that embody sophistication and timeless beauty
          </p>
        </motion.div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#DCC6A5]"></div>
          </div>
        ) : (
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
          >
            {products.slice(0, 4).map((product) => (
              <motion.div key={product._id} variants={scaleIn}>
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>
        )}

        <motion.div 
          className="text-center mt-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <Link href="/shop">
            <motion.button 
              className="border-2 border-[#DCC6A5] text-[#DCC6A5] hover:bg-[#DCC6A5] hover:text-white px-8 py-3 font-medium transition-all duration-300 inline-flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View All Products
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </Link>
        </motion.div>
      </section>

      {/* About Us Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInLeft}
          >
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-6 h-6 text-[#DCC6A5]" />
              <span className="text-[#DCC6A5] font-medium">About Zaura</span>
            </div>
            <h3 
              className="text-4xl sm:text-5xl font-serif text-[#DCC6A5] mb-6"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Crafting Memories Since Forever
            </h3>
            <p className="text-[#4B4B4B] text-lg mb-6 leading-relaxed">
              At Zaura, we believe that jewellery is more than just an accessory—it&apos;s a cherished memory, a symbol of love, and a testament to timeless elegance. Each piece in our collection is carefully curated and crafted with the finest materials.
            </p>
            <p className="text-[#4B4B4B] text-lg mb-8 leading-relaxed">
              Our commitment to quality, authenticity, and customer satisfaction has made us a trusted name in premium jewellery. We take pride in offering pieces that will be treasured for generations.
            </p>
            <Link href="/about">
              <motion.button 
                className="bg-[#DCC6A5] hover:bg-[#d4ba92] text-white px-8 py-3 font-medium transition-all duration-300 inline-flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Learn More About Us
                <ChevronRight className="w-5 h-5" />
              </motion.button>
            </Link>
          </motion.div>
          
          <motion.div 
            className="grid grid-cols-2 gap-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
          >
            {[
              { src: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=400&q=80", alt: "Jewellery crafting" },
              { src: "https://images.unsplash.com/photo-1603561596112-0a132b757442?w=400&q=80", alt: "Premium jewellery", mt: "mt-8" },
              { src: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?w=400&q=80", alt: "Gold jewellery" },
              { src: "https://plus.unsplash.com/premium_photo-1709033404514-c3953af680b4?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", alt: "Diamond rings", mt: "mt-8" }
            ].map((img, index) => (
              <motion.img 
                key={index}
                src={img.src}
                alt={img.alt}
                className={`w-full h-64 object-cover rounded-lg ${img.mt || ''}`}
                variants={scaleIn}
                whileHover={{ scale: 1.05, transition: { duration: 0.3 } }}
              />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h3 
              className="text-4xl sm:text-5xl font-serif text-[#DCC6A5] mb-4"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Why Choose Zaura
            </h3>
            <p className="text-[#4B4B4B] text-lg max-w-2xl mx-auto">
              Experience luxury jewellery shopping with unmatched quality and service
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
          >
            {[
              {
                icon: Award,
                title: "Premium Quality",
                text: "Only the finest materials and craftsmanship. Every piece is a masterpiece designed to last a lifetime."
              },
              {
                icon: Shield,
                title: "Certified Authentic",
                text: "All our jewellery comes with authenticity certificates ensuring genuine quality and value."
              },
              {
                icon: "cash",
                title: "Cash on Delivery",
                text: "Shop with confidence. Pay only when you receive and inspect your jewellery at your doorstep."
              },
              {
                icon: "support",
                title: "Lifetime Support",
                text: "Free cleaning, polishing, and maintenance services for all purchases throughout your lifetime."
              }
            ].map((feature, index) => (
              <motion.div 
                key={index}
                className="text-center"
                variants={scaleIn}
              >
                <motion.div 
                  className="w-20 h-20 bg-[#DCC6A5]/10 rounded-full flex items-center justify-center mx-auto mb-4"
                  whileHover={{ rotate: 360, transition: { duration: 0.6 } }}
                >
                  {typeof feature.icon === 'string' ? (
                    feature.icon === 'cash' ? (
                      <svg className="w-10 h-10 text-[#DCC6A5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    ) : (
                      <svg className="w-10 h-10 text-[#DCC6A5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                    )
                  ) : (
                    <feature.icon className="w-10 h-10 text-[#DCC6A5]" />
                  )}
                </motion.div>
                <h4 className="text-xl font-semibold text-[#000000] mb-3">{feature.title}</h4>
                <p className="text-[#4B4B4B]">{feature.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div 
          className="text-center mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <h3 
            className="text-4xl sm:text-5xl font-serif text-[#DCC6A5] mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            What Our Customers Say
          </h3>
          <p className="text-[#4B4B4B] text-lg">
            Join thousands of satisfied customers who trust Zaura
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={index} 
              className="bg-white p-8 rounded-lg border border-[#DCC6A5]/20"
              variants={scaleIn}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
            >
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-[#DCC6A5] fill-[#DCC6A5]" />
                ))}
              </div>
              <p className="text-[#4B4B4B] mb-6 italic">
                &quot;{testimonial.text}&quot;
              </p>
              <div className="flex items-center gap-4">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h5 className="text-[#000000] font-semibold">{testimonial.name}</h5>
                  <p className="text-[#4B4B4B] text-sm">{testimonial.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Trust Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
          >
            {[
              {
                icon: (
                  <svg className="w-8 h-8 text-[#DCC6A5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ),
                title: "Certified Quality",
                text: "Every piece is certified and guaranteed authentic"
              },
              {
                icon: (
                  <svg className="w-8 h-8 text-[#DCC6A5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                title: "Lifetime Support",
                text: "Complimentary cleaning and maintenance services"
              },
              {
                icon: (
                  <svg className="w-8 h-8 text-[#DCC6A5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                ),
                title: "Secure Shopping",
                text: "Cash on delivery with complete peace of mind"
              }
            ].map((item, index) => (
              <motion.div key={index} variants={scaleIn}>
                <motion.div 
                  className="w-16 h-16 bg-[#DCC6A5]/20 rounded-full flex items-center justify-center mx-auto mb-4"
                  whileHover={{ rotate: 360, scale: 1.1, transition: { duration: 0.6 } }}
                >
                  {item.icon}
                </motion.div>
                <h4 className="text-xl font-medium text-[#000000] mb-2">{item.title}</h4>
                <p className="text-[#4B4B4B]">{item.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ZauraHome;