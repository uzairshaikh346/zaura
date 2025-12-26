'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Package, Calendar, DollarSign, Eye, Filter, Search, ChevronRight, Sparkles } from 'lucide-react';

export default function OrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/orders');
        const data = await response.json();
        
        if (data.success) {
          setOrders(data.data);
        }
      } catch (error) {
        console.error('Error fetching orders:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  // Filter orders
  const filteredOrders = orders.filter(order => {
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    const matchesSearch = 
      order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerName?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Confirmed':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Processing':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Shipped':
        return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      case 'Delivered':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Cancelled':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  // Format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Animation Variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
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
      <div className="min-h-screen bg-[#F4EDE4] flex items-center justify-center">
        <motion.div 
          className="w-16 h-16 border-4 border-[#DCC6A5] border-t-transparent rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4EDE4] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          className="mb-8"
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
        >
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="w-8 h-8 text-[#DCC6A5]" />
            <h1 
              className="text-3xl sm:text-4xl font-serif text-[#DCC6A5]"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              All Orders
            </h1>
          </div>
          <p className="text-[#4B4B4B]">
            Manage and track all customer orders
          </p>
        </motion.div>

        {/* Stats Cards */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          {[
            {
              title: 'Total Orders',
              value: orders.length,
              icon: Package,
              color: 'bg-blue-100 text-blue-600'
            },
            {
              title: 'Pending',
              value: orders.filter(o => o.status === 'Pending').length,
              icon: Calendar,
              color: 'bg-yellow-100 text-yellow-600'
            },
            {
              title: 'Delivered',
              value: orders.filter(o => o.status === 'Delivered').length,
              icon: Package,
              color: 'bg-green-100 text-green-600'
            },
            {
              title: 'Revenue',
              value: `Rs ${orders.reduce((sum, o) => sum + o.total, 0).toLocaleString('en-IN')}`,
              icon: DollarSign,
              color: 'bg-purple-100 text-purple-600'
            }
          ].map((stat, index) => (
            <motion.div 
              key={index}
              className="bg-white p-6 rounded-lg border border-[#DCC6A5]/20 shadow-sm"
              variants={scaleIn}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <div className="flex items-center justify-between mb-2">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <p className="text-2xl font-bold text-[#000000]">{stat.value}</p>
              </div>
              <p className="text-[#4B4B4B] text-sm">{stat.title}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Filters & Search */}
        <motion.div 
          className="bg-white p-6 rounded-lg border border-[#DCC6A5]/20 shadow-sm mb-8"
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
        >
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#4B4B4B] w-5 h-5" />
              <input
                type="text"
                placeholder="Search by order number or customer name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-[#DCC6A5]/30 rounded-lg focus:outline-none focus:border-[#DCC6A5] transition-colors"
              />
            </div>

            {/* Status Filter */}
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-[#4B4B4B]" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-3 border border-[#DCC6A5]/30 rounded-lg focus:outline-none focus:border-[#DCC6A5] bg-white transition-colors"
              >
                <option value="all">All Status</option>
                <option value="Pending">Pending</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Processing">Processing</option>
                <option value="Shipped">Shipped</option>
                <option value="Delivered">Delivered</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
          </div>
        </motion.div>

        {/* Orders List */}
        {filteredOrders.length === 0 ? (
          <motion.div 
            className="bg-white rounded-lg border border-[#DCC6A5]/20 p-12 text-center"
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
          >
            <Package className="w-16 h-16 text-[#DCC6A5]/30 mx-auto mb-4" />
            <h3 
              className="text-xl font-serif text-[#000000] mb-2"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              No Orders Found
            </h3>
            <p className="text-[#4B4B4B]">
              {searchQuery || statusFilter !== 'all' 
                ? 'Try adjusting your filters' 
                : 'No orders have been placed yet'}
            </p>
          </motion.div>
        ) : (
          <motion.div 
            className="space-y-4"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            {filteredOrders.map((order) => (
              <motion.div
                key={order._id}
                className="bg-white rounded-lg border border-[#DCC6A5]/20 shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden"
                variants={scaleIn}
                whileHover={{ y: -2 }}
              >
                <div className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    {/* Order Info */}
                    <div className="flex-1">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-[#DCC6A5]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Package className="w-6 h-6 text-[#DCC6A5]" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-[#000000] text-lg">
                              {order.orderNumber}
                            </h3>
                            <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(order.status)}`}>
                              {order.status}
                            </span>
                          </div>
                          <p className="text-[#4B4B4B] mb-2">
                            {order.customerName || `${order.customer?.firstName} ${order.customer?.lastName}`}
                          </p>
                          <div className="flex flex-wrap items-center gap-4 text-sm text-[#4B4B4B]">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {formatDate(order.orderDate)}
                            </span>
                            <span className="flex items-center gap-1">
                              <Package className="w-4 h-4" />
                              {order.items?.length || 0} items
                            </span>
                            <span className="flex items-center gap-1 font-semibold text-[#DCC6A5]">
                              <DollarSign className="w-4 h-4" />
                              Rs {order.total.toLocaleString('en-IN')}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Action Button */}
                    <Link href={`/orders/${order._id}`}>
                      <motion.button
                        className="bg-[#DCC6A5] hover:bg-[#d4ba92] text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2 whitespace-nowrap"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Eye className="w-5 h-5" />
                        View Details
                      </motion.button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Pagination Info */}
        {filteredOrders.length > 0 && (
          <motion.div 
            className="mt-8 text-center text-[#4B4B4B]"
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
          >
            <p>
              Showing {filteredOrders.length} of {orders.length} orders
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}