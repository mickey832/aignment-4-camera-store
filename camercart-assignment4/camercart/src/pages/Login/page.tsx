import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Login successful!');
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <div className="flex-1 flex items-center justify-center px-4 py-16 bg-gradient-to-br from-slate-800 to-slate-900">
        <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
          {/* Header */}
          <div className="text-center mb-6">
            <div className="text-5xl mb-2">📷</div>
            <h2 className="font-serif text-3xl font-bold text-gray-800">Welcome Back</h2>
            <p className="text-gray-500 text-sm mt-1">Sign in to your CamerCart account</p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1 uppercase tracking-wide">Email Address</label>
              <div className="flex items-center border border-gray-300 rounded-lg bg-gray-50 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100 transition-all">
                <span className="px-3 text-gray-400">✉️</span>
                <input
                  type="email"
                  className="flex-1 py-3 pr-3 bg-transparent outline-none text-gray-800 text-sm"
                  placeholder="you@example.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1 uppercase tracking-wide">Password</label>
              <div className="flex items-center border border-gray-300 rounded-lg bg-gray-50 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100 transition-all">
                <span className="px-3 text-gray-400">🔒</span>
                <input
                  type={showPass ? 'text' : 'password'}
                  className="flex-1 py-3 bg-transparent outline-none text-gray-800 text-sm"
                  placeholder="••••••••"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                />
                <button type="button" onClick={() => setShowPass(!showPass)} className="px-3 text-gray-400 text-xs hover:text-gray-600 border-none bg-transparent cursor-pointer">
                  {showPass ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <div className="flex justify-end">
              <a href="#" className="text-xs text-blue-500 hover:underline">Forgot password?</a>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-all duration-200 hover:-translate-y-0.5 shadow-sm border-none cursor-pointer"
            >
              Sign In →
            </button>
          </form>

          <p className="text-center mt-5 text-sm text-gray-500">
            Don't have an account?{' '}
            <Link to="/register" className="text-blue-500 font-semibold hover:underline no-underline">
              Create account
            </Link>
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
