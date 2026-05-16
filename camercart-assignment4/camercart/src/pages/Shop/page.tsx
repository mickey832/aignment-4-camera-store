import { useState } from 'react';
import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';
import { products } from '../../data/products';
import { useCart } from '../../context/CartContext';

export default function Shop() {
  const { addToCart, cart } = useCart();
  const [category, setCategory] = useState('All');
  const [price, setPrice] = useState('all');
  const [sort, setSort] = useState('');
  const [search, setSearch] = useState('');

  const filtered = products
    .filter(p => category === 'All' || p.category === category)
    .filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
    .filter(p => {
      if (price === 'under500') return p.price < 500;
      if (price === '500to1000') return p.price >= 500 && p.price <= 1000;
      if (price === 'over1000') return p.price > 1000;
      return true;
    })
    .sort((a, b) => sort === 'asc' ? a.price - b.price : sort === 'desc' ? b.price - a.price : 0);

  const inCart = (id: number) => cart.some(i => i.id === id);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      {/* Header */}
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 py-12 px-6 text-white">
        <div className="max-w-6xl mx-auto">
          <h1 className="font-serif text-3xl font-bold mb-1">Shop All Products</h1>
          <p className="text-slate-400">Professional camera equipment for every photographer</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-10 w-full">
        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100 mb-8 flex flex-wrap gap-5 items-start">
          {/* Search */}
          <div className="flex-1 min-w-[180px]">
            <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wider">Search</label>
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Category */}
          <div className="min-w-[150px]">
            <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wider">Category</label>
            <select
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-500"
              value={category}
              onChange={e => setCategory(e.target.value)}
            >
              <option value="All">All Categories</option>
              {['Cameras','Lenses','Tripods','Accessories'].map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          {/* Price */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wider">Price Range</label>
            <div className="space-y-1">
              {[['all','All Prices'],['under500','Under $500'],['500to1000','$500–$1,000'],['over1000','Over $1,000']].map(([val, label]) => (
                <label key={val} className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                  <input
                    type="radio"
                    name="priceRange"
                    value={val}
                    checked={price === val}
                    onChange={() => setPrice(val)}
                    className="accent-blue-500"
                  />
                  {label}
                </label>
              ))}
            </div>
          </div>

          {/* Sort */}
          <div className="min-w-[160px]">
            <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wider">Sort By</label>
            <select
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-500"
              value={sort}
              onChange={e => setSort(e.target.value)}
            >
              <option value="">Default</option>
              <option value="asc">Price: Low to High</option>
              <option value="desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Results count */}
        <p className="text-sm text-gray-500 mb-5">Showing <span className="font-semibold text-gray-800">{filtered.length}</span> products</p>

        {/* Product Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <p className="text-4xl mb-3">🔍</p>
            <p className="font-semibold">No products found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map(p => (
              <div key={p.id} className="bg-white rounded-xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 overflow-hidden border border-gray-100">
                <div className="relative">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-44 object-cover"
                    onError={e => (e.currentTarget.src = 'https://placehold.co/300x180?text=No+Image')}
                  />
                  <span className={`absolute top-2 right-2 text-xs px-2 py-0.5 rounded-full font-semibold ${p.stock <= 5 ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                    {p.stock <= 5 ? 'Low Stock' : 'In Stock'}
                  </span>
                </div>
                <div className="p-4">
                  <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">{p.category}</p>
                  <h3 className="font-serif font-semibold text-gray-800 mb-2 text-sm leading-snug">{p.name}</h3>
                  <p className="text-blue-600 font-bold text-lg mb-3">${p.price.toLocaleString()}</p>
                  <button
                    onClick={() => { addToCart(p); }}
                    className={`w-full py-2 rounded-lg text-sm font-semibold transition-colors border-none cursor-pointer ${
                      inCart(p.id)
                        ? 'bg-green-600 text-white'
                        : 'bg-slate-800 hover:bg-blue-600 text-white'
                    }`}
                  >
                    {inCart(p.id) ? '✓ Added to Cart' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
