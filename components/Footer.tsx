import React from 'react';
import Link from 'next/link';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
      <footer className="bg-white border-t border-[#DCC6A5]/30 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h5 
                className="text-2xl font-serif text-[#DCC6A5] mb-4"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Zaura
              </h5>
              <p className="text-[#4B4B4B] text-sm">
                Premium jewellery crafted with passion and precision
              </p>
            </div>
            <div>
              <h6 className="font-semibold text-[#000000] mb-4">Shop</h6>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-[#4B4B4B] hover:text-[#DCC6A5] transition-colors">Rings</a></li>
                <li><a href="#" className="text-[#4B4B4B] hover:text-[#DCC6A5] transition-colors">Necklaces</a></li>
                <li><a href="#" className="text-[#4B4B4B] hover:text-[#DCC6A5] transition-colors">Earrings</a></li>
                <li><a href="#" className="text-[#4B4B4B] hover:text-[#DCC6A5] transition-colors">Bracelets</a></li>
              </ul>
            </div>
            <div>
              <h6 className="font-semibold text-[#000000] mb-4">Company</h6>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-[#4B4B4B] hover:text-[#DCC6A5] transition-colors">About Us</a></li>
                <li><a href="#" className="text-[#4B4B4B] hover:text-[#DCC6A5] transition-colors">Contact</a></li>
                <li><a href="#" className="text-[#4B4B4B] hover:text-[#DCC6A5] transition-colors">Blog</a></li>
                <li><a href="#" className="text-[#4B4B4B] hover:text-[#DCC6A5] transition-colors">Careers</a></li>
              </ul>
            </div>
            <div>
              <h6 className="font-semibold text-[#000000] mb-4">Support</h6>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-[#4B4B4B] hover:text-[#DCC6A5] transition-colors">FAQs</a></li>
                <li><a href="#" className="text-[#4B4B4B] hover:text-[#DCC6A5] transition-colors">Shipping</a></li>
                <li><a href="#" className="text-[#4B4B4B] hover:text-[#DCC6A5] transition-colors">Returns</a></li>
                <li><a href="#" className="text-[#4B4B4B] hover:text-[#DCC6A5] transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-[#DCC6A5]/30 pt-8 text-center">
            <p className="text-[#4B4B4B] text-sm">
              © 2024 Zaura. All rights reserved. Premium Jewellery Ecommerce Store
            </p>
          </div>
        </div>
      </footer>
  );
};

export default Footer;