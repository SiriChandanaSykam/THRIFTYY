import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import { getCategoryEmoji } from '../utils/helpers';

const Hero3D = lazy(() => import('../components/Hero3D'));

const FEATURES = [
  {
    icon: '✨',
    title: 'Curated Collections',
    description: 'Handpicked premium outfits from India\'s top designers.',
  },
  {
    icon: '📅',
    title: 'Flexible Rentals',
    description: 'Choose your dates. Rent for a day, a week, or longer.',
  },
  {
    icon: '🚚',
    title: 'Hassle-Free Returns',
    description: 'Easy pickup and drop-off. We handle the rest.',
  },
  {
    icon: '♻️',
    title: 'Sustainable Fashion',
    description: 'Look stunning. Reduce waste. Feel good about your choice.',
  },
];

const CATEGORIES = [
  { name: 'wedding', label: 'Wedding' },
  { name: 'party', label: 'Party' },
  { name: 'ethnic', label: 'Ethnic' },
  { name: 'casual', label: 'Casual' },
  { name: 'festive', label: 'Festive' },
  { name: 'designer', label: 'Designer' },
];

const STATS = [
  { value: '500+', label: 'Premium Outfits' },
  { value: '50+', label: 'Top Brands' },
  { value: '10K+', label: 'Happy Renters' },
  { value: '4.9★', label: 'Average Rating' },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const HomePage = () => {
  return (
    <div className="page-wrapper">
      {/* ───── HERO ───── */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-hero-gradient pt-16">
        {/* Animated blobs */}
        <div className="absolute top-20 -left-20 w-96 h-96 rounded-full bg-purple-200/40 blur-3xl blob-1 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-violet-200/40 blur-3xl blob-2 pointer-events-none" />
        <div className="absolute top-1/2 left-1/3 w-64 h-64 rounded-full bg-pink-100/30 blur-3xl blob-3 pointer-events-none" />

        <div className="page-container relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-16">
            {/* Left */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-50 border border-purple-200 text-purple-700 text-sm font-medium mb-6"
              >
                ✨ India's Premium Rental Platform
              </motion.div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-gray-900 leading-tight mb-6">
                Dress for the{' '}
                <span className="gradient-text">Moment</span>
              </h1>

              <p className="text-lg text-gray-600 leading-relaxed mb-8 max-w-md">
                Rent designer outfits for weddings, parties, festivals, and every special occasion.
                Premium fashion without the permanent price tag.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/clothes" className="btn-primary text-base px-8 py-4">
                  Browse Collection
                </Link>
                <Link to="/register" className="btn-secondary text-base px-8 py-4">
                  Join Free →
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12">
                {STATS.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className="text-center"
                  >
                    <div className="text-2xl font-bold gradient-text">{stat.value}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right: 3D Canvas */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="h-[480px] lg:h-[560px]"
            >
              <Suspense fallback={
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-48 h-48 rounded-full bg-gradient-to-br from-purple-200 to-violet-300 animate-pulse" />
                </div>
              }>
                <Hero3D />
              </Suspense>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ───── CATEGORIES ───── */}
      <section className="py-24 bg-white">
        <div className="page-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="section-title mb-3">Shop by Occasion</h2>
            <p className="text-gray-500">Find the perfect look for every moment</p>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
          >
            {CATEGORIES.map((cat) => (
              <motion.div key={cat.name} variants={item}>
                <Link
                  to={`/clothes?category=${cat.name}`}
                  className="card-glass p-6 flex flex-col items-center gap-3 text-center group hover:-translate-y-2"
                >
                  <span className="text-4xl group-hover:scale-110 transition-transform duration-200">
                    {getCategoryEmoji(cat.name)}
                  </span>
                  <span className="text-sm font-semibold text-gray-800 capitalize">{cat.label}</span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ───── FEATURES ───── */}
      <section className="py-24 bg-fog">
        <div className="page-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="section-title mb-3">Why Thriftyy?</h2>
            <p className="text-gray-500 max-w-md mx-auto">Everything you need to look amazing, without owning everything.</p>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {FEATURES.map((feature) => (
              <motion.div
                key={feature.title}
                variants={item}
                className="card-glass p-6"
              >
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-100 to-violet-100 flex items-center justify-center text-2xl mb-4">
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ───── CTA ───── */}
      <section className="py-24">
        <div className="page-container">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-600 to-violet-700 p-12 text-center text-white"
          >
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-white/10 blur-3xl" />
            <div className="relative z-10">
              <h2 className="font-display text-4xl font-bold mb-4">
                Your look awaits. ✨
              </h2>
              <p className="text-purple-100 text-lg mb-8 max-w-md mx-auto">
                Join thousands of style-savvy renters. Create your free account and browse today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white text-purple-700 font-semibold hover:shadow-glow transition-all duration-300"
                >
                  Start Renting Free
                </Link>
                <Link
                  to="/clothes"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-white/40 text-white hover:bg-white/10 transition-all duration-300"
                >
                  Browse Collection
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
