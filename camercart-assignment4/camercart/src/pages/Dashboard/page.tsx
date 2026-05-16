import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';
import { products } from '../../data/products';

const categories = ['Cameras', 'Lenses', 'Tripods', 'Accessories'];
const totalValue = products.reduce((s, p) => s + p.price * p.stock, 0);
const lowStock = products.filter(p => p.stock <= 5).length;

const stockByCategory = categories.map(cat =>
  products.filter(p => p.category === cat).reduce((s, p) => s + p.stock, 0)
);
const maxStock = Math.max(...stockByCategory, 1);

const catColors = ['bg-blue-500', 'bg-emerald-500', 'bg-amber-500', 'bg-purple-500'];

export default function Dashboard() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      {/* Header */}
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 py-10 px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="font-serif text-3xl font-bold text-white mb-1">📊 Inventory Dashboard</h1>
          <p className="text-slate-400">Project ID: 44 — Stock Management Overview</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-10 w-full">

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
          {[
            { label: 'Total Products', value: products.length, color: 'border-blue-500', icon: '📦' },
            { label: 'Total Stock Value', value: `$${totalValue.toLocaleString()}`, color: 'border-emerald-500', icon: '💰' },
            { label: 'Low Stock Items', value: lowStock, color: 'border-red-500', icon: '⚠️' },
          ].map(s => (
            <div key={s.label} className={`bg-white rounded-xl shadow-sm p-5 border-l-4 ${s.color} flex items-center gap-4`}>
              <div className="text-3xl">{s.icon}</div>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">{s.label}</p>
                <p className="text-2xl font-bold font-serif text-gray-800 mt-0.5">{s.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3 mb-8">
          {[
            { label: 'View All Stock', cls: 'bg-slate-800 hover:bg-slate-700 text-white' },
            { label: '+ Add New Stock', cls: 'bg-emerald-600 hover:bg-emerald-700 text-white' },
            { label: 'Update Stock', cls: 'bg-blue-600 hover:bg-blue-700 text-white' },
            { label: 'Delete Stock', cls: 'bg-red-600 hover:bg-red-700 text-white' },
          ].map(b => (
            <button
              key={b.label}
              onClick={() => alert(`${b.label} — Coming soon!`)}
              className={`${b.cls} px-5 py-2.5 rounded-lg font-semibold text-sm transition-colors border-none cursor-pointer`}
            >
              {b.label}
            </button>
          ))}
        </div>

        {/* Inventory Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-8">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="font-serif text-xl font-bold text-gray-800">Inventory Table</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-800 text-white text-left">
                  {['Product ID', 'Product Name', 'Category', 'Price', 'Stock', 'Actions'].map(h => (
                    <th key={h} className="px-5 py-3 text-xs uppercase tracking-wider font-semibold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {products.map((p, i) => (
                  <tr key={p.id} className={`border-b border-gray-100 hover:bg-blue-50 transition-colors ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                    <td className="px-5 py-3 text-sm text-gray-400 font-mono">#{p.id}</td>
                    <td className="px-5 py-3 text-sm font-medium text-gray-800">{p.name}</td>
                    <td className="px-5 py-3 text-sm text-gray-600">{p.category}</td>
                    <td className="px-5 py-3 text-sm font-semibold text-gray-800">${p.price.toLocaleString()}</td>
                    <td className="px-5 py-3">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${p.stock <= 5 ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                        {p.stock} units
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <button
                        onClick={() => alert(`Edit ${p.name}`)}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg text-xs font-semibold border-none cursor-pointer transition-colors"
                      >
                        Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Chart */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h3 className="font-serif text-lg font-bold text-gray-800 mb-6">📦 Stock Levels by Category</h3>
          <div className="flex items-end justify-center gap-8 h-48">
            {categories.map((cat, i) => (
              <div key={cat} className="flex flex-col items-center gap-2 flex-1 max-w-[100px]">
                <span className="text-sm font-bold text-gray-700">{stockByCategory[i]}</span>
                <div
                  className={`w-full ${catColors[i]} rounded-t-lg transition-all duration-500`}
                  style={{ height: `${(stockByCategory[i] / maxStock) * 160}px` }}
                />
                <span className="text-xs text-gray-500 text-center leading-tight">{cat}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-center gap-6 mt-4 flex-wrap">
            {categories.map((cat, i) => (
              <div key={cat} className="flex items-center gap-1.5">
                <div className={`w-3 h-3 rounded-full ${catColors[i]}`} />
                <span className="text-xs text-gray-500">{cat}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
