import { useState } from 'react';
import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

const orderHistory = [
  { id: '#CC-1042', product: 'Canon EOS R5 Mirrorless', date: 'May 1, 2025', status: 'Delivered', amount: '$3,899' },
  { id: '#CC-0998', product: 'Sony 70-200mm f/2.8', date: 'Apr 14, 2025', status: 'Delivered', amount: '$1,299' },
  { id: '#CC-0876', product: 'Godox AD600Pro Strobe', date: 'Mar 5, 2025', status: 'Shipped', amount: '$589' },
];

export default function Profile() {
  const [tab, setTab] = useState<'info' | 'orders' | 'settings'>('info');
  const [profile, setProfile] = useState({
    firstName: 'Ahmed',
    lastName: 'Khan',
    email: 'ahmed.khan@example.com',
    phone: '+92 300 1234567',
    city: 'Gujrat',
    bio: 'Photography enthusiast and street photographer.',
  });
  const [editing, setEditing] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setEditing(false);
    alert('Profile updated!');
  };

  const statusColor: Record<string, string> = {
    Delivered: 'bg-green-100 text-green-700',
    Shipped: 'bg-blue-100 text-blue-700',
    Processing: 'bg-yellow-100 text-yellow-700',
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      {/* Header */}
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 py-14 px-6">
        <div className="max-w-5xl mx-auto flex items-center gap-6">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-slate-600 flex items-center justify-center text-white text-3xl font-bold border-4 border-white/20 flex-shrink-0">
            AK
          </div>
          <div>
            <h1 className="font-serif text-3xl font-bold text-white">{profile.firstName} {profile.lastName}</h1>
            <p className="text-slate-400 mt-1">{profile.email}</p>
            <p className="text-blue-400 text-sm mt-1">📍 {profile.city}, Pakistan</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-200 px-6">
        <div className="max-w-5xl mx-auto flex gap-1">
          {(['info', 'orders', 'settings'] as const).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-6 py-4 text-sm font-semibold border-b-2 transition-colors border-none cursor-pointer capitalize ${
                tab === t ? 'border-b-2 border-blue-600 text-blue-600 bg-transparent' : 'border-b-2 border-transparent text-gray-500 hover:text-gray-800 bg-transparent'
              }`}
              style={{ borderBottom: tab === t ? '2px solid #2563eb' : '2px solid transparent' }}
            >
              {t === 'info' ? '👤 Profile' : t === 'orders' ? '📦 Orders' : '⚙️ Settings'}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10 w-full">

        {/* Profile Info Tab */}
        {tab === 'info' && (
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-serif text-xl font-bold text-gray-800">Personal Information</h2>
              <button
                onClick={() => setEditing(!editing)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold border-none cursor-pointer transition-colors ${editing ? 'bg-gray-200 text-gray-700' : 'bg-blue-600 text-white hover:bg-blue-700'}`}
              >
                {editing ? 'Cancel' : '✏️ Edit Profile'}
              </button>
            </div>

            {editing ? (
              <form onSubmit={handleSave} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { label: 'First Name', key: 'firstName' },
                    { label: 'Last Name', key: 'lastName' },
                    { label: 'Email', key: 'email' },
                    { label: 'Phone', key: 'phone' },
                    { label: 'City', key: 'city' },
                  ].map(f => (
                    <div key={f.key}>
                      <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide">{f.label}</label>
                      <input
                        type="text"
                        value={profile[f.key as keyof typeof profile]}
                        onChange={e => setProfile(p => ({ ...p, [f.key]: e.target.value }))}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                      />
                    </div>
                  ))}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide">Bio</label>
                  <textarea
                    value={profile.bio}
                    onChange={e => setProfile(p => ({ ...p, bio: e.target.value }))}
                    rows={3}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-500 resize-none"
                  />
                </div>
                <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-semibold border-none cursor-pointer transition-colors">
                  Save Changes
                </button>
              </form>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {[
                  { label: 'First Name', value: profile.firstName },
                  { label: 'Last Name', value: profile.lastName },
                  { label: 'Email', value: profile.email },
                  { label: 'Phone', value: profile.phone },
                  { label: 'City', value: profile.city },
                  { label: 'Bio', value: profile.bio },
                ].map(f => (
                  <div key={f.label}>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">{f.label}</p>
                    <p className="text-gray-800 font-medium">{f.value}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Orders Tab */}
        {tab === 'orders' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100">
              <h2 className="font-serif text-xl font-bold text-gray-800">Order History</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-800 text-white text-left">
                    <th className="px-5 py-3 text-xs uppercase tracking-wider font-semibold">Order ID</th>
                    <th className="px-5 py-3 text-xs uppercase tracking-wider font-semibold">Product</th>
                    <th className="px-5 py-3 text-xs uppercase tracking-wider font-semibold">Date</th>
                    <th className="px-5 py-3 text-xs uppercase tracking-wider font-semibold">Amount</th>
                    <th className="px-5 py-3 text-xs uppercase tracking-wider font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orderHistory.map((o, i) => (
                    <tr key={o.id} className={`border-b border-gray-100 hover:bg-blue-50 transition-colors ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                      <td className="px-5 py-4 font-mono text-sm text-blue-600 font-semibold">{o.id}</td>
                      <td className="px-5 py-4 text-sm text-gray-800">{o.product}</td>
                      <td className="px-5 py-4 text-sm text-gray-500">{o.date}</td>
                      <td className="px-5 py-4 text-sm font-semibold text-gray-800">{o.amount}</td>
                      <td className="px-5 py-4">
                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusColor[o.status] || 'bg-gray-100 text-gray-600'}`}>
                          {o.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Settings Tab */}
        {tab === 'settings' && (
          <div className="space-y-5">
            {[
              { title: 'Email Notifications', desc: 'Receive order updates and promotions via email', default: true },
              { title: 'SMS Alerts', desc: 'Get shipping updates on your phone', default: false },
              { title: 'Newsletter', desc: 'Weekly photography tips and product highlights', default: true },
              { title: 'Two-Factor Authentication', desc: 'Add an extra layer of security to your account', default: false },
            ].map(s => {
              const [on, setOn] = useState(s.default);
              return (
                <div key={s.title} className="bg-white rounded-xl shadow-sm p-5 border border-gray-100 flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-800">{s.title}</p>
                    <p className="text-gray-500 text-sm">{s.desc}</p>
                  </div>
                  <button
                    onClick={() => setOn(!on)}
                    className={`w-12 h-6 rounded-full transition-colors duration-200 border-none cursor-pointer relative ${on ? 'bg-blue-500' : 'bg-gray-300'}`}
                  >
                    <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all duration-200 ${on ? 'left-6' : 'left-0.5'}`} />
                  </button>
                </div>
              );
            })}
            <div className="bg-red-50 rounded-xl p-5 border border-red-100">
              <h3 className="font-semibold text-red-700 mb-1">Danger Zone</h3>
              <p className="text-red-500 text-sm mb-3">These actions are irreversible. Please be certain.</p>
              <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-semibold border-none cursor-pointer transition-colors">
                Delete Account
              </button>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
