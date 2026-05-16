import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useTheme } from '../../context/ThemeContext';
import { useState } from 'react';

export default function Navbar() {
  const { cartCount } = useCart();
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (path: string) =>
    location.pathname === path
      ? 'text-blue-400 font-bold bg-white/10'
      : 'text-white/85 hover:text-white hover:bg-white/15';

  return (
    <nav className="bg-slate-800 px-6 py-4 flex items-center justify-between flex-wrap sticky top-0 z-50 shadow-lg">
      {/* Brand */}
      <Link to="/" className="flex items-center gap-2 no-underline">
        <div className="w-9 h-9 bg-blue-500 rounded-md flex items-center justify-center text-xl">📷</div>
        <span className="font-serif text-2xl text-white font-bold">CamerCart</span>
      </Link>

      {/* Mobile menu toggle */}
      <button
        className="text-white text-2xl md:hidden focus:outline-none"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      {/* Links */}
      <ul className={`${menuOpen ? 'flex' : 'hidden'} md:flex flex-col md:flex-row gap-1 md:gap-2 items-start md:items-center list-none m-0 p-0 w-full md:w-auto mt-3 md:mt-0`}>
        {[
          { to: '/', label: 'Home' },
          { to: '/shop', label: 'Shop' },
          { to: '/dashboard', label: 'Dashboard' },
          { to: '/reviews', label: 'Reviews' },
          { to: '/about', label: 'About' },
          { to: '/profile', label: 'Profile' },
        ].map(({ to, label }) => (
          <li key={to}>
            <Link
              to={to}
              onClick={() => setMenuOpen(false)}
              className={`${isActive(to)} px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 no-underline block`}
            >
              {label}
            </Link>
          </li>
        ))}

        <li>
          <Link
            to="/cart"
            onClick={() => setMenuOpen(false)}
            className={`${isActive('/cart')} px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 no-underline flex items-center gap-1`}
          >
            Cart
            {cartCount > 0 && (
              <span className="bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full ml-1">
                {cartCount}
              </span>
            )}
          </Link>
        </li>

        <li>
          <Link
            to="/login"
            onClick={() => setMenuOpen(false)}
            className={`${isActive('/login')} px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 no-underline block`}
          >
            Login
          </Link>
        </li>

        <li>
          <Link
            to="/register"
            onClick={() => setMenuOpen(false)}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-semibold transition-all duration-200 no-underline block"
          >
            Register
          </Link>
        </li>

        {/* Dark/Light Toggle */}
        <li>
          <button
            onClick={toggleTheme}
            className="ml-2 bg-white/10 hover:bg-white/25 text-white px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 cursor-pointer border-none"
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDark ? '☀️ Light' : '🌙 Dark'}
          </button>
        </li>
      </ul>
    </nav>
  );
}
