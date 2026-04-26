import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { bookingService } from '../services';
import useAuthStore from '../context/authStore';
import { formatDate, formatCurrency, calculateTotalDays, getStatusColor } from '../utils/helpers';

const DashboardPage = () => {
  const { user } = useAuthStore();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('active');
  const [cancellingId, setCancellingId] = useState(null);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const res = await bookingService.getAll();
      setBookings(res.data.bookings);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleCancel = async (bookingId) => {
    if (!window.confirm('Cancel this booking?')) return;
    try {
      setCancellingId(bookingId);
      await bookingService.cancel(bookingId);
      fetchBookings();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to cancel booking');
    } finally {
      setCancellingId(null);
    }
  };

  const filtered = bookings.filter((b) => {
    if (activeTab === 'active') return b.status === 'booked';
    if (activeTab === 'past') return b.status === 'returned' || b.status === 'cancelled';
    return true;
  });

  const stats = {
    total: bookings.length,
    active: bookings.filter((b) => b.status === 'booked').length,
    returned: bookings.filter((b) => b.status === 'returned').length,
    spent: bookings.filter((b) => b.status !== 'cancelled').reduce((sum, b) => sum + b.totalPrice, 0),
  };

  return (
    <div className="min-h-screen bg-fog pt-20">
      <div className="page-container py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="section-title">
            Welcome, <span className="gradient-text">{user?.name?.split(' ')[0]}</span> ✨
          </h1>
          <p className="text-gray-500 mt-1">Manage your rentals and profile</p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Bookings', value: stats.total, icon: '📋' },
            { label: 'Active Rentals', value: stats.active, icon: '✅' },
            { label: 'Returned', value: stats.returned, icon: '📦' },
            { label: 'Total Spent', value: formatCurrency(stats.spent), icon: '💰' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="card-glass p-5"
            >
              <div className="text-2xl mb-2">{stat.icon}</div>
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Profile card */}
        <div className="card-glass p-6 mb-8">
          <h2 className="font-semibold text-gray-900 mb-4">My Profile</h2>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-400 to-violet-600 flex items-center justify-center text-white text-2xl font-bold">
              {user?.name?.[0]?.toUpperCase()}
            </div>
            <div>
              <p className="font-semibold text-gray-900">{user?.name}</p>
              <p className="text-sm text-gray-500">{user?.email}</p>
              <span className={`mt-1 badge ${user?.role === 'admin' ? 'bg-amber-50 text-amber-700 border border-amber-200' : 'bg-purple-50 text-purple-700 border border-purple-200'}`}>
                {user?.role}
              </span>
            </div>
          </div>
        </div>

        {/* Bookings */}
        <div className="card-glass overflow-hidden">
          {/* Tabs */}
          <div className="flex border-b border-gray-100">
            {[
              { key: 'active', label: 'Active', count: stats.active },
              { key: 'past', label: 'Past', count: stats.returned + (bookings.filter(b => b.status === 'cancelled').length) },
              { key: 'all', label: 'All', count: stats.total },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors border-b-2 ${
                  activeTab === tab.key
                    ? 'border-purple-600 text-purple-700'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.label}
                <span className="px-2 py-0.5 rounded-full bg-gray-100 text-xs">{tab.count}</span>
              </button>
            ))}
          </div>

          <div className="p-6">
            {loading ? (
              <div className="flex justify-center py-12">
                <div className="w-8 h-8 rounded-full border-4 border-purple-200 border-t-purple-600 animate-spin" />
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-5xl mb-4">👗</div>
                <h3 className="font-semibold text-gray-800 mb-2">No bookings yet</h3>
                <p className="text-gray-500 text-sm mb-4">Start renting your perfect look today!</p>
                <Link to="/clothes" className="btn-primary">Browse Collection</Link>
              </div>
            ) : (
              <div className="space-y-4">
                <AnimatePresence>
                  {filtered.map((booking, i) => (
                    <motion.div
                      key={booking._id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-gray-100 hover:border-purple-200 transition-colors"
                    >
                      {/* Image */}
                      <img
                        src={booking.clothId?.imageUrl}
                        alt={booking.clothId?.title}
                        className="w-16 h-20 rounded-xl object-cover flex-shrink-0"
                        onError={(e) => { e.target.src = `https://picsum.photos/seed/${booking.clothId?._id}/200/300`; }}
                      />

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <Link
                          to={`/clothes/${booking.clothId?._id}`}
                          className="font-semibold text-gray-900 text-sm hover:text-purple-600 transition-colors line-clamp-1"
                        >
                          {booking.clothId?.title}
                        </Link>
                        <p className="text-xs text-gray-400 mt-0.5">
                          {formatDate(booking.startDate)} → {formatDate(booking.endDate)}
                          <span className="ml-2 text-gray-500">
                            ({calculateTotalDays(booking.startDate, booking.endDate)} days)
                          </span>
                        </p>
                        <p className="text-sm font-bold text-purple-700 mt-1">{formatCurrency(booking.totalPrice)}</p>
                      </div>

                      {/* Status & Actions */}
                      <div className="flex flex-col items-end gap-2">
                        <span className={`badge border text-xs ${getStatusColor(booking.status)}`}>
                          {booking.status}
                        </span>
                        {booking.status === 'booked' && (
                          <button
                            onClick={() => handleCancel(booking._id)}
                            disabled={cancellingId === booking._id}
                            className="text-xs text-rose-500 hover:text-rose-700 transition-colors font-medium disabled:opacity-50"
                          >
                            {cancellingId === booking._id ? 'Cancelling...' : 'Cancel'}
                          </button>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
