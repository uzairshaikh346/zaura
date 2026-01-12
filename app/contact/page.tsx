"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle, Sparkles } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setSubmitStatus('success');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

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
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?w=1920&h=800&fit=crop"
            alt="Contact Zaura"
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
            className="text-5xl md:text-6xl font-serif mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}
            variants={fadeInUp}
          >
            Get In Touch
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto"
            variants={fadeInUp}
          >
            We&apos;re here to help you find the perfect piece
          </motion.p>
        </motion.div>
      </section>

      {/* Contact Information & Form Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeInLeft}
            >
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-6 h-6 text-[#DCC6A5]" />
                <span className="text-[#DCC6A5] font-medium">Contact Information</span>
              </div>
              <h2 
                className="text-4xl font-serif text-[#DCC6A5] mb-6"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Let&apos;s Connect
              </h2>
              <p className="text-lg text-[#4B4B4B] mb-8">
                Have questions about our jewellery, need assistance with your order, or want 
                to schedule a private viewing? Our team is here to assist you.
              </p>

              <motion.div 
                className="space-y-6"
                variants={staggerContainer}
              >
                {[
                  {
                    icon: MapPin,
                    title: "Visit Our Showroom",
                    content: ["Saddar Town, Karachi", "Sindh, Pakistan", "75530"]
                  },
                  {
                    icon: Phone,
                    title: "Call Us",
                    content: ["03147832252", "03147832252", "Mon-Sat: 10:00 AM - 8:00 PM"]
                  },
                  {
                    icon: Mail,
                    title: "Email Us",
                    content: ["zaura8098@gmail.com", "zaura8098@gmail.com"]
                  },
                  {
                    icon: Clock,
                    title: "Business Hours",
                    content: ["Monday - Saturday: 10:00 AM - 8:00 PM", "Sunday: 11:00 AM - 6:00 PM", "Public Holidays: Closed"]
                  }
                ].map((item, index) => (
                  <motion.div 
                    key={index}
                    className="flex items-start gap-4 bg-white p-6 rounded-lg border border-[#DCC6A5]/20 hover:shadow-lg transition-shadow duration-300"
                    variants={scaleIn}
                    whileHover={{ x: 5, transition: { duration: 0.2 } }}
                  >
                    <div className="w-12 h-12 bg-[#DCC6A5]/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <item.icon className="text-[#DCC6A5]" size={20} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#000000] mb-2">{item.title}</h3>
                      {item.content.map((line, i) => (
                        <p key={i} className="text-[#4B4B4B]">{line}</p>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeInRight}
            >
              <div className="bg-white p-8 rounded-lg shadow-xl border border-[#DCC6A5]/20">
                <h2 
                  className="text-3xl font-serif text-[#DCC6A5] mb-6"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  Send Us a Message
                </h2>

                {submitStatus === 'success' && (
                  <motion.div 
                    className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <p className="text-green-800 flex items-center gap-2">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Thank you! We&apos;ll get back to you within 24 hours.
                    </p>
                  </motion.div>
                )}

                {submitStatus === 'error' && (
                  <motion.div 
                    className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <p className="text-red-800">
                      Sorry, there was an error. Please try again.
                    </p>
                  </motion.div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-[#000000] mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-[#DCC6A5]/30 rounded-lg focus:outline-none focus:border-[#DCC6A5] transition-colors"
                        placeholder="Ahmed Khan"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-[#000000] mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-[#DCC6A5]/30 rounded-lg focus:outline-none focus:border-[#DCC6A5] transition-colors"
                        placeholder="ahmed@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-[#000000] mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-[#DCC6A5]/30 rounded-lg focus:outline-none focus:border-[#DCC6A5] transition-colors"
                      placeholder="+92 300 1234567"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-[#000000] mb-2">
                      Subject *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-[#DCC6A5]/30 rounded-lg focus:outline-none focus:border-[#DCC6A5] transition-colors bg-white"
                    >
                      <option value="">Select a subject</option>
                      <option value="general">General Inquiry</option>
                      <option value="product">Product Question</option>
                      <option value="order">Order Support</option>
                      <option value="custom">Custom Design</option>
                      <option value="appointment">Schedule Appointment</option>
                      <option value="maintenance">Jewellery Care & Maintenance</option>
                      <option value="partnership">Business Partnership</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-[#000000] mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 border border-[#DCC6A5]/30 rounded-lg focus:outline-none focus:border-[#DCC6A5] transition-colors resize-none"
                      placeholder="Tell us how we can help you..."
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#DCC6A5] hover:bg-[#d4ba92] text-white py-4 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                    whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send size={18} />
                        <span>Send Message</span>
                      </>
                    )}
                  </motion.button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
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
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-[#4B4B4B] max-w-2xl mx-auto">
              Quick answers to common questions about Zaura
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
          >
            {[
              {
                question: "Do you offer cash on delivery?",
                answer: "Yes! We offer cash on delivery across Pakistan for your convenience and peace of mind."
              },
              {
                question: "Is the jewellery certified?",
                answer: "Absolutely. Every piece comes with authenticity certificates ensuring genuine quality and value."
              },
              {
                question: "Can I customize a design?",
                answer: "Yes, we offer custom design services. Contact us to discuss your vision with our expert craftsmen."
              },
              {
                question: "What is your return policy?",
                answer: "We offer a 7-day return policy for unworn items in original condition with all certificates intact."
              },
              {
                question: "Do you provide jewellery maintenance?",
                answer: "Yes! We offer lifetime free cleaning and polishing services for all purchases at our showroom."
              },
              {
                question: "How do I care for my jewellery?",
                answer: "Each piece comes with care instructions. Generally, store in a soft pouch and avoid contact with chemicals."
              }
            ].map((faq, index) => (
              <motion.div 
                key={index}
                className="bg-[#F4EDE4] p-6 rounded-lg border border-[#DCC6A5]/20 hover:shadow-md transition-shadow duration-300"
                variants={scaleIn}
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
              >
                <h3 
                  className="text-lg font-semibold text-[#000000] mb-3"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  {faq.question}
                </h3>
                <p className="text-[#4B4B4B]">{faq.answer}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 
              className="text-4xl md:text-5xl font-serif text-[#DCC6A5] mb-4"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Visit Our Showroom
            </h2>
            <p className="text-lg text-[#4B4B4B] max-w-2xl mx-auto">
              Experience our exquisite collections in person at our Karachi showroom
            </p>
          </motion.div>

          <motion.div 
            className="bg-white rounded-lg overflow-hidden shadow-xl border border-[#DCC6A5]/20"
            style={{ height: '450px' }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={scaleIn}
          >
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#F4EDE4] to-[#DCC6A5]/10">
              <div className="text-center px-4">
                <motion.div
                  whileHover={{ rotate: 360, transition: { duration: 0.6 } }}
                >
                  <MapPin className="text-[#DCC6A5] mx-auto mb-4" size={56} />
                </motion.div>
                <h3 
                  className="text-2xl font-serif text-[#DCC6A5] mb-3"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  Zaura Jewellers
                </h3>
                <p className="text-[#4B4B4B] text-lg mb-2">
                  Saddar Town, Karachi, Sindh 75530
                </p>
                <p className="text-sm text-[#4B4B4B]/70">
                  Google Maps integration coming soon
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#DCC6A5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center max-w-3xl mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <motion.div
              whileHover={{ rotate: 360, transition: { duration: 0.8 } }}
            >
              <MessageCircle className="text-white mx-auto mb-6" size={52} />
            </motion.div>
            <h2 
              className="text-4xl md:text-5xl font-serif text-white mb-6"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Still Have Questions?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Our dedicated team is ready to assist you with any inquiries about our jewellery
            </p>
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center"
              variants={staggerContainer}
            >
              <motion.a
                href="tel:+923001234567"
                className="bg-white text-[#DCC6A5] hover:bg-[#F4EDE4] font-medium py-4 px-8 rounded-lg transition-colors inline-flex items-center justify-center gap-2"
                variants={scaleIn}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Phone size={18} />
                Call Us Now
              </motion.a>
              <motion.a
                href="mailto:info@zaura.com"
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#DCC6A5] font-medium py-4 px-8 rounded-lg transition-colors inline-flex items-center justify-center gap-2"
                variants={scaleIn}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Mail size={18} />
                Send Email
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
