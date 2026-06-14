import React, { useState, useEffect } from 'react';
import { getOrders, updateOrderStatus, getStats } from '../utils/db';
import { Package, TrendingUp, CheckCircle, Clock, XCircle, Search, RefreshCw, Eye } from 'lucide-react';

export default function AdminDashboard({ setPage }) {
  const [passcode, setPasscode] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState('');

  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);

  // Simple passcode for demo/admin purposes
  const SECRET_PASSCODE = 'BakeHome2026';

  const handleLogin = (e) => {
    e.preventDefault();
    if (passcode === SECRET_PASSCODE) {
      setIsAuthenticated(true);
      fetchDashboardData();
    } else {
      setError('Invalid passcode. Try again.');
    }
  };

  const fetchDashboardData = async () => {
    setIsLoading(true);
    try {
      const [ordersData, statsData] = await Promise.all([
        getOrders(),
        getStats()
      ]);
      setOrders(ordersData);
      setStats(statsData);
    } catch (err) {
      console.error("Failed to load dashboard:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      const updatedList = await updateOrderStatus(orderId, newStatus);
      setOrders(updatedList);
      // Refresh stats
      const newStats = await getStats();
      setStats(newStats);
      
      if (selectedOrder && selectedOrder.order_id === orderId) {
        setSelectedOrder({ ...selectedOrder, status: newStatus });
      }
    } catch (err) {
      alert("Failed to update status.");
    }
  };

  const filteredOrders = orders.filter(o => 
    o.order_id.toLowerCase().includes(searchTerm.toLowerCase()) || 
    o.customer_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    o.mobile.includes(searchTerm)
  );

  const getStatusColor = (status) => {
    switch(status) {
      case 'Pending': return 'bg-amber-100 text-amber-800';
      case 'Confirmed': return 'bg-blue-100 text-blue-800';
      case 'Preparing': return 'bg-purple-100 text-purple-800';
      case 'Ready For Delivery': return 'bg-emerald-100 text-emerald-800';
      case 'Delivered': return 'bg-gray-100 text-gray-800';
      case 'Cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto mt-24 mb-32 px-4 animate-fade-in">
        <div className="glass-card p-10 text-center space-y-6">
          <div className="mx-auto w-16 h-16 bg-primary-50 text-primary-600 rounded-full flex items-center justify-center mb-4">
            <Package className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-bakery-chocolate">Admin Login</h2>
          <p className="text-gray-500 text-sm">Enter the secret passcode to access the order dashboard.</p>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <input 
                type="password" 
                value={passcode} 
                onChange={(e) => { setPasscode(e.target.value); setError(''); }}
                className="input-field text-center tracking-widest text-lg" 
                placeholder="••••••••"
                required
              />
              {error && <p className="text-red-500 text-xs mt-2">{error}</p>}
            </div>
            <button type="submit" className="btn-primary w-full py-3">Login</button>
          </form>
          <p className="text-[10px] text-gray-400">Passcode is set to: BakeHome2026</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in">
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-bakery-chocolate">Dashboard</h1>
          <p className="text-gray-500">Manage your orders and business performance.</p>
        </div>
        <div className="flex gap-3">
          <button onClick={fetchDashboardData} className="btn-secondary py-2 flex items-center gap-2">
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} /> Refresh
          </button>
          <button onClick={() => { setIsAuthenticated(false); setPasscode(''); }} className="px-4 py-2 text-red-600 font-semibold hover:bg-red-50 rounded-xl transition-colors">
            Logout
          </button>
        </div>
      </div>

      {/* Stats Row */}
      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-bakery-pink/10 flex items-center gap-4">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl"><TrendingUp className="w-6 h-6"/></div>
            <div>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Total Orders</p>
              <h3 className="text-2xl font-black text-bakery-chocolate">{stats.total}</h3>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-bakery-pink/10 flex items-center gap-4">
            <div className="p-3 bg-amber-50 text-amber-600 rounded-xl"><Clock className="w-6 h-6"/></div>
            <div>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Pending</p>
              <h3 className="text-2xl font-black text-bakery-chocolate">{stats.pending}</h3>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-bakery-pink/10 flex items-center gap-4">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl"><CheckCircle className="w-6 h-6"/></div>
            <div>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Delivered</p>
              <h3 className="text-2xl font-black text-bakery-chocolate">{stats.delivered}</h3>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-bakery-pink/10 flex items-center gap-4">
            <div className="p-3 bg-red-50 text-red-600 rounded-xl"><XCircle className="w-6 h-6"/></div>
            <div>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Cancelled</p>
              <h3 className="text-2xl font-black text-bakery-chocolate">{stats.cancelled}</h3>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Orders List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl shadow-premium border border-bakery-pink/10 overflow-hidden flex flex-col h-[700px]">
            <div className="p-6 border-b border-bakery-pink/10 flex justify-between items-center bg-gray-50/50">
              <h3 className="font-bold text-lg text-bakery-chocolate">Recent Orders</h3>
              <div className="relative">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input 
                  type="text" 
                  placeholder="Search orders..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 pr-4 py-2 border border-gray-200 rounded-full text-sm focus:outline-none focus:border-primary-400 w-48 sm:w-64"
                />
              </div>
            </div>

            <div className="overflow-y-auto flex-grow p-0">
              {filteredOrders.length === 0 ? (
                <div className="text-center py-20 text-gray-400">No orders found.</div>
              ) : (
                <ul className="divide-y divide-gray-100">
                  {filteredOrders.map(order => (
                    <li 
                      key={order.order_id} 
                      onClick={() => setSelectedOrder(order)}
                      className={`p-6 hover:bg-primary-50 cursor-pointer transition-colors ${selectedOrder?.order_id === order.order_id ? 'bg-primary-50 border-l-4 border-primary-500' : ''}`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <span className="font-bold text-bakery-chocolate text-sm block mb-1">{order.order_id}</span>
                          <span className="text-gray-900 font-semibold block">{order.customer_name}</span>
                          <span className="text-gray-500 text-xs block">{order.mobile}</span>
                        </div>
                        <div className="text-right">
                          <span className={`px-2.5 py-1 text-[10px] font-bold rounded-full uppercase tracking-wider block mb-2 w-max ml-auto ${getStatusColor(order.status)}`}>
                            {order.status}
                          </span>
                          <span className="text-gray-400 text-xs block">{new Date(order.created_at).toLocaleDateString()}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 mt-3">
                        <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded text-xs truncate max-w-[200px]">{order.product_name}</span>
                        <span className="text-xs font-bold text-gray-400">•</span>
                        <span className="text-xs text-gray-500 font-semibold">{order.delivery_date}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        {/* Order Details Panel */}
        <div className="lg:col-span-1">
          {selectedOrder ? (
            <div className="bg-white rounded-3xl shadow-premium border border-bakery-pink/10 p-6 sticky top-24 space-y-6">
              <div className="flex justify-between items-start border-b border-gray-100 pb-4">
                <div>
                  <h3 className="font-bold text-xl text-bakery-chocolate">{selectedOrder.order_id}</h3>
                  <p className="text-sm text-gray-400">{new Date(selectedOrder.created_at).toLocaleString()}</p>
                </div>
                <span className={`px-3 py-1 text-[10px] font-bold rounded-full uppercase tracking-wider ${getStatusColor(selectedOrder.status)}`}>
                  {selectedOrder.status}
                </span>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">Customer Details</p>
                  <p className="font-semibold text-gray-800">{selectedOrder.customer_name}</p>
                  <div className="flex gap-2 mt-1">
                    <a href={`tel:${selectedOrder.mobile}`} className="text-sm text-primary-600 hover:underline">{selectedOrder.mobile}</a>
                    <span className="text-gray-300">|</span>
                    <a href={`https://wa.me/${selectedOrder.mobile}`} target="_blank" rel="noreferrer" className="text-sm text-emerald-600 hover:underline">WhatsApp</a>
                  </div>
                  {selectedOrder.email && <p className="text-sm text-gray-500 mt-1">{selectedOrder.email}</p>}
                </div>

                <div>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">Product Details</p>
                  <p className="font-semibold text-gray-800">{selectedOrder.product_name}</p>
                  <div className="flex gap-2 mt-1 flex-wrap">
                    <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded text-xs">{selectedOrder.category}</span>
                    <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded text-xs">{selectedOrder.weight}</span>
                    {selectedOrder.flavor && <span className="bg-amber-50 text-amber-700 px-2 py-0.5 rounded text-xs">{selectedOrder.flavor}</span>}
                  </div>
                </div>

                <div>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">Delivery Info</p>
                  <p className="text-sm font-semibold text-gray-800">{selectedOrder.delivery_date} • {selectedOrder.delivery_time}</p>
                  <p className="text-sm text-gray-600 mt-1 bg-gray-50 p-2 rounded border border-gray-100">{selectedOrder.delivery_address}</p>
                </div>

                {selectedOrder.notes && (
                  <div>
                    <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">Customization Notes</p>
                    <p className="text-sm text-amber-800 bg-amber-50 p-3 rounded-xl italic">{selectedOrder.notes}</p>
                  </div>
                )}
              </div>

              <div className="border-t border-gray-100 pt-6 mt-6 space-y-3">
                <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-2">Update Status</p>
                <div className="grid grid-cols-2 gap-2">
                  <button onClick={() => handleStatusChange(selectedOrder.order_id, 'Pending')} className="px-3 py-2 text-xs font-bold rounded-lg border border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100 transition-colors">Pending</button>
                  <button onClick={() => handleStatusChange(selectedOrder.order_id, 'Confirmed')} className="px-3 py-2 text-xs font-bold rounded-lg border border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors">Confirmed</button>
                  <button onClick={() => handleStatusChange(selectedOrder.order_id, 'Preparing')} className="px-3 py-2 text-xs font-bold rounded-lg border border-purple-200 bg-purple-50 text-purple-700 hover:bg-purple-100 transition-colors">Preparing</button>
                  <button onClick={() => handleStatusChange(selectedOrder.order_id, 'Ready For Delivery')} className="px-3 py-2 text-xs font-bold rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors">Ready</button>
                  <button onClick={() => handleStatusChange(selectedOrder.order_id, 'Delivered')} className="px-3 py-2 text-xs font-bold rounded-lg border border-gray-200 bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors">Delivered</button>
                  <button onClick={() => handleStatusChange(selectedOrder.order_id, 'Cancelled')} className="px-3 py-2 text-xs font-bold rounded-lg border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 transition-colors">Cancelled</button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-gray-50 border border-gray-100 rounded-3xl p-10 flex flex-col items-center justify-center text-center h-[700px]">
              <Eye className="w-12 h-12 text-gray-300 mb-4" />
              <p className="text-gray-500 font-medium">Select an order from the list to view its complete details here.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
