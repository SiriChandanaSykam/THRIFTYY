import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="bg-white/60 backdrop-blur-sm border-t border-gray-100 mt-20">
    <div className="page-container py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center">
              <span className="text-white text-sm font-bold">T</span>
            </div>
            <span className="text-xl font-display font-semibold">Thriftyy</span>
          </div>
          <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
            Rent premium outfits for every occasion. Sustainable fashion, effortless style.
          </p>
          <p className="mt-4 text-xs text-gray-400">© {new Date().getFullYear()} Thriftyy. All rights reserved.</p>
        </div>

        {/* Links */}
        <div>
          <h4 className="text-sm font-semibold text-gray-800 mb-3">Explore</h4>
          <ul className="space-y-2">
            {['Browse', 'Wedding', 'Party', 'Ethnic', 'Designer'].map((item) => (
              <li key={item}>
                <Link
                  to={item === 'Browse' ? '/clothes' : `/clothes?category=${item.toLowerCase()}`}
                  className="text-sm text-gray-500 hover:text-purple-600 transition-colors"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-gray-800 mb-3">Account</h4>
          <ul className="space-y-2">
            {[
              { label: 'Sign In', href: '/login' },
              { label: 'Register', href: '/register' },
              { label: 'Dashboard', href: '/dashboard' },
            ].map((item) => (
              <li key={item.label}>
                <Link
                  to={item.href}
                  className="text-sm text-gray-500 hover:text-purple-600 transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
