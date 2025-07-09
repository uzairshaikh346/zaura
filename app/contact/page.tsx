"use client"
import React, { useState } from 'react';
import Image from 'next/image';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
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
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1920&h=800&fit=crop"
            alt="Contact us hero background"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black bg-opacity-50" />
        </div>
        
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">
            Contact Us
          </h1>
          <p className="text-xl md:text-2xl text-neutral-200 max-w-2xl mx-auto">
            We&apos;d love to hear from you. Get in touch with our team.
          </p>
        </div>
      </section>

      {/* Contact Information & Form Section */}
      <section className="py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-serif font-bold text-neutral-900 mb-8">
                Get In Touch
              </h2>
              <p className="text-lg text-neutral-600 mb-8">
                Have questions about our products, need styling advice, or want to learn 
                more about our sustainability practices? We&apos;re here to help.
              </p>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-brand-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-brand-600" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-neutral-900 mb-1">Visit Our Showroom</h3>
                    <p className="text-neutral-600">
                      123 Fashion Avenue<br />
                      New York, NY 10001<br />
                      United States
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-brand-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="text-brand-600" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-neutral-900 mb-1">Call Us</h3>
                    <p className="text-neutral-600">
                      +1 (555) 123-4567<br />
                      Mon-Fri: 9:00 AM - 6:00 PM EST
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-brand-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="text-brand-600" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-neutral-900 mb-1">Email Us</h3>
                    <p className="text-neutral-600">
                      hello@luxefashion.com<br />
                      support@luxefashion.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-brand-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="text-brand-600" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-neutral-900 mb-1">Business Hours</h3>
                    <p className="text-neutral-600">
                      Monday - Friday: 9:00 AM - 6:00 PM<br />
                      Saturday: 10:00 AM - 4:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div className="bg-white p-8 rounded-lg shadow-lg border border-neutral-200">
                <h2 className="text-3xl font-serif font-bold text-neutral-900 mb-6">
                  Send Us a Message
                </h2>

                {submitStatus === 'success' && (
                  <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-md">
                    <p className="text-green-800">
                      Thank you for your message! We&apos;ll get back to you within 24 hours.
                    </p>
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md">
                    <p className="text-red-800">
                      Sorry, there was an error sending your message. Please try again.
                    </p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-neutral-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="input-field"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="input-field"
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-neutral-700 mb-2">
                      Subject *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      className="input-field"
                    >
                      <option value="">Select a subject</option>
                      <option value="general">General Inquiry</option>
                      <option value="product">Product Question</option>
                      <option value="order">Order Support</option>
                      <option value="returns">Returns & Exchanges</option>
                      <option value="styling">Styling Advice</option>
                      <option value="sustainability">Sustainability</option>
                      <option value="partnership">Partnership Opportunities</option>
                      <option value="press">Press & Media</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-neutral-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={6}
                      className="input-field resize-none"
                      placeholder="Tell us how we can help you..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full btn-primary flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send size={18} />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-neutral-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-neutral-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              Quick answers to common questions about LUXE
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-serif text-lg font-semibold text-neutral-900 mb-3">
                What is your return policy?
              </h3>
              <p className="text-neutral-600">
                We offer a 30-day return policy for unworn items in original condition. 
                Returns are free for orders over $100.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-serif text-lg font-semibold text-neutral-900 mb-3">
                Do you offer international shipping?
              </h3>
              <p className="text-neutral-600">
                Yes, we ship worldwide. International shipping costs and delivery times 
                vary by location. Free shipping on orders over $200.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-serif text-lg font-semibold text-neutral-900 mb-3">
                How do I care for my LUXE garments?
              </h3>
              <p className="text-neutral-600">
                Each item comes with specific care instructions. Generally, we recommend 
                dry cleaning for our premium pieces to maintain their quality.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-serif text-lg font-semibold text-neutral-900 mb-3">
                Do you offer personal styling services?
              </h3>
              <p className="text-neutral-600">
                Yes! Our styling team offers virtual consultations to help you create 
                the perfect wardrobe. Contact us to schedule a session.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-serif text-lg font-semibold text-neutral-900 mb-3">
                What makes LUXE sustainable?
              </h3>
              <p className="text-neutral-600">
                We use eco-friendly materials, ethical production methods, and partner 
                with suppliers who share our commitment to environmental responsibility.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-serif text-lg font-semibold text-neutral-900 mb-3">
                How can I track my order?
              </h3>
              <p className="text-neutral-600">
                Once your order ships, you&apos;ll receive a tracking number via email. 
                You can also check your order status in your account dashboard.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold text-neutral-900 mb-4">
              Visit Our Showroom
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              Experience our collections in person at our flagship showroom in the heart of New York
            </p>
          </div>

          <div className="bg-neutral-200 rounded-lg overflow-hidden shadow-lg" style={{ height: '400px' }}>
            {/* Placeholder for map - in a real application, you would integrate with Google Maps or similar */}
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-neutral-100 to-neutral-200">
              <div className="text-center">
                <MapPin className="text-brand-600 mx-auto mb-4" size={48} />
                <h3 className="font-serif text-xl font-semibold text-neutral-900 mb-2">
                  LUXE Flagship Showroom
                </h3>
                <p className="text-neutral-600">
                  123 Fashion Avenue, New York, NY 10001
                </p>
                <p className="text-sm text-neutral-500 mt-2">
                  Interactive map integration would be implemented here
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-brand-600">
        <div className="container-custom text-center">
          <div className="max-w-3xl mx-auto">
            <MessageCircle className="text-white mx-auto mb-6" size={48} />
            <h2 className="text-4xl font-serif font-bold text-white mb-6">
              Still Have Questions?
            </h2>
            <p className="text-xl text-brand-100 mb-8">
              Our customer service team is here to help you with any questions or concerns
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+15551234567"
                className="bg-white text-brand-600 hover:bg-neutral-100 font-medium py-3 px-6 rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-brand-600"
              >
                Call Us Now
              </a>
              <a
                href="mailto:hello@luxefashion.com"
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-brand-600 font-medium py-3 px-6 rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-brand-600"
              >
                Send Email
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}