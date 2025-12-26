'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Package, MapPin, Phone, Mail, Calendar, DollarSign, Sparkles, Save } from 'lucide-react';

export default function OrderDetailPage() {
  const params = useParams();
  const router = useRouter();
  const orderId = params.id as string;

  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [newStatus, setNewStatus] = useState('');

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        setLoading(true);
        const response = await fetch(`/api/orders?orderId=${orderId}`);
        const data = await response.json();
        
        if (data.success) {
          setOrder(data.data);
          setNewStatus(data.data.status);
        }
      } catch (error) {
        console.error('Error fetching order:', error);
      } finally {
        setLoading(false);
      }
    };

    if (orderId) {
      fetchOrder();
    }
  }, [orderId]);

  const handleUpdateStatus = async () => {
    if (updating || newStatus === order.status) return;

    setUpdating(true);
    try {
      const response = await fetch(`/api/orders/${orderId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: newStatus }),
      });

      const data = await response.json();
      if (data.success) {
        setOrder(data.data);
        alert('Order status updated successfully!');
      } else {
        alert('Failed to update status');
      }
    } catch (error) {
      console.error('Error updating status:', error);
      alert('Error updating status');
    } finally {
      setUpdating(false);
    }
  };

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

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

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

  if (!order) {
    return (
      <div className="min-h-screen bg-[#F4EDE4] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl font-serif text-[#DCC6A5] mb-4">Order Not Found</h1>
          <Link href="/orders">
            <button className="bg-[#DCC6A5] hover:bg-[#d4ba92] text-white px-8 py-3 rounded-lg">
              Back to Orders
            </button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4EDE4] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          className="mb-8"
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
        >
          <Link
            href="/orders"
            className="inline-flex items-center space-x-2 text-[#4B4B4B] hover:text-[#DCC6A5] mb-4 transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Back to Orders</span>
          </Link>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Sparkles className="w-8 h-8 text-[#DCC6A5]" />
                <h1 
                  className="text-3xl sm:text-4xl font-serif text-[#DCC6A5]"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  Order Details
                </h1>
              </div>
              <p className="text-[#4B4B4B]">{order.orderNumber}</p>
            </div>
            <span className={`px-4 py-2 rounded-full text-sm font-medium border ${getStatusColor(order.status)}`}>
              {order.status}
            </span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Customer Information */}
            <motion.div 
              className="bg-white rounded-lg border border-[#DCC6A5]/20 shadow-sm p-6"
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
            >
              <h2 
                className="text-xl font-serif text-[#DCC6A5] mb-4"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Customer Information
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Contact Info */}
                <div>
                  <h3 className="font-semibold text-[#000000] mb-3">Contact Details</h3>
                  <div className="space-y-2 text-[#4B4B4B]">
                    <p className="font-medium text-[#000000]">
                      {order.customer.firstName} {order.customer.lastName}
                    </p>
                    <p className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-[#DCC6A5]" />
                      {order.customer.email}
                    </p>
                    <p className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-[#DCC6A5]" />
                      {order.customer.phone}
                    </p>
                  </div>
                </div>

                {/* Delivery Address */}
                <div>
                  <h3 className="font-semibold text-[#000000] mb-3 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-[#DCC6A5]" />
                    Delivery Address
                  </h3>
                  <div className="text-[#4B4B4B] space-y-1">
                    <p>{order.customer.address.street}</p>
                    <p>{order.customer.address.city}, {order.customer.address.state}</p>
                    <p>{order.customer.address.zipCode}</p>
                    <p>{order.customer.address.country}</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Order Items */}
            <motion.div 
              className="bg-white rounded-lg border border-[#DCC6A5]/20 shadow-sm p-6"
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
            >
              <h2 
                className="text-xl font-serif text-[#DCC6A5] mb-4"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Order Items
              </h2>

              <div className="space-y-4">
                {order.items.map((item: any, index: number) => (
                  <div key={index} className="flex gap-4 pb-4 border-b border-[#DCC6A5]/20 last:border-b-0">
                    <img 
                      src={item.image}
                      alt={item.productName}
                      className="w-20 h-20 object-cover rounded-lg border border-[#DCC6A5]/20"
                    />
                    <div className="flex-1">
                      <h4 className="font-medium text-[#000000] mb-1">{item.productName}</h4>
                      <p className="text-sm text-[#4B4B4B]">Quantity: {item.quantity}</p>
                      <p className="text-sm text-[#4B4B4B]">
                        Price: Rs {item.price.toLocaleString('en-IN')}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-[#DCC6A5]">
                        Rs {(item.price * item.quantity).toLocaleString('en-IN')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Order Summary */}
            <motion.div 
              className="bg-white rounded-lg border border-[#DCC6A5]/20 shadow-sm p-6"
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
            >
              <h2 
                className="text-xl font-serif text-[#DCC6A5] mb-4"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Order Summary
              </h2>

              <div className="space-y-3 mb-4">
                <div className="flex items-center gap-2 text-[#4B4B4B]">
                  <Calendar className="w-4 h-4 text-[#DCC6A5]" />
                  <span className="text-sm">{formatDate(order.orderDate)}</span>
                </div>
                <div className="flex items-center gap-2 text-[#4B4B4B]">
                  <Package className="w-4 h-4 text-[#DCC6A5]" />
                  <span className="text-sm">{order.items.length} items</span>
                </div>
                <div className="flex items-center gap-2 text-[#4B4B4B]">
                  <DollarSign className="w-4 h-4 text-[#DCC6A5]" />
                  <span className="text-sm">{order.paymentMethod}</span>
                </div>
              </div>

              <div className="border-t border-[#DCC6A5]/30 pt-4 space-y-2">
                <div className="flex justify-between text-[#4B4B4B]">
                  <span>Subtotal</span>
                  <span>Rs {order.subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-[#4B4B4B]">
                  <span>Shipping</span>
                  <span className="text-green-600">Free</span>
                </div>
                <div className="flex justify-between text-xl font-semibold text-[#000000] pt-2 border-t border-[#DCC6A5]/30">
                  <span>Total</span>
                  <span className="text-[#DCC6A5]">Rs {order.total.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </motion.div>

            {/* Update Status */}
            <motion.div 
              className="bg-white rounded-lg border border-[#DCC6A5]/20 shadow-sm p-6"
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
            >
              <h2 
                className="text-xl font-serif text-[#DCC6A5] mb-4"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Update Status
              </h2>

              <div className="space-y-4">
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                  className="w-full px-4 py-3 border border-[#DCC6A5]/30 rounded-lg focus:outline-none focus:border-[#DCC6A5] bg-white transition-colors"
                >
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Processing">Processing</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Cancelled">Cancelled</option>
                </select>

                <motion.button
                  onClick={handleUpdateStatus}
                  disabled={updating || newStatus === order.status}
                  className="w-full bg-[#DCC6A5] hover:bg-[#d4ba92] text-white py-3 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  whileHover={{ scale: updating ? 1 : 1.02 }}
                  whileTap={{ scale: updating ? 1 : 0.98 }}
                >
                  <Save className="w-5 h-5" />
                  {updating ? 'Updating...' : 'Update Status'}
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}