import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { clothService } from '../services';
import BookingModal from '../components/BookingModal';
import { formatCurrency, getCategoryColor, getCategoryEmoji } from '../utils/helpers';
import useAuthStore from '../context/authStore';

const ProductDetailPage = () => {
  const { id } = useParams();
  const [cloth, setCloth] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    const fetchCloth = async () => {
      try {
        setLoading(true);
        const res = await clothService.getById(id);
        setCloth(res.data.cloth);
      } catch (err) {
        setError('Item not found or unavailable.');
      } finally {
        setLoading(false);
      }
    };
    fetchCloth();
  }, [id]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-12 h-12 rounded-full border-4 border-purple-300 border-t-purple-600 animate-spin" />
    </div>
  );

  if (error) return (
    <div className="min-h-screen flex items-center justify-center flex-col gap-4">
      <div className="text-6xl">😕</div>
      <p className="text-gray-500">{error}</p>
      <Link to="/clothes" className="btn-primary">Back to Browse</Link>
    </div>
  );

  if (!cloth) return null;

  const { title, description, category, size, pricePerDay, availability, imageUrl, brand, color, material } = cloth;

  return (
    <div className="min-h-screen bg-fog pt-20">
      {/* Breadcrumb */}
      <div className="page-container pt-6 pb-2">
        <nav className="flex items-center gap-2 text-sm text-gray-400">
          <Link to="/" className="hover:text-purple-600 transition-colors">Home</Link>
          <span>/</span>
          <Link to="/clothes" className="hover:text-purple-600 transition-colors">Browse</Link>
          <span>/</span>
          <span className="text-gray-700 font-medium truncate max-w-xs">{title}</span>
        </nav>
      </div>

      <div className="page-container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden aspect-[3/4] bg-white shadow-card">
              <img
                src={imageUrl}
                alt={title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = `https://picsum.photos/seed/${id}/600/800`;
                }}
              />
            </div>

            {/* Badge */}
            <div className="absolute top-4 left-4">
              <span className={`badge border ${availability ? 'badge-available' : 'badge-unavailable'}`}>
                {availability ? '● Available to Rent' : '● Currently Unavailable'}
              </span>
            </div>
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col justify-center"
          >
            {/* Category */}
            <div className="flex items-center gap-3 mb-4">
              <span className={`badge border ${getCategoryColor(category)}`}>
                {getCategoryEmoji(category)} {category}
              </span>
              <span className="text-sm text-gray-400">Size {size}</span>
            </div>

            {/* Title & Brand */}
            {brand && <p className="text-sm text-purple-600 font-medium mb-1">{brand}</p>}
            <h1 className="font-display text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-4">
              {title}
            </h1>

            {/* Price */}
            <div className="flex items-end gap-3 mb-6">
              <span className="text-4xl font-bold gradient-text">{formatCurrency(pricePerDay)}</span>
              <span className="text-gray-400 mb-1">per day</span>
            </div>

            {/* Description */}
            <p className="text-gray-600 leading-relaxed mb-6">{description}</p>

            {/* Details grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { label: 'Category', value: category },
                { label: 'Size', value: size },
                { label: 'Color', value: color || 'N/A' },
                { label: 'Material', value: material || 'N/A' },
              ].map(({ label, value }) => (
                <div key={label} className="bg-white rounded-xl p-3 border border-gray-100">
                  <p className="text-xs text-gray-400 mb-0.5 uppercase tracking-wide">{label}</p>
                  <p className="text-sm font-semibold text-gray-800 capitalize">{value}</p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex gap-4">
              {availability ? (
                <button
                  onClick={() => setBookingOpen(true)}
                  id="rent-btn"
                  className="btn-primary flex-1 py-4 text-base"
                >
                  ✨ Rent This Look
                </button>
              ) : (
                <div className="flex-1 px-6 py-4 bg-gray-100 rounded-full text-center text-gray-500 font-medium">
                  Currently Unavailable
                </div>
              )}
              <Link to="/clothes" className="btn-secondary px-6 py-4">
                ← Browse More
              </Link>
            </div>

            {/* Success banner */}
            {bookingSuccess && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl p-4 text-sm font-medium"
              >
                ✅ Booking confirmed! Check your dashboard for details.
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Booking Modal */}
      {cloth && (
        <BookingModal
          cloth={cloth}
          isOpen={bookingOpen}
          onClose={() => setBookingOpen(false)}
          onSuccess={() => {
            setBookingOpen(false);
            setBookingSuccess(true);
          }}
        />
      )}
    </div>
  );
};

export default ProductDetailPage;
