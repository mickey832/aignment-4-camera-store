import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

export default function Register() {
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', password: '', confirm: '' });
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password !== form.confirm) { alert('Passwords do not match!'); return; }
    alert('Account created successfully!');
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <div className="flex-1 flex items-center justify-center px-4 py-16 bg-gradient-to-br from-slate-800 to-slate-900">
        <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
          <div className="text-center mb-6">
            <div className="text-5xl mb-2">✨</div>
            <h2 className="font-serif text-3xl font-bold text-gray-800">Create Account</h2>
            <p className="text-gray-500 text-sm mt-1">Join the CamerCart community</p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="flex gap-3">
              {[
                { label: 'First Name', name: 'firstName', placeholder: 'John' },
                { label: 'Last Name', name: 'lastName', placeholder: 'Doe' },
              ].map(f => (
                <div key={f.name} className="flex-1">
                  <label className="block text-xs font-semibold text-gray-700 mb-1 uppercase tracking-wide">{f.label}</label>
                  <input
                    type="text"
                    name={f.name}
                    placeholder={f.placeholder}
                    value={form[f.name as keyof typeof form]}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-300 rounded-lg px-3 py-3 text-sm bg-gray-50 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                  />
                </div>
              ))}
            </div>

            {[
              { label: 'Email Address', name: 'email', type: 'email', placeholder: 'you@example.com', icon: '✉️' },
              { label: 'Password', name: 'password', type: 'password', placeholder: '••••••••', icon: '🔒' },
              { label: 'Confirm Password', name: 'confirm', type: 'password', placeholder: '••••••••', icon: '🔐' },
            ].map(f => (
              <div key={f.name}>
                <label className="block text-xs font-semibold text-gray-700 mb-1 uppercase tracking-wide">{f.label}</label>
                <div className="flex items-center border border-gray-300 rounded-lg bg-gray-50 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100 transition-all">
                  <span className="px-3 text-gray-400">{f.icon}</span>
                  <input
                    type={f.type}
                    name={f.name}
                    placeholder={f.placeholder}
                    value={form[f.name as keyof typeof form]}
                    onChange={handleChange}
                    required
                    className="flex-1 py-3 pr-3 bg-transparent outline-none text-gray-800 text-sm"
                  />
                </div>
              </div>
            ))}

            <div className="flex items-start gap-2 text-sm">
              <input type="checkbox" id="terms" required className="mt-1 accent-blue-500" />
              <label htmlFor="terms" className="text-gray-600">
                I agree to the <a href="#" className="text-blue-500 hover:underline">Terms of Service</a> and{' '}
                <a href="#" className="text-blue-500 hover:underline">Privacy Policy</a>
              </label>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-all duration-200 hover:-translate-y-0.5 shadow-sm border-none cursor-pointer"
            >
              Create Account →
            </button>
          </form>

          <p className="text-center mt-5 text-sm text-gray-500">
            Already have an account?{' '}
            <Link to="/login" className="text-blue-500 font-semibold hover:underline no-underline">Sign in</Link>
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
