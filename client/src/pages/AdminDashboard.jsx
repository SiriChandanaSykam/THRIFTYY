import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { userService, clothService, bookingService } from '../services';
import { formatDate, formatCurrency, getCategoryColor, getCategoryEmoji, getStatusColor } from '../utils/helpers';

// ── Admin Overview Dashboard ──────────────────────────────────────────────────
const Overview = ({ stats }) => (
  <div>
    <h2 className="font-display text-2xl font-semibold text-gray-900 mb-6">Dashboard Overview</h2>
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {stats.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.07 }}
          className="card-glass p-5"
        >
          <div className="text-3xl mb-3">{s.icon}</div>
          <div className="text-3xl font-bold text-gray-900 mb-1">{s.value}</div>
          <div className="text-sm text-gray-500">{s.label}</div>
        </motion.div>
      ))}
    </div>
  </div>
);

// ── Manage Clothes ────────────────────────────────────────────────────────────
const ManageClothes = () => {
  const [clothes, setClothes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState({
    title: '', description: '', category: 'casual', size: 'M',
    pricePerDay: '', imageUrl: '', brand: '', color: '', material: '', availability: true
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const fetchClothes = async () => {
    try {
      setLoading(true);
      const res = await clothService.getAll();
      setClothes(res.data.clothes);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchClothes(); }, []);

  const openAdd = () => {
    setEditItem(null);
    setForm({ title: '', description: '', category: 'casual', size: 'M', pricePerDay: '', imageUrl: '', brand: '', color: '', material: '', availability: true });
    setShowForm(true);
    setError('');
  };

  const openEdit = (c) => {
    setEditItem(c);
    setForm({ ...c, pricePerDay: c.pricePerDay.toString() });
    setShowForm(true);
    setError('');
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this item?')) return;
    try {
      await clothService.delete(id);
      fetchClothes();
    } catch (err) { alert('Failed to delete'); }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setError('');
    try {
      setSaving(true);
      const payload = { ...form, pricePerDay: Number(form.pricePerDay) };
      if (editItem) {
        await clothService.update(editItem._id, payload);
      } else {
        await clothService.create(payload);
      }
      setShowForm(false);
      fetchClothes();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display text-2xl font-semibold text-gray-900">Manage Clothes</h2>
        <button onClick={openAdd} className="btn-primary">+ Add Item</button>
      </div>

      {showForm && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card-glass p-6 mb-6"
        >
          <h3 className="font-semibold text-gray-900 mb-4">{editItem ? 'Edit Item' : 'Add New Item'}</h3>
          <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-gray-600 mb-1">Title *</label>
              <input value={form.title} onChange={e => setForm({...form, title: e.target.value})} className="input-field" required />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-gray-600 mb-1">Description *</label>
              <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} className="input-field min-h-[80px]" required />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Category</label>
              <select value={form.category} onChange={e => setForm({...form, category: e.target.value})} className="input-field">
                {['wedding','party','ethnic','casual','festive','designer'].map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Size</label>
              <select value={form.size} onChange={e => setForm({...form, size: e.target.value})} className="input-field">
                {['XS','S','M','L','XL','XXL'].map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Price / Day (₹) *</label>
              <input type="number" value={form.pricePerDay} onChange={e => setForm({...form, pricePerDay: e.target.value})} className="input-field" min="1" required />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Brand</label>
              <input value={form.brand} onChange={e => setForm({...form, brand: e.target.value})} className="input-field" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Color</label>
              <input value={form.color} onChange={e => setForm({...form, color: e.target.value})} className="input-field" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Material</label>
              <input value={form.material} onChange={e => setForm({...form, material: e.target.value})} className="input-field" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-gray-600 mb-1">Image URL *</label>
              <input value={form.imageUrl} onChange={e => setForm({...form, imageUrl: e.target.value})} className="input-field" required />
            </div>
            <div className="flex items-center gap-3">
              <input type="checkbox" id="availability" checked={form.availability} onChange={e => setForm({...form, availability: e.target.checked})} className="w-4 h-4 accent-purple-600" />
              <label htmlFor="availability" className="text-sm text-gray-700">Available for rent</label>
            </div>
            {error && <p className="md:col-span-2 text-sm text-rose-600">{error}</p>}
            <div className="md:col-span-2 flex gap-3">
              <button type="submit" disabled={saving} className="btn-primary disabled:opacity-60">
                {saving ? 'Saving...' : editItem ? 'Update Item' : 'Add Item'}
              </button>
              <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
            </div>
          </form>
        </motion.div>
      )}

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="w-8 h-8 rounded-full border-4 border-purple-200 border-t-purple-600 animate-spin" />
        </div>
      ) : (
        <div className="card-glass overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-gray-100">
                <tr>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Item</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Category</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Size</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Price/Day</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
                  <th className="text-right px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {clothes.map((c) => (
                  <tr key={c._id} className="hover:bg-gray-50/60 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <img src={c.imageUrl} alt={c.title} className="w-10 h-12 rounded-lg object-cover" onError={(e) => { e.target.src = `https://picsum.photos/seed/${c._id}/100/120`; }} />
                        <div>
                          <p className="font-medium text-gray-900 line-clamp-1">{c.title}</p>
                          {c.brand && <p className="text-xs text-purple-600">{c.brand}</p>}
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span className={`badge border text-xs ${getCategoryColor(c.category)}`}>{getCategoryEmoji(c.category)} {c.category}</span>
                    </td>
                    <td className="px-5 py-4 text-gray-600">{c.size}</td>
                    <td className="px-5 py-4 font-semibold text-gray-900">{formatCurrency(c.pricePerDay)}</td>
                    <td className="px-5 py-4">
                      <span className={`badge border text-xs ${c.availability ? 'badge-available' : 'badge-unavailable'}`}>
                        {c.availability ? 'Available' : 'Unavailable'}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button onClick={() => openEdit(c)} className="text-xs text-purple-600 hover:underline mr-3">Edit</button>
                      <button onClick={() => handleDelete(c._id)} className="text-xs text-rose-500 hover:underline">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

// ── Manage Bookings ───────────────────────────────────────────────────────────
const ManageBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const res = await bookingService.getAll();
      setBookings(res.data.bookings);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchBookings(); }, []);

  const handleStatus = async (id, status) => {
    try {
      await bookingService.update(id, { status });
      fetchBookings();
    } catch (err) { alert('Failed to update'); }
  };

  return (
    <div>
      <h2 className="font-display text-2xl font-semibold text-gray-900 mb-6">Manage Bookings</h2>
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="w-8 h-8 rounded-full border-4 border-purple-200 border-t-purple-600 animate-spin" />
        </div>
      ) : (
        <div className="card-glass overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-gray-100">
                <tr>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">User</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Item</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Dates</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Total</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
                  <th className="text-right px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Update</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {bookings.map((b) => (
                  <tr key={b._id} className="hover:bg-gray-50/60">
                    <td className="px-5 py-4">
                      <p className="font-medium text-gray-900">{b.userId?.name}</p>
                      <p className="text-xs text-gray-400">{b.userId?.email}</p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-medium text-gray-900 line-clamp-1 max-w-[140px]">{b.clothId?.title}</p>
                    </td>
                    <td className="px-5 py-4 text-gray-600 whitespace-nowrap">
                      {formatDate(b.startDate)} → {formatDate(b.endDate)}
                    </td>
                    <td className="px-5 py-4 font-semibold text-gray-900">{formatCurrency(b.totalPrice)}</td>
                    <td className="px-5 py-4">
                      <span className={`badge border text-xs ${getStatusColor(b.status)}`}>{b.status}</span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <select
                        value={b.status}
                        onChange={(e) => handleStatus(b._id, e.target.value)}
                        className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 bg-white text-gray-700 focus:outline-none focus:border-purple-400"
                      >
                        <option value="booked">Booked</option>
                        <option value="returned">Returned</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

// ── Manage Users ──────────────────────────────────────────────────────────────
const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await userService.getAll();
      setUsers(res.data.users);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchUsers(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this user? This cannot be undone.')) return;
    try {
      await userService.deleteUser(id);
      fetchUsers();
    } catch (err) { alert('Failed to delete user'); }
  };

  return (
    <div>
      <h2 className="font-display text-2xl font-semibold text-gray-900 mb-6">Manage Users</h2>
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="w-8 h-8 rounded-full border-4 border-purple-200 border-t-purple-600 animate-spin" />
        </div>
      ) : (
        <div className="card-glass overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-gray-100">
                <tr>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">User</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Role</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Joined</th>
                  <th className="text-right px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {users.map((u) => (
                  <tr key={u._id} className="hover:bg-gray-50/60">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-400 to-violet-600 flex items-center justify-center text-white text-sm font-bold">
                          {u.name?.[0]?.toUpperCase()}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{u.name}</p>
                          <p className="text-xs text-gray-400">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span className={`badge border text-xs ${u.role === 'admin' ? 'bg-amber-50 text-amber-700 border-amber-200' : 'bg-purple-50 text-purple-700 border-purple-200'}`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-gray-500">{formatDate(u.createdAt)}</td>
                    <td className="px-5 py-4 text-right">
                      {u.role !== 'admin' && (
                        <button onClick={() => handleDelete(u._id)} className="text-xs text-rose-500 hover:underline">Delete</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

// ── Admin Layout ──────────────────────────────────────────────────────────────
const AdminDashboard = () => {
  const [activeSection, setActiveSection] = useState('overview');
  const [statsData, setStatsData] = useState([
    { label: 'Total Users', value: '—', icon: '👥' },
    { label: 'Total Clothes', value: '—', icon: '👗' },
    { label: 'Total Bookings', value: '—', icon: '📋' },
    { label: 'Revenue', value: '—', icon: '💰' },
  ]);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const [usersRes, clothesRes, bookingsRes] = await Promise.all([
          userService.getAll(),
          clothService.getAll(),
          bookingService.getAll(),
        ]);
        const revenue = bookingsRes.data.bookings
          .filter(b => b.status !== 'cancelled')
          .reduce((sum, b) => sum + b.totalPrice, 0);

        setStatsData([
          { label: 'Total Users', value: usersRes.data.count, icon: '👥' },
          { label: 'Total Clothes', value: clothesRes.data.count, icon: '👗' },
          { label: 'Total Bookings', value: bookingsRes.data.count, icon: '📋' },
          { label: 'Revenue', value: formatCurrency(revenue), icon: '💰' },
        ]);
      } catch (err) { console.error(err); }
    };
    loadStats();
  }, []);

  const navItems = [
    { key: 'overview', label: 'Overview', icon: '📊' },
    { key: 'clothes', label: 'Clothes', icon: '👗' },
    { key: 'bookings', label: 'Bookings', icon: '📋' },
    { key: 'users', label: 'Users', icon: '👥' },
  ];

  return (
    <div className="min-h-screen bg-fog pt-20">
      <div className="page-container py-8">
        <div className="flex gap-8">
          {/* Sidebar */}
          <aside className="w-56 flex-shrink-0">
            <div className="card-glass p-4 sticky top-24">
              <div className="flex items-center gap-2 mb-5 px-2">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center">
                  <span className="text-white text-xs font-bold">A</span>
                </div>
                <span className="text-sm font-semibold text-gray-900">Admin Panel</span>
              </div>
              <nav className="space-y-1">
                {navItems.map((item) => (
                  <button
                    key={item.key}
                    onClick={() => setActiveSection(item.key)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      activeSection === item.key
                        ? 'bg-purple-100 text-purple-700'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <span>{item.icon}</span>
                    {item.label}
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Content */}
          <div className="flex-1 min-w-0">
            {activeSection === 'overview' && <Overview stats={statsData} />}
            {activeSection === 'clothes' && <ManageClothes />}
            {activeSection === 'bookings' && <ManageBookings />}
            {activeSection === 'users' && <ManageUsers />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
