import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { bookingService } from '../services';
import { formatCurrency, calculateTotalDays, calculateTotalPrice } from '../utils/helpers';
import useAuthStore from '../context/authStore';
import { useNavigate } from 'react-router-dom';

const BookingModal = ({ cloth, isOpen, onClose, onSuccess }) => {
  const { isAuthenticated } = useAuthStore();
  const navigate = useNavigate();
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const today = new Date().toISOString().split('T')[0];
  const totalDays = startDate && endDate ? calculateTotalDays(new Date(startDate), new Date(endDate)) : 0;
  const totalPrice = totalDays > 0 ? calculateTotalPrice(cloth.pricePerDay, new Date(startDate), new Date(endDate)) : 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    if (!startDate || !endDate) {
      setError('Please select both start and end dates');
      return;
    }

    if (new Date(endDate) <= new Date(startDate)) {
      setError('End date must be after start date');
      return;
    }

    try {
      setLoading(true);
      const res = await bookingService.create({
        clothId: cloth._id,
        startDate,
        endDate,
      });
      onSuccess?.(res.data.booking);
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Booking failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setStartDate('');
    setEndDate('');
    setError('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-glow-lg border border-white/60 w-full max-w-md overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-100">
                <div>
                  <h2 className="font-display font-semibold text-xl text-gray-900">Rent this Look</h2>
                  <p className="text-sm text-gray-500 mt-0.5">{cloth.title}</p>
                </div>
                <button
                  onClick={handleClose}
                  className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 transition-colors"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-5">
                {/* Price info */}
                <div className="bg-purple-50 rounded-2xl p-4 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-purple-600 font-medium">Rental Rate</p>
                    <p className="text-2xl font-bold text-purple-800">{formatCurrency(cloth.pricePerDay)}<span className="text-sm font-normal">/day</span></p>
                  </div>
                  <div className="text-4xl">👗</div>
                </div>

                {/* Date pickers */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Start Date</label>
                    <input
                      type="date"
                      min={today}
                      value={startDate}
                      onChange={(e) => {
                        setStartDate(e.target.value);
                        if (endDate && e.target.value >= endDate) setEndDate('');
                      }}
                      className="input-field"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">End Date</label>
                    <input
                      type="date"
                      min={startDate || today}
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="input-field"
                      required
                    />
                  </div>
                </div>

                {/* Summary */}
                <AnimatePresence>
                  {totalDays > 0 && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="bg-gradient-to-r from-purple-50 to-violet-50 rounded-2xl p-4 border border-purple-100"
                    >
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-gray-600">Duration</span>
                        <span className="font-semibold text-gray-800">{totalDays} day{totalDays > 1 ? 's' : ''}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Total Amount</span>
                        <span className="text-xl font-bold gradient-text">{formatCurrency(totalPrice)}</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Error */}
                <AnimatePresence>
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded-xl p-3"
                    >
                      {error}
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  type="submit"
                  disabled={loading || !startDate || !endDate}
                  className="btn-primary w-full py-3.5 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Booking...
                    </span>
                  ) : (
                    '✓ Confirm Booking'
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default BookingModal;
