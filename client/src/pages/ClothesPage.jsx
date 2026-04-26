import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { clothService } from '../services';
import ClothCard from '../components/ClothCard';
import { getCategoryEmoji } from '../utils/helpers';

const CATEGORIES = ['wedding', 'party', 'ethnic', 'casual', 'festive', 'designer'];
const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

const ClothesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [clothes, setClothes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [size, setSize] = useState(searchParams.get('size') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');

  const fetchClothes = async () => {
    try {
      setLoading(true);
      const params = {};
      if (search) params.search = search;
      if (category) params.category = category;
      if (size) params.size = size;
      if (maxPrice) params.maxPrice = maxPrice;

      const res = await clothService.getAll(params);
      setClothes(res.data.clothes);
    } catch (err) {
      setError('Failed to load clothes. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClothes();
  }, [search, category, size, maxPrice]);

  const updateFilter = (key, value) => {
    const params = {};
    if (search && key !== 'search') params.search = search;
    if (category && key !== 'category') params.category = category;
    if (size && key !== 'size') params.size = size;
    if (maxPrice && key !== 'maxPrice') params.maxPrice = maxPrice;
    if (value) params[key] = value;
    setSearchParams(params);
    if (key === 'search') setSearch(value);
    if (key === 'category') setCategory(value);
    if (key === 'size') setSize(value);
    if (key === 'maxPrice') setMaxPrice(value);
  };

  const clearFilters = () => {
    setSearch('');
    setCategory('');
    setSize('');
    setMaxPrice('');
    setSearchParams({});
  };

  const hasFilters = search || category || size || maxPrice;

  return (
    <div className="min-h-screen bg-fog pt-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="page-container py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="section-title mb-1">Browse Collection</h1>
            <p className="text-gray-500">
              {loading ? 'Loading...' : `${clothes.length} items available`}
            </p>
          </motion.div>
        </div>
      </div>

      <div className="page-container py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="card-glass p-6 sticky top-24">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-semibold text-gray-900">Filters</h3>
                {hasFilters && (
                  <button
                    onClick={clearFilters}
                    className="text-xs text-purple-600 hover:underline"
                  >
                    Clear all
                  </button>
                )}
              </div>

              {/* Search */}
              <div className="mb-5">
                <label className="block text-xs font-medium text-gray-600 mb-2 uppercase tracking-wide">Search</label>
                <input
                  type="text"
                  placeholder="Search outfits..."
                  value={search}
                  onChange={(e) => updateFilter('search', e.target.value)}
                  className="input-field text-sm"
                />
              </div>

              {/* Category */}
              <div className="mb-5">
                <label className="block text-xs font-medium text-gray-600 mb-2 uppercase tracking-wide">Category</label>
                <div className="space-y-1.5">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => updateFilter('category', category === cat ? '' : cat)}
                      className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                        category === cat
                          ? 'bg-purple-100 text-purple-700 font-medium'
                          : 'text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      <span>{getCategoryEmoji(cat)}</span>
                      <span className="capitalize">{cat}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Size */}
              <div className="mb-5">
                <label className="block text-xs font-medium text-gray-600 mb-2 uppercase tracking-wide">Size</label>
                <div className="flex flex-wrap gap-2">
                  {SIZES.map((s) => (
                    <button
                      key={s}
                      onClick={() => updateFilter('size', size === s ? '' : s)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                        size === s
                          ? 'bg-purple-600 text-white border-purple-600'
                          : 'border-gray-200 text-gray-600 hover:border-purple-300'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Max Price */}
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-2 uppercase tracking-wide">
                  Max Price/Day: {maxPrice ? `₹${maxPrice}` : 'Any'}
                </label>
                <input
                  type="range"
                  min="100"
                  max="3000"
                  step="100"
                  value={maxPrice || 3000}
                  onChange={(e) => updateFilter('maxPrice', e.target.value === '3000' ? '' : e.target.value)}
                  className="w-full accent-purple-600"
                />
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>₹100</span>
                  <span>₹3000</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Grid */}
          <div className="flex-1">
            {/* Active filter chips */}
            {hasFilters && (
              <div className="flex flex-wrap gap-2 mb-6">
                {category && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-xs font-medium">
                    {getCategoryEmoji(category)} {category}
                    <button onClick={() => updateFilter('category', '')} className="ml-1 hover:text-purple-900">✕</button>
                  </span>
                )}
                {size && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-xs font-medium">
                    Size {size}
                    <button onClick={() => updateFilter('size', '')} className="ml-1 hover:text-purple-900">✕</button>
                  </span>
                )}
                {search && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-xs font-medium">
                    "{search}"
                    <button onClick={() => updateFilter('search', '')} className="ml-1 hover:text-purple-900">✕</button>
                  </span>
                )}
              </div>
            )}

            {/* States */}
            {loading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="bg-white rounded-2xl overflow-hidden animate-pulse">
                    <div className="aspect-[3/4] bg-gray-200" />
                    <div className="p-4 space-y-2">
                      <div className="h-3 bg-gray-200 rounded w-2/3" />
                      <div className="h-4 bg-gray-200 rounded" />
                      <div className="h-3 bg-gray-200 rounded w-1/2" />
                    </div>
                  </div>
                ))}
              </div>
            ) : error ? (
              <div className="text-center py-20">
                <p className="text-red-500 text-lg">{error}</p>
                <button onClick={fetchClothes} className="btn-primary mt-4">Retry</button>
              </div>
            ) : clothes.length === 0 ? (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">👗</div>
                <h3 className="font-display text-xl font-semibold text-gray-800 mb-2">No items found</h3>
                <p className="text-gray-500 mb-6">Try adjusting your filters or search terms.</p>
                <button onClick={clearFilters} className="btn-primary">Clear Filters</button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {clothes.map((cloth, i) => (
                  <ClothCard key={cloth._id} cloth={cloth} index={i} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClothesPage;
