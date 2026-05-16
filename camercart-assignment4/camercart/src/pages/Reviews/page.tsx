import { useState } from 'react';
import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

const initialReviews = [
  { id: 1, name: "Ahmed K.", avatar: "AK", rating: 5, product: "Canon EOS R5", date: "May 2, 2025", comment: "Absolutely stunning image quality. The autofocus is lightning fast. Best purchase I've made for my studio work!", verified: true },
  { id: 2, name: "Sara M.", avatar: "SM", rating: 5, product: "Sony 70-200mm Lens", date: "Apr 28, 2025", comment: "Tack sharp images throughout the zoom range. Build quality is excellent and delivery was super fast.", verified: true },
  { id: 3, name: "James R.", avatar: "JR", rating: 4, product: "Manfrotto Tripod", date: "Apr 15, 2025", comment: "Very solid and stable. Carbon fiber makes it lightweight. A bit pricey but totally worth it for serious work.", verified: false },
  { id: 4, name: "Fatima A.", avatar: "FA", rating: 5, product: "Godox AD600Pro", date: "Apr 10, 2025", comment: "Powerful strobe with consistent output. The wireless triggering is seamless. Highly recommended for event photography!", verified: true },
  { id: 5, name: "Daniel T.", avatar: "DT", rating: 4, product: "Fujifilm X-T5", date: "Mar 30, 2025", comment: "Gorgeous film simulations and compact body. 40MP sensor delivers incredible detail. Love this camera.", verified: true },
  { id: 6, name: "Layla H.", avatar: "LH", rating: 5, product: "Peak Design Bag", date: "Mar 20, 2025", comment: "The most thoughtfully designed camera bag I've ever used. Fits all my gear perfectly. Worth every penny!", verified: true },
];

export default function Reviews() {
  const [reviews, setReviews] = useState(initialReviews);
  const [newReview, setNewReview] = useState({ name: '', product: '', rating: 5, comment: '' });
  const [showForm, setShowForm] = useState(false);
  const [filterRating, setFilterRating] = useState(0);

  const avgRating = (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1);

  const filtered = filterRating ? reviews.filter(r => r.rating === filterRating) : reviews;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.name || !newReview.comment) return;
    setReviews(prev => [{
      id: prev.length + 1,
      ...newReview,
      avatar: newReview.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      verified: false,
    }, ...prev]);
    setNewReview({ name: '', product: '', rating: 5, comment: '' });
    setShowForm(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      {/* Header */}
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 py-14 px-6 text-center text-white">
        <h1 className="font-serif text-4xl font-bold mb-2">Customer Reviews</h1>
        <p className="text-slate-400 max-w-xl mx-auto">Real feedback from our photography community</p>
        <div className="flex justify-center items-center gap-4 mt-6">
          <div className="text-center">
            <p className="text-5xl font-bold text-yellow-400">{avgRating}</p>
            <div className="flex justify-center mt-1">{'★'.repeat(5).split('').map((s,i) => <span key={i} className="text-yellow-400 text-xl">{s}</span>)}</div>
            <p className="text-slate-400 text-sm">{reviews.length} reviews</p>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10 w-full">
        {/* Controls */}
        <div className="flex flex-wrap gap-3 justify-between items-center mb-8">
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setFilterRating(0)}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold border transition-colors ${filterRating === 0 ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-600 border-gray-300 hover:border-blue-400'}`}
            >
              All
            </button>
            {[5,4,3,2,1].map(r => (
              <button
                key={r}
                onClick={() => setFilterRating(r)}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold border transition-colors ${filterRating === r ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-600 border-gray-300 hover:border-blue-400'}`}
              >
                {'★'.repeat(r)} {r}
              </button>
            ))}
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-semibold transition-colors border-none cursor-pointer text-sm"
          >
            {showForm ? 'Cancel' : '✏️ Write Review'}
          </button>
        </div>

        {/* Write Review Form */}
        {showForm && (
          <div className="bg-white rounded-xl shadow-md p-6 mb-8 border border-blue-100">
            <h3 className="font-serif text-xl font-bold text-gray-800 mb-4">Share Your Experience</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex gap-4 flex-wrap">
                <div className="flex-1 min-w-[160px]">
                  <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Your Name</label>
                  <input
                    type="text"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    placeholder="John Doe"
                    value={newReview.name}
                    onChange={e => setNewReview(p => ({ ...p, name: e.target.value }))}
                    required
                  />
                </div>
                <div className="flex-1 min-w-[160px]">
                  <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Product</label>
                  <input
                    type="text"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    placeholder="Product name"
                    value={newReview.product}
                    onChange={e => setNewReview(p => ({ ...p, product: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Rating</label>
                  <select
                    className="border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                    value={newReview.rating}
                    onChange={e => setNewReview(p => ({ ...p, rating: Number(e.target.value) }))}
                  >
                    {[5,4,3,2,1].map(r => <option key={r} value={r}>{r} Stars</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Review</label>
                <textarea
                  className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 resize-none"
                  rows={3}
                  placeholder="Share your experience with this product..."
                  value={newReview.comment}
                  onChange={e => setNewReview(p => ({ ...p, comment: e.target.value }))}
                  required
                />
              </div>
              <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-semibold border-none cursor-pointer transition-colors">
                Submit Review
              </button>
            </form>
          </div>
        )}

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map(r => (
            <div key={r.id} className="bg-white rounded-xl shadow-sm p-5 border border-gray-100 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-slate-700 flex items-center justify-center text-white font-bold text-sm">
                    {r.avatar}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-gray-800 text-sm">{r.name}</p>
                      {r.verified && <span className="text-xs bg-green-100 text-green-700 px-1.5 py-0.5 rounded-full">✓ Verified</span>}
                    </div>
                    <p className="text-xs text-gray-400">{r.date}</p>
                  </div>
                </div>
                <div className="flex text-yellow-400">{'★'.repeat(r.rating).split('').map((s,i) => <span key={i} className="text-sm">{s}</span>)}<span className="text-gray-300 text-sm">{'★'.repeat(5 - r.rating)}</span></div>
              </div>
              {r.product && <p className="text-xs text-blue-500 font-semibold mb-2">📦 {r.product}</p>}
              <p className="text-gray-600 text-sm leading-relaxed">{r.comment}</p>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-gray-400">
            <p className="text-4xl mb-3">😔</p>
            <p>No reviews found for this rating.</p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
