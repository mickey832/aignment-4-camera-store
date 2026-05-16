import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

const featured = [
  { id: 1, name: "Canon EOS R5 Mirrorless", price: "$3,899", category: "Cameras", image: "/images/canoneos.jpg", badge: "Best Seller" },
  { id: 2, name: "Sony 70-200mm f/2.8", price: "$1,299", category: "Lenses", image: "/images/sonylens.jpg", badge: "Pro Pick" },
  { id: 3, name: "Manfrotto Carbon Tripod", price: "$449", category: "Tripods", image: "/images/tripod.jpg", badge: "Durable" },
  { id: 4, name: "Godox AD600Pro Strobe", price: "$589", category: "Accessories", image: "/images/godox.jpg", badge: "New" },
];

const features = [
  { icon: "🎯", title: "Expert Curation", desc: "Every product tested and approved by professional photographers." },
  { icon: "🚀", title: "Fast Shipping", desc: "Secure packaging with express delivery worldwide." },
  { icon: "🛡️", title: "Warranty Support", desc: "30-day return policy and full manufacturer warranty." },
  { icon: "💬", title: "24/7 Support", desc: "Our photography experts are always ready to help." },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-800 to-slate-900 min-h-[520px] flex items-center justify-center text-center px-6 py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('/images/canoneos.jpg')] bg-cover bg-center" />
        <div className="relative z-10 max-w-2xl mx-auto">
          <span className="inline-block bg-blue-500/20 text-blue-400 text-xs font-semibold px-4 py-1.5 rounded-full mb-4 tracking-wider uppercase">
            ✦ Premium Equipment
          </span>
          <h1 className="font-serif text-5xl font-bold text-white mb-4 leading-tight">
            Capture Every <span className="text-blue-400">Moment</span> in Focus
          </h1>
          <p className="text-slate-400 text-lg mb-8 max-w-lg mx-auto">
            Discover professional-grade cameras, lenses, and accessories trusted by photographers worldwide.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/shop" className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-200 hover:-translate-y-0.5 shadow-lg no-underline">
              Shop Now →
            </Link>
            <Link to="/dashboard" className="border-2 border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white px-8 py-3 rounded-lg font-semibold transition-all duration-200 no-underline">
              View Dashboard
            </Link>
          </div>
          <div className="flex justify-center gap-8 mt-10 text-center">
            {[['500+','Products'],['10k+','Happy Customers'],['5★','Avg Rating']].map(([num, label]) => (
              <div key={label}>
                <p className="text-2xl font-bold text-white">{num}</p>
                <p className="text-slate-400 text-xs">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-6xl mx-auto px-6 py-16 w-full">
        <h2 className="font-serif text-3xl font-bold text-center text-gray-800 mb-2">Featured Products</h2>
        <p className="text-center text-gray-500 mb-10">Handpicked by our photography experts</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map(p => (
            <div key={p.id} className="bg-white rounded-xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 overflow-hidden border border-gray-100">
              <div className="relative">
                <img src={p.image} alt={p.name} className="w-full h-44 object-cover" />
                <span className="absolute top-2 left-2 bg-blue-500 text-white text-xs px-2 py-0.5 rounded-full font-semibold">
                  {p.badge}
                </span>
              </div>
              <div className="p-4">
                <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">{p.category}</p>
                <h3 className="font-serif font-semibold text-gray-800 mb-2 text-sm leading-snug">{p.name}</h3>
                <p className="text-blue-600 font-bold text-lg mb-3">{p.price}</p>
                <Link to="/shop" className="block w-full text-center bg-slate-800 hover:bg-blue-600 text-white py-2 rounded-lg text-sm font-semibold transition-colors duration-200 no-underline">
                  Shop Now
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-white border-t border-b border-gray-100 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="font-serif text-3xl font-bold text-center text-gray-800 mb-2">Why Choose CamerCart?</h2>
          <p className="text-center text-gray-500 mb-10">Built for photographers, by photographers</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map(f => (
              <div key={f.title} className="text-center p-6 rounded-xl bg-gray-50 hover:bg-blue-50 transition-colors duration-200">
                <div className="text-4xl mb-3">{f.icon}</div>
                <h3 className="font-semibold text-gray-800 mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 py-16 text-center px-6">
        <h2 className="font-serif text-3xl font-bold text-white mb-3">Ready to Upgrade Your Gear?</h2>
        <p className="text-blue-100 mb-6 max-w-md mx-auto">Browse our full collection of professional photography equipment.</p>
        <Link to="/shop" className="inline-block bg-white text-blue-700 hover:bg-blue-50 px-8 py-3 rounded-lg font-bold transition-colors duration-200 no-underline shadow-md">
          Explore Shop
        </Link>
      </section>

      <Footer />
    </div>
  );
}
