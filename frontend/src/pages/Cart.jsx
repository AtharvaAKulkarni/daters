import { useCart } from "../context/CartContext";
import { useState, useEffect } from "react";
import axios from "axios";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";

export default function Cart() {
  const { cart, updateQty, removeFromCart, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const taxes = subtotal * 0.1;
  const total = subtotal + taxes;

  // Redirect to menu if cart is empty after 5 seconds
  useEffect(() => {
    if (cart.length === 0) {
      const timer = setTimeout(() => {
        window.location.href = "/menu";
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [cart.length]);

  const handlePlaceOrder = async () => {
    if (cart.length === 0) {
      setMessage("Your cart is empty!");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const customer_id = localStorage.getItem("customer_id");

      const orderData = {
        customer_id,
        items: cart.map((item) => ({
          menu_id: item.id,
          quantity: item.qty,
        })),
        payment_status: "Pending",
      };
      
      console.log(orderData);
      const res = await axios.post("http://localhost:5000/api/order", orderData, { withCredentials: true });

      setMessage(res.data.message || "Order placed successfully!");
      clearCart();
      setTimeout(() => {
        window.location.href = "/orders";
      }, 1500);
    } catch (err) {
      console.error(err);
      setMessage(
        err.response?.data?.message || "Failed to place order. Try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 relative">
      {/* Subtle gradient background */}
      <div className="fixed inset-0 bg-gradient-to-b from-orange-950/10 via-slate-950 to-slate-950 -z-10"></div>
      
      <div className="container mx-auto px-6 py-16 relative z-10 max-w-7xl">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-5xl font-bold text-white mb-3 tracking-tight">
            Cart
          </h1>
          <p className="text-gray-400 text-lg">
            Review your order
          </p>
        </div>

        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-20 h-20 rounded-full bg-slate-900 flex items-center justify-center mb-6">
              <ShoppingBag className="w-10 h-10 text-gray-600" />
            </div>
            <p className="text-gray-400 text-xl mb-2">Your cart is empty</p>
            <p className="text-gray-600 text-sm">Redirecting to menu in 5 seconds...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="bg-slate-900/50 border border-slate-800 rounded-2xl p-5 hover:border-orange-500/30 transition-all duration-300"
                >
                  <div className="flex gap-4">
                    {/* Image */}
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-24 h-24 rounded-xl object-cover"
                    />
                    
                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-white text-lg mb-1">
                        {item.name}
                      </h3>
                      <p className="text-orange-400 font-bold text-lg mb-3">
                        ₹{item.price}
                      </p>
                      
                      {/* Quantity Controls */}
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => updateQty(item.id, item.qty - 1)}
                          className="w-8 h-8 rounded-full bg-slate-800 hover:bg-orange-500 flex items-center justify-center transition-colors duration-200"
                        >
                          <Minus className="w-4 h-4 text-white" strokeWidth={2.5} />
                        </button>
                        <span className="w-8 text-center text-white font-semibold">
                          {item.qty}
                        </span>
                        <button
                          onClick={() => updateQty(item.id, item.qty + 1)}
                          className="w-8 h-8 rounded-full bg-slate-800 hover:bg-orange-500 flex items-center justify-center transition-colors duration-200"
                        >
                          <Plus className="w-4 h-4 text-white" strokeWidth={2.5} />
                        </button>
                      </div>
                    </div>
                    
                    {/* Right side - Total & Remove */}
                    <div className="flex flex-col items-end justify-between">
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="w-9 h-9 rounded-full bg-slate-800 hover:bg-red-500 flex items-center justify-center transition-colors duration-200"
                      >
                        <Trash2 className="w-4 h-4 text-white" />
                      </button>
                      <p className="text-white font-bold text-xl">
                        ₹{(item.price * item.qty).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 sticky top-24">
                <h2 className="text-xl font-bold text-white mb-6">
                  Order Summary
                </h2>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-400">
                    <span>Subtotal</span>
                    <span>₹{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Taxes & Fees</span>
                    <span>₹{taxes.toFixed(2)}</span>
                  </div>
                  <div className="border-t border-slate-800 border-dashed pt-3 mt-3">
                    <div className="flex justify-between text-white font-bold text-xl">
                      <span>Total</span>
                      <span className="text-orange-400">₹{total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handlePlaceOrder}
                  disabled={loading}
                  className={`w-full py-4 rounded-xl font-bold text-white transition-all duration-300 ${
                    loading
                      ? "bg-slate-700 cursor-not-allowed"
                      : "bg-orange-500 hover:bg-orange-600 active:scale-95"
                  }`}
                >
                  {loading ? "Placing Order..." : "Place Order"}
                </button>

                {message && (
                  <p className={`mt-4 text-center text-sm ${
                    message.includes("success") ? "text-green-400" : "text-gray-400"
                  }`}>
                    {message}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}