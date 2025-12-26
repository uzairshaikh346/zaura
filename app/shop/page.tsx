'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, X } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { getAllProducts } from '@/lib/sanity-queries';
import { Product } from '@/types';

export default function ShopPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('featured');
  const [filterCategory, setFilterCategory] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 200000]);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      const fetchedProducts = await getAllProducts();
      setProducts(fetchedProducts);
      setLoading(false);
    };
    
    loadProducts();
  }, []);

  const categories = ['all', ...Array.from(new Set(products.map(p => p.category)))];

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products.filter(product => {
      const categoryMatch = filterCategory === 'all' || product.category === filterCategory;
      const priceMatch = product.price >= priceRange[0] && product.price <= priceRange[1];
      return categoryMatch && priceMatch;
    });

    switch (sortBy) {
      case 'price-low':
        return filtered.sort((a, b) => a.price - b.price);
      case 'price-high':
        return filtered.sort((a, b) => b.price - a.price);
      default:
        return filtered;
    }
  }, [products, sortBy, filterCategory, priceRange]);

  // Animation Variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] as const }
    }
  };

  const fadeInLeft = {
    hidden: { opacity: 0, x: -40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] as const }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const scaleIn = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] as const }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F4EDE4] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center items-center h-64">
            <motion.div 
              className="w-12 h-12 border-4 border-[#DCC6A5] border-t-transparent rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4EDE4] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          className="mb-10"
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
        >
          <h1 
            className="text-4xl sm:text-5xl font-serif text-[#DCC6A5] mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Our Collection
          </h1>
          <p className="text-lg text-[#4B4B4B]">
            Discover our exquisite selection of premium jewellery pieces
          </p>
        </motion.div>

        {/* Filters Bar */}
        <motion.div 
          className="bg-white rounded-lg border border-[#DCC6A5]/20 p-4 mb-8"
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Mobile Filter Toggle */}
            <motion.button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden flex items-center justify-center gap-2 px-4 py-2 border border-[#DCC6A5] text-[#DCC6A5] rounded-lg hover:bg-[#DCC6A5]/10 transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Filter size={18} />
              <span>Filters</span>
            </motion.button>

            {/* Desktop Category Filter */}
            <div className="hidden lg:flex items-center gap-4">
              <span className="text-sm font-medium text-[#000000]">Category:</span>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="px-4 py-2 border border-[#DCC6A5]/30 rounded-lg focus:outline-none focus:border-[#DCC6A5] bg-white text-[#000000]"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category === 'all' ? 'All Jewellery' : category}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort and Count */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <motion.span 
                className="text-sm text-[#4B4B4B]"
                key={filteredAndSortedProducts.length}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {filteredAndSortedProducts.length} {filteredAndSortedProducts.length === 1 ? 'piece' : 'pieces'}
              </motion.span>
              
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <span className="text-sm font-medium text-[#000000]">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="flex-1 sm:flex-none px-4 py-2 border border-[#DCC6A5]/30 rounded-lg focus:outline-none focus:border-[#DCC6A5] bg-white text-[#000000]"
                >
                  <option value="featured">Featured</option>
                  <option value="newest">Newest First</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <AnimatePresence>
            {(showFilters || window.innerWidth >= 1024) && (
              <motion.div 
                className="lg:w-72 space-y-6"
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, x: -40 }}
                variants={fadeInLeft}
              >
                {/* Categories */}
                <motion.div 
                  className="bg-white p-6 rounded-lg border border-[#DCC6A5]/20"
                  variants={scaleIn}
                  whileHover={{ y: -2, transition: { duration: 0.2 } }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-[#000000]">Categories</h3>
                    {showFilters && (
                      <button 
                        onClick={() => setShowFilters(false)}
                        className="lg:hidden text-[#4B4B4B]"
                      >
                        <X size={20} />
                      </button>
                    )}
                  </div>
                  <div className="space-y-2">
                    {categories.map(category => (
                      <motion.button
                        key={category}
                        onClick={() => setFilterCategory(category)}
                        className={`block w-full text-left px-4 py-2 rounded-lg text-sm transition-colors ${
                          filterCategory === category
                            ? 'bg-[#DCC6A5] text-white font-medium'
                            : 'text-[#4B4B4B] hover:bg-[#F4EDE4]'
                        }`}
                        whileHover={{ x: 5, transition: { duration: 0.2 } }}
                        whileTap={{ scale: 0.98 }}
                      >
                        {category === 'all' ? 'All Jewellery' : category}
                      </motion.button>
                    ))}
                  </div>
                </motion.div>

                {/* Price Range */}
                <motion.div 
                  className="bg-white p-6 rounded-lg border border-[#DCC6A5]/20"
                  variants={scaleIn}
                  whileHover={{ y: -2, transition: { duration: 0.2 } }}
                >
                  <h3 className="font-semibold text-[#000000] mb-4">Price Range</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="flex-1">
                        <label className="text-xs text-[#4B4B4B] mb-1 block">Min</label>
                        <input
                          type="number"
                          value={priceRange[0]}
                          onChange={(e) => setPriceRange([parseInt(e.target.value) || 0, priceRange[1]])}
                          className="w-full px-3 py-2 border border-[#DCC6A5]/30 rounded-lg text-sm focus:outline-none focus:border-[#DCC6A5]"
                          placeholder="0"
                        />
                      </div>
                      <span className="text-[#4B4B4B] mt-5">-</span>
                      <div className="flex-1">
                        <label className="text-xs text-[#4B4B4B] mb-1 block">Max</label>
                        <input
                          type="number"
                          value={priceRange[1]}
                          onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value) || 200000])}
                          className="w-full px-3 py-2 border border-[#DCC6A5]/30 rounded-lg text-sm focus:outline-none focus:border-[#DCC6A5]"
                          placeholder="200000"
                        />
                      </div>
                    </div>
                    
                    <input
                      type="range"
                      min="0"
                      max="200000"
                      step="5000"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                      className="w-full accent-[#DCC6A5]"
                    />
                    
                    <div className="flex justify-between text-xs text-[#4B4B4B]">
                      <span>Rs 0</span>
                      <span>Rs 2,00,000+</span>
                    </div>
                  </div>
                </motion.div>

                {/* Clear Filters */}
                <motion.button
                  onClick={() => {
                    setFilterCategory('all');
                    setPriceRange([0, 200000]);
                    setSortBy('featured');
                  }}
                  className="w-full border-2 border-[#DCC6A5] text-[#DCC6A5] hover:bg-[#DCC6A5] hover:text-white px-4 py-2 rounded-lg font-medium transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Clear All Filters
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Products Grid */}
          <div className="flex-1">
            <AnimatePresence mode="wait">
              {filteredAndSortedProducts.length === 0 ? (
                <motion.div 
                  className="bg-white rounded-lg border border-[#DCC6A5]/20 p-12 text-center"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.div 
                    className="w-24 h-24 bg-[#DCC6A5]/10 rounded-full flex items-center justify-center mx-auto mb-6"
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <svg className="w-12 h-12 text-[#DCC6A5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </motion.div>
                  <h3 className="text-xl font-serif text-[#000000] mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                    No Products Found
                  </h3>
                  <p className="text-[#4B4B4B] mb-6">
                    We couldn&apos;t find any products matching your criteria. Try adjusting your filters.
                  </p>
                  <motion.button
                    onClick={() => {
                      setFilterCategory('all');
                      setPriceRange([0, 200000]);
                      setSortBy('featured');
                    }}
                    className="bg-[#DCC6A5] hover:bg-[#d4ba92] text-white px-8 py-3 rounded-lg font-medium transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Clear Filters
                  </motion.button>
                </motion.div>
              ) : (
                <motion.div 
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                  initial="hidden"
                  animate="visible"
                  variants={staggerContainer}
                  key={`${filterCategory}-${sortBy}-${priceRange[0]}-${priceRange[1]}`}
                >
                  {filteredAndSortedProducts.map((product, index) => (
                    <motion.div
                      key={product._id}
                      variants={scaleIn}
                      custom={index}
                      layout
                    >
                      <ProductCard product={product} />
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}