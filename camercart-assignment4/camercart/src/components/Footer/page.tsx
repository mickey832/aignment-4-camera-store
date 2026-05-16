import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-slate-800 text-white mt-auto pt-12 pb-6 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-10">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center">📷</div>
            <span className="font-serif text-xl font-bold">CamerCart</span>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed">
            Your trusted destination for professional camera equipment, lenses, and photography accessories.
          </p>
          <div className="flex gap-3 mt-4">
            {['📘','🐦','📸','▶️'].map((icon, i) => (
              <a key={i} href="#" className="w-8 h-8 bg-white/10 hover:bg-blue-500 rounded flex items-center justify-center text-sm transition-colors duration-200">
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* Shop */}
        <div>
          <h4 className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-4">Shop</h4>
          <ul className="space-y-2">
            {[
              { to: '/shop', label: 'All Products' },
              { to: '/shop', label: 'Cameras' },
              { to: '/shop', label: 'Lenses' },
              { to: '/shop', label: 'Accessories' },
            ].map(({ to, label }) => (
              <li key={label}>
                <Link to={to} className="text-slate-400 hover:text-blue-400 text-sm transition-colors duration-200 no-underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Account */}
        <div>
          <h4 className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-4">Account</h4>
          <ul className="space-y-2">
            {[
              { to: '/login', label: 'Login' },
              { to: '/register', label: 'Register' },
              { to: '/profile', label: 'Profile' },
              { to: '/cart', label: 'Cart' },
              { to: '/dashboard', label: 'Dashboard' },
            ].map(({ to, label }) => (
              <li key={label}>
                <Link to={to} className="text-slate-400 hover:text-blue-400 text-sm transition-colors duration-200 no-underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Info */}
        <div>
          <h4 className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-4">Info</h4>
          <ul className="space-y-2">
            {[
              { to: '/about', label: 'About Us' },
              { to: '/reviews', label: 'Reviews' },
              { to: '/about', label: 'Our Team' },
              { to: '/', label: 'Contact' },
            ].map(({ to, label }) => (
              <li key={label}>
                <Link to={to} className="text-slate-400 hover:text-blue-400 text-sm transition-colors duration-200 no-underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 text-slate-400 text-sm space-y-1">
            <p>📧 support@camercart.com</p>
            <p>📞 +1 (800) 555-0199</p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="text-slate-500 text-xs">© 2025 CamerCart. All rights reserved. Project ID: 44.</p>
        <p className="text-slate-500 text-xs">Built with React + Tailwind CSS</p>
      </div>
    </footer>
  );
}
