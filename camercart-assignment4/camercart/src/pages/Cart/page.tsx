import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';
import { useCart } from '../../context/CartContext';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, clearCart, cartTotal } = useCart();

  const handleCheckout = () => {
    if (cart.length === 0) { alert('Cart is empty!'); return; }
    alert(`Order placed! Total: $${cartTotal.toLocaleString()}`);
    clearCart();
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      {/* Header */}
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 py-10 px-6">
        <div className="max-w-5xl mx-auto">
          <h1 className="font-serif text-3xl font-bold text-white">🛒 Shopping Cart</h1>
          <p className="text-slate-400 mt-1">Review your selected items before checkout</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10 w-full">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart Items */}
          <div className="flex-1">
            {cart.length === 0 ? (
              <div className="bg-white rounded-xl shadow-sm p-12 text-center border border-gray-100">
                <p className="text-5xl mb-4">🛒</p>
                <h2 className="font-serif text-2xl font-bold text-gray-800 mb-2">Your cart is empty</h2>
                <p className="text-gray-500 mb-6">Add some products to get started</p>
                <Link to="/shop" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold no-underline inline-block transition-colors">
                  Browse Shop
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {cart.map(item => (
                  <div key={item.id} className="bg-white rounded-xl shadow-sm p-4 flex items-center gap-4 border border-gray-100">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-14 object-cover rounded-lg flex-shrink-0"
                      onError={e => (e.currentTarget.src = 'https://placehold.co/64x56?text=No+Image')}
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-800 text-sm truncate">{item.name}</h3>
                      <p className="text-blue-600 font-bold">${item.price.toLocaleString()}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center font-bold text-gray-600 border-none cursor-pointer"
                      >−</button>
                      <span className="w-8 text-center font-semibold text-gray-800">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center font-bold text-gray-600 border-none cursor-pointer"
                      >+</button>
                    </div>
                    <p className="font-bold text-gray-800 w-20 text-right flex-shrink-0">
                      ${(item.price * item.quantity).toLocaleString()}
                    </p>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-400 hover:text-red-600 hover:bg-red-50 w-8 h-8 rounded-full flex items-center justify-center border-none cursor-pointer transition-colors flex-shrink-0"
                    >✕</button>
                  </div>
                ))}
              </div>
            )}

            {cart.length > 0 && (
              <div className="flex justify-between mt-5">
                <Link to="/shop" className="text-blue-600 hover:text-blue-800 font-semibold text-sm no-underline hover:underline">
                  ← Continue Shopping
                </Link>
                <button
                  onClick={clearCart}
                  className="text-red-500 hover:text-red-700 text-sm font-semibold border-none bg-transparent cursor-pointer hover:underline"
                >
                  Clear Cart
                </button>
              </div>
            )}
          </div>

          {/* Order Summary */}
          {cart.length > 0 && (
            <div className="lg:w-72 flex-shrink-0">
              <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100 sticky top-24">
                <h2 className="font-serif text-xl font-bold text-gray-800 mb-4">Order Summary</h2>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Subtotal ({cart.length} items)</span>
                    <span>${cartTotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Shipping</span>
                    <span className="text-green-600 font-semibold">Free</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Tax (5%)</span>
                    <span>${(cartTotal * 0.05).toFixed(2)}</span>
                  </div>
                </div>
                <div className="border-t border-gray-100 pt-3 mb-4">
                  <div className="flex justify-between font-bold text-gray-800">
                    <span>Total</span>
                    <span className="text-blue-600 text-lg">${(cartTotal * 1.05).toFixed(2)}</span>
                  </div>
                </div>
                <button
                  onClick={handleCheckout}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors border-none cursor-pointer"
                >
                  Checkout →
                </button>
                <div className="flex justify-center gap-3 mt-3 text-xs text-gray-400">
                  <span>🔒 Secure</span>
                  <span>🚀 Fast</span>
                  <span>↩️ 30-Day Returns</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
