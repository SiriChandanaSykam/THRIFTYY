import { differenceInDays, format, parseISO } from 'date-fns';

export const formatDate = (date) => {
  if (!date) return '';
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, 'MMM dd, yyyy');
};

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

export const calculateTotalDays = (startDate, endDate) => {
  if (!startDate || !endDate) return 0;
  const start = typeof startDate === 'string' ? parseISO(startDate) : startDate;
  const end = typeof endDate === 'string' ? parseISO(endDate) : endDate;
  return Math.max(1, differenceInDays(end, start));
};

export const calculateTotalPrice = (pricePerDay, startDate, endDate) => {
  const days = calculateTotalDays(startDate, endDate);
  return days * pricePerDay;
};

export const getCategoryColor = (category) => {
  const colors = {
    wedding: 'bg-rose-50 text-rose-700 border-rose-200',
    party: 'bg-pink-50 text-pink-700 border-pink-200',
    ethnic: 'bg-amber-50 text-amber-700 border-amber-200',
    casual: 'bg-sky-50 text-sky-700 border-sky-200',
    festive: 'bg-orange-50 text-orange-700 border-orange-200',
    designer: 'bg-violet-50 text-violet-700 border-violet-200',
  };
  return colors[category] || 'bg-gray-50 text-gray-700 border-gray-200';
};

export const getCategoryEmoji = (category) => {
  const emojis = {
    wedding: '💍',
    party: '🎉',
    ethnic: '🪷',
    casual: '👗',
    festive: '✨',
    designer: '👑',
  };
  return emojis[category] || '👗';
};

export const getStatusColor = (status) => {
  const colors = {
    booked: 'bg-blue-50 text-blue-700 border-blue-200',
    cancelled: 'bg-gray-100 text-gray-600 border-gray-200',
    returned: 'bg-purple-50 text-purple-700 border-purple-200',
  };
  return colors[status] || 'bg-gray-50 text-gray-700 border-gray-200';
};

export const truncate = (str, n = 80) => {
  if (!str || str.length <= n) return str;
  return str.slice(0, n) + '...';
};
