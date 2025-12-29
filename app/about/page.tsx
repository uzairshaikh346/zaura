'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Sparkles, Award, Heart, Shield, Users, Star, Clock, CheckCircle, Gem, Crown } from 'lucide-react';

export default function AboutPage() {
  // Animation Variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const }
    }
  };

  const fadeInLeft = {
    hidden: { opacity: 0, x: -60 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" as const }
    }
  };

  const fadeInRight = {
    hidden: { opacity: 0, x: 60 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" as const }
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
      transition: { duration: 0.5, ease: "easeOut" as const }
    }
  };

  return (
    <div className="min-h-screen bg-[#F4EDE4]">
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1920&h=800&fit=crop"
            alt="About Zaura"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        
        <motion.div 
          className="relative z-10 text-center text-white max-w-4xl mx-auto px-4"
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
        >
          <motion.h1 
            className="text-5xl md:text-6xl lg:text-7xl font-serif mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}
            variants={fadeInUp}
          >
            About Zaura
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto"
            variants={fadeInUp}
          >
            Crafting timeless elegance through exquisite jewellery since generations
          </motion.p>
        </motion.div>
      </section>

      {/* Our Story Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeInLeft}
            >
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-6 h-6 text-[#DCC6A5]" />
                <span className="text-[#DCC6A5] font-medium">Our Journey</span>
              </div>
              <h2 
                className="text-4xl md:text-5xl font-serif text-[#DCC6A5] mb-6"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                A Legacy of Excellence
              </h2>
              <div className="space-y-4 text-lg text-[#4B4B4B]">
                <p>
                  Zaura was founded with a vision to bring timeless elegance and unmatched craftsmanship 
                  to every piece of jewellery we create. Our journey began with a passion for preserving 
                  the artistry of traditional jewellery-making while embracing contemporary design.
                </p>
                <p>
                  Every piece at Zaura tells a story. a story of dedication, precision, and the pursuit 
                  of perfection. From selecting the finest materials to employing master craftsmen, we 
                  ensure that each creation is not just jewellery, but a cherished heirloom.
                </p>
                <p>
                  Today, Zaura stands as a symbol of trust, quality, and sophistication. We take pride 
                  in being part of your most precious moments and helping you celebrate life&apos;s milestones 
                  with our exquisite collections.
                </p>
              </div>
            </motion.div>
            
            <motion.div 
              className="relative"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeInRight}
            >
              <div className="relative h-[500px] rounded-lg overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=600&h=500&fit=crop"
                  alt="Our story"
                  fill
                  className="object-cover"
                />
              </div>
              <motion.div 
                className="absolute -bottom-6 -left-6 bg-white p-6 rounded-lg shadow-xl border border-[#DCC6A5]/20"
                variants={scaleIn}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#DCC6A5]/10 rounded-full flex items-center justify-center">
                    <Award className="w-6 h-6 text-[#DCC6A5]" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-[#000000]">50+</p>
                    <p className="text-sm text-[#4B4B4B]">Years of Excellence</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 
              className="text-4xl md:text-5xl font-serif text-[#DCC6A5] mb-4"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Our Values
            </h2>
            <p className="text-lg text-[#4B4B4B] max-w-2xl mx-auto">
              The principles that guide us in creating jewellery that transcends time
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
          >
            {[
              {
                icon: Gem,
                title: "Premium Quality",
                description: "We source only the finest materials and employ master craftsmen to ensure exceptional quality in every piece."
              },
              {
                icon: Shield,
                title: "Authenticity",
                description: "Every piece comes with certification guaranteeing genuine quality, authenticity, and value for your investment."
              },
              {
                icon: Heart,
                title: "Passion",
                description: "Our love for jewellery drives us to create pieces that inspire confidence and celebrate individual elegance."
              },
              {
                icon: Users,
                title: "Customer Trust",
                description: "We build lasting relationships with our customers through transparency, honesty, and exceptional service."
              },
              {
                icon: Crown,
                title: "Heritage Craftsmanship",
                description: "Blending traditional artistry with modern design to create timeless pieces that last generations."
              },
              {
                icon: Star,
                title: "Excellence",
                description: "We strive for perfection in every aspect—from design and production to packaging and delivery."
              }
            ].map((value, index) => (
              <motion.div 
                key={index}
                className="text-center bg-[#F4EDE4] p-8 rounded-lg border border-[#DCC6A5]/20 hover:shadow-lg transition-shadow duration-300"
                variants={scaleIn}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
              >
                <motion.div 
                  className="w-16 h-16 bg-[#DCC6A5]/20 rounded-full flex items-center justify-center mx-auto mb-6"
                  whileHover={{ rotate: 360, transition: { duration: 0.6 } }}
                >
                  <value.icon className="text-[#DCC6A5]" size={28} />
                </motion.div>
                <h3 
                  className="text-xl font-serif font-semibold mb-4 text-[#000000]"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  {value.title}
                </h3>
                <p className="text-[#4B4B4B]">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              className="relative order-2 lg:order-1"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeInLeft}
            >
              <div className="relative h-[500px] rounded-lg overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1603561596112-0a132b757442?w=600&h=500&fit=crop"
                  alt="Our mission"
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>
            
            <motion.div 
              className="order-1 lg:order-2"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeInRight}
            >
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle className="w-6 h-6 text-[#DCC6A5]" />
                <span className="text-[#DCC6A5] font-medium">Our Mission</span>
              </div>
              <h2 
                className="text-4xl md:text-5xl font-serif text-[#DCC6A5] mb-6"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Creating Memories That Last Forever
              </h2>
              <div className="space-y-4 text-lg text-[#4B4B4B]">
                <p>
                  To craft exquisite jewellery pieces that celebrate life&apos;s most precious moments 
                  while maintaining the highest standards of quality, authenticity, and customer satisfaction.
                </p>
                <p>
                  We envision a world where jewellery is more than just an accessory—it&apos;s a symbol 
                  of love, a testament to achievement, and a legacy passed down through generations.
                </p>
                <p>
                  Through our commitment to excellence and innovation, we aim to make luxury 
                  jewellery accessible while never compromising on quality or craftsmanship.
                </p>
              </div>
              
              <motion.div 
                className="mt-8 grid grid-cols-2 gap-6"
                variants={staggerContainer}
              >
                {[
                  { number: "10,000+", label: "Happy Customers" },
                  { number: "5,000+", label: "Unique Designs" },
                  { number: "100%", label: "Certified Authentic" },
                  { number: "24/7", label: "Customer Support" }
                ].map((stat, index) => (
                  <motion.div 
                    key={index}
                    className="text-center p-4 bg-white rounded-lg border border-[#DCC6A5]/20"
                    variants={scaleIn}
                  >
                    <p className="text-3xl font-bold text-[#DCC6A5] mb-1">{stat.number}</p>
                    <p className="text-sm text-[#4B4B4B]">{stat.label}</p>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 
              className="text-4xl md:text-5xl font-serif text-[#DCC6A5] mb-4"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Why Choose Zaura
            </h2>
            <p className="text-lg text-[#4B4B4B] max-w-2xl mx-auto">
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
                title: "Certified Quality",
                description: "Every piece is certified with authenticity guarantees and quality assurance documentation."
              },
              {
                icon: Clock,
                title: "Lifetime Support",
                description: "Free cleaning, polishing, and maintenance services for all purchases throughout your lifetime."
              },
              {
                icon: Shield,
                title: "Secure Shopping",
                description: "Cash on delivery option with complete peace of mind and easy returns."
              },
              {
                icon: Heart,
                title: "Customer Care",
                description: "Dedicated support team available 24/7 to assist with all your jewellery needs."
              }
            ].map((feature, index) => (
              <motion.div 
                key={index}
                className="text-center"
                variants={scaleIn}
              >
                <motion.div 
                  className="w-20 h-20 bg-[#DCC6A5]/10 rounded-full flex items-center justify-center mx-auto mb-6"
                  whileHover={{ scale: 1.1, rotate: 5, transition: { duration: 0.3 } }}
                >
                  <feature.icon className="w-10 h-10 text-[#DCC6A5]" />
                </motion.div>
                <h4 
                  className="text-xl font-semibold text-[#000000] mb-3"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  {feature.title}
                </h4>
                <p className="text-[#4B4B4B]">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="bg-white rounded-2xl p-12 text-center border border-[#DCC6A5]/20 shadow-lg"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 
              className="text-4xl md:text-5xl font-serif text-[#DCC6A5] mb-6"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Begin Your Journey with Zaura
            </h2>
            <p className="text-lg text-[#4B4B4B] max-w-2xl mx-auto mb-8">
              Discover our exquisite collections and find the perfect piece that speaks to your heart
            </p>
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center"
              variants={staggerContainer}
            >
              <motion.a
                href="/shop"
                className="bg-[#DCC6A5] hover:bg-[#d4ba92] text-white px-8 py-4 rounded-lg font-medium transition-colors inline-flex items-center justify-center"
                variants={scaleIn}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Explore Collection
              </motion.a>
              <motion.a
                href="/contact"
                className="border-2 border-[#DCC6A5] text-[#DCC6A5] hover:bg-[#DCC6A5] hover:text-white px-8 py-4 rounded-lg font-medium transition-colors inline-flex items-center justify-center"
                variants={scaleIn}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Contact Us
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}