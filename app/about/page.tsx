"use client"
import React from 'react';
import Image from 'next/image';
import { Heart, Leaf, Award, Users, Target, Sparkles } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&h=800&fit=crop"
            alt="About us hero background"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black bg-opacity-50" />
        </div>
        
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">
            About LUXE
          </h1>
          <p className="text-xl md:text-2xl text-neutral-200 max-w-2xl mx-auto">
            Crafting timeless elegance through sustainable luxury fashion
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-serif font-bold text-neutral-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-lg text-neutral-600">
                <p>
                  Founded in 2020, LUXE emerged from a simple yet powerful vision: to create 
                  fashion that transcends seasons while honoring both craftsmanship and 
                  environmental responsibility.
                </p>
                <p>
                  Our journey began when our founder, inspired by the timeless elegance of 
                  vintage couture, recognized the need for sustainable luxury in modern fashion. 
                  We believe that true luxury lies not just in exquisite design, but in the 
                  conscious choices we make for our planet and communities.
                </p>
                <p>
                  Today, LUXE stands as a testament to the belief that fashion can be both 
                  beautiful and responsible, creating pieces that you will treasure for years 
                  to come.
                </p>
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=600&h=400&fit=crop"
                alt="Our story"
                width={600}
                height={400}
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-neutral-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-neutral-900 mb-4">
              Our Values
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              The principles that guide everything we do, from design to delivery
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Leaf className="text-brand-600" size={28} />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-4">Sustainability</h3>
              <p className="text-neutral-600">
                We are committed to eco-friendly practices, using sustainable materials 
                and ethical production methods that respect our planet.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="text-brand-600" size={28} />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-4">Quality</h3>
              <p className="text-neutral-600">
                Every piece is crafted with meticulous attention to detail, ensuring 
                exceptional quality that stands the test of time.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="text-brand-600" size={28} />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-4">Passion</h3>
              <p className="text-neutral-600">
                Our love for fashion drives us to create pieces that inspire confidence 
                and celebrate individual style.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="text-brand-600" size={28} />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-4">Community</h3>
              <p className="text-neutral-600">
                We believe in building meaningful relationships with our customers, 
                partners, and the communities we serve.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Target className="text-brand-600" size={28} />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-4">Innovation</h3>
              <p className="text-neutral-600">
                We continuously explore new ways to blend traditional craftsmanship 
                with modern design and technology.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Sparkles className="text-brand-600" size={28} />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-4">Excellence</h3>
              <p className="text-neutral-600">
                We strive for excellence in every aspect of our business, from 
                design and production to customer service.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative order-2 lg:order-1">
              <Image
                src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&h=400&fit=crop"
                alt="Our mission"
                width={600}
                height={400}
                className="rounded-lg shadow-lg"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-4xl font-serif font-bold text-neutral-900 mb-6">
                Our Mission
              </h2>
              <div className="space-y-4 text-lg text-neutral-600">
                <p>
                  To redefine luxury fashion by creating timeless pieces that celebrate 
                  individual style while championing sustainability and ethical practices.
                </p>
                <p>
                  We envision a world where fashion is a force for good—where every 
                  garment tells a story of conscious creation, where style meets 
                  substance, and where luxury means leaving a positive impact.
                </p>
                <p>
                  Through our commitment to quality, sustainability, and innovation, 
                  we aim to inspire a new generation of conscious consumers who value 
                  both beauty and responsibility.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-neutral-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-neutral-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              The passionate individuals behind LUXE, dedicated to bringing you 
              exceptional fashion experiences
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="relative mb-6">
                <Image
                  src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face"
                  alt="Sarah Chen - Founder & Creative Director"
                  width={300}
                  height={300}
                  className="rounded-full mx-auto shadow-lg"
                />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-2">Sarah Chen</h3>
              <p className="text-brand-600 font-medium mb-3">Founder & Creative Director</p>
              <p className="text-neutral-600">
                With over 15 years in fashion design, Sarah brings her vision of 
                sustainable luxury to life through LUXE&apos;s collections.
              </p>
            </div>

            <div className="text-center">
              <div className="relative mb-6">
                <Image
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face"
                  alt="Michael Rodriguez - Head of Sustainability"
                  width={300}
                  height={300}
                  className="rounded-full mx-auto shadow-lg"
                />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-2">Michael Rodriguez</h3>
              <p className="text-brand-600 font-medium mb-3">Head of Sustainability</p>
              <p className="text-neutral-600">
                Michael ensures our commitment to environmental responsibility through 
                innovative sustainable practices and ethical sourcing.
              </p>
            </div>

            <div className="text-center">
              <div className="relative mb-6">
                <Image
                  src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face"
                  alt="Emma Thompson - Head of Design"
                  width={300}
                  height={300}
                  className="rounded-full mx-auto shadow-lg"
                />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-2">Emma Thompson</h3>
              <p className="text-brand-600 font-medium mb-3">Head of Design</p>
              <p className="text-neutral-600">
                Emma&apos;s keen eye for detail and passion for timeless elegance shapes 
                every piece in our collections.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-serif font-bold text-neutral-900 mb-6">
            Join Our Journey
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto mb-8">
            Discover our latest collections and be part of the sustainable luxury movement
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/products"
              className="btn-primary inline-flex items-center justify-center"
            >
              Shop Collection
            </a>
            <a
              href="/contact"
              className="btn-secondary inline-flex items-center justify-center"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}