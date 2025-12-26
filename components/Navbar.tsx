'use client';

import React, { useState } from 'react';
import { ShoppingCart, X, Menu } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import Image from 'next/image';
import Link from 'next/link';

const Navbar = () => {
  const { getTotalItems, toggleCart } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const totalItems = getTotalItems();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#F4EDE4] border-b border-[#DCC6A5]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/">
              <Image 
                className="w-40 font-serif text-[#DCC6A5] cursor-pointer" 
                src="/logo.png"
                alt="Zaura Logo"
                width={900}
                height={600}
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="/" className="text-[#333333] hover:text-[#DCC6A5] transition-colors duration-200 font-medium">
              Home
            </a>
            <a href="/shop" className="text-[#333333] hover:text-[#DCC6A5] transition-colors duration-200 font-medium">
              Shop
            </a>
            <a href="/about" className="text-[#333333] hover:text-[#DCC6A5] transition-colors duration-200 font-medium">
              About
            </a>
            <a href="/contact" className="text-[#333333] hover:text-[#DCC6A5] transition-colors duration-200 font-medium">
              Contact
            </a>
          </nav>

          {/* Right Icons */}
          <div className="flex items-center space-x-4 sm:space-x-6">
            
            
           
            
            <button 
              onClick={toggleCart}
              className="relative text-[#333333] hover:text-[#DCC6A5] transition-colors duration-200"
              aria-label="Shopping Cart"
            >
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#DCC6A5] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-medium">
                  {totalItems}
                </span>
              )}
            </button>
            
            <button 
              className="md:hidden text-[#333333]"
              onClick={toggleMobileMenu}
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-[#DCC6A5]/30">
            <nav className="flex flex-col space-y-4">
              <a 
                href="/" 
                className="text-[#333333] hover:text-[#DCC6A5] transition-colors duration-200 font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Home
              </a>
              <a 
                href="/shop" 
                className="text-[#333333] hover:text-[#DCC6A5] transition-colors duration-200 font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Shop
              </a>
              <a 
                href="/about" 
                className="text-[#333333] hover:text-[#DCC6A5] transition-colors duration-200 font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                About
              </a>
              <a 
                href="/contact" 
                className="text-[#333333] hover:text-[#DCC6A5] transition-colors duration-200 font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;