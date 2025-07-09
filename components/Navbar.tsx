'use client';

import React from 'react';
import Link from 'next/link';
import { ShoppingBag, User, Menu, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useState } from 'react';

const Navbar = () => {
  const { getTotalItems, toggleCart } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const totalItems = getTotalItems();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-neutral-200">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16">
          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMobileMenu}
              className="p-2 rounded-md text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-brand-500"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-serif font-bold text-neutral-900 hover:text-brand-600 transition-colors">
              LUXE
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-neutral-700 hover:text-brand-600 font-medium transition-colors">
              Home
            </Link>
            <Link href="/products" className="text-neutral-700 hover:text-brand-600 font-medium transition-colors">
              Shop
            </Link>
            <Link href="/about" className="text-neutral-700 hover:text-brand-600 font-medium transition-colors">
              About
            </Link>
            <Link href="/contact" className="text-neutral-700 hover:text-brand-600 font-medium transition-colors">
              Contact
            </Link>
          </div>

          {/* Right side icons */}
          <div className="flex items-center space-x-4">
            <Link
              href="/auth"
              className="p-2 text-neutral-600 hover:text-brand-600 transition-colors"
              aria-label="Account"
            >
              <User size={20} />
            </Link>
            
            <Link
              href="/cart"
              className="relative p-2 text-neutral-600 hover:text-brand-600 transition-colors"
              aria-label="View cart"
            >
              <ShoppingBag size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
                  {totalItems > 99 ? '99+' : totalItems}
                </span>
              )}
            </Link>
            
            <button
              onClick={toggleCart}
              className="p-2 text-neutral-600 hover:text-brand-600 transition-colors"
              aria-label="Quick cart"
            >
              <div className="w-5 h-5 border-2 border-neutral-400 rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-neutral-400 rounded-full"></div>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-neutral-200 bg-white">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link
                href="/"
                className="block px-3 py-2 text-neutral-700 hover:text-brand-600 hover:bg-neutral-50 rounded-md font-medium transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/products"
                className="block px-3 py-2 text-neutral-700 hover:text-brand-600 hover:bg-neutral-50 rounded-md font-medium transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Shop
              </Link>
              <Link
                href="/about"
                className="block px-3 py-2 text-neutral-700 hover:text-brand-600 hover:bg-neutral-50 rounded-md font-medium transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                About
              </Link>
              <Link
                href="/contact"
                className="block px-3 py-2 text-neutral-700 hover:text-brand-600 hover:bg-neutral-50 rounded-md font-medium transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;