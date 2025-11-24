import { useEffect, useState } from "react";
import axios from "axios";
import { ChevronDown, ChevronUp, Package, Clock, CheckCircle, XCircle } from "lucide-react";

const STATUS_CONFIG = {
  Pending: { bg: "bg-yellow-500/10", text: "text-yellow-400", icon: Clock },
  Processing: { bg: "bg-blue-500/10", text: "text-blue-400", icon: Clock },
  Completed: { bg: "bg-green-500/10", text: "text-green-400", icon: CheckCircle },
  Delivered: { bg: "bg-green-500/10", text: "text-green-400", icon: CheckCircle },
  Cancelled: { bg: "bg-red-500/10", text: "text-red-400", icon: XCircle },
};

const PAYMENT_CONFIG = {
  Paid: { bg: "bg-green-500/10", text: "text-green-400" },
  Unpaid: { bg: "bg-yellow-500/10", text: "text-yellow-400" },
  Pending: { bg: "bg-yellow-500/10", text: "text-yellow-400" },
  Refunded: { bg: "bg-red-500/10", text: "text-red-400" },
};

function formatCurrency(x) {
  return `₹${Number(x).toFixed(2)}`;
}

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [openOrder, setOpenOrder] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const customer_id = localStorage.getItem("customer_id");
        if (!customer_id) {
          setMessage("Not logged in.");
          setOrders([]);
          return;
        }

        const res = await axios.get(
          `http://localhost:5000/api/order/customer/${customer_id}`,
          { withCredentials: true }
        );
        setOrders(res.data || []);
      } catch (err) {
        console.error(err);
        setMessage(err.response?.data?.message || "Failed to load orders");
      } finally {
        setLoading(false);
      }
    };
    
    fetchOrders();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 relative">
        <div className="fixed inset-0 bg-gradient-to-b from-orange-950/10 via-slate-950 to-slate-950 -z-10"></div>
        
        <div className="container mx-auto px-6 py-16 relative z-10 max-w-5xl">
          <div className="mb-10">
            <h1 className="text-5xl font-bold text-white mb-3 tracking-tight">Orders</h1>
            <p className="text-gray-400 text-lg">Loading your orders...</p>
          </div>
          
          <div className="space-y-4">
            {[1, 2].map((i) => (
              <div key={i} className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 animate-pulse">
                <div className="h-6 w-32 bg-slate-800 rounded mb-3"></div>
                <div className="h-4 w-48 bg-slate-800 rounded mb-4"></div>
                <div className="h-10 w-full bg-slate-800 rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!orders || orders.length === 0) {
    return (
      <div className="min-h-screen bg-slate-950 relative">
        <div className="fixed inset-0 bg-gradient-to-b from-orange-950/10 via-slate-950 to-slate-950 -z-10"></div>
        
        <div className="container mx-auto px-6 py-16 relative z-10 max-w-5xl">
          <div className="mb-10">
            <h1 className="text-5xl font-bold text-white mb-3 tracking-tight">Orders</h1>
            <p className="text-gray-400 text-lg">Your order history</p>
          </div>
          
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-20 h-20 rounded-full bg-slate-900 flex items-center justify-center mb-6">
              <Package className="w-10 h-10 text-gray-600" />
            </div>
            <p className="text-gray-400 text-xl mb-2">No orders yet</p>
            <p className="text-gray-600 text-sm mb-6">Place your first order from the menu</p>
            <button
              onClick={() => window.location.href = "/menu"}
              className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-colors duration-200"
            >
              Browse Menu
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 relative">
      <div className="fixed inset-0 bg-gradient-to-b from-orange-950/10 via-slate-950 to-slate-950 -z-10"></div>
      
      <div className="container mx-auto px-6 py-16 relative z-10 max-w-5xl">
        <div className="mb-10">
          <h1 className="text-5xl font-bold text-white mb-3 tracking-tight">Orders</h1>
          <p className="text-gray-400 text-lg">{orders.length} {orders.length === 1 ? 'order' : 'orders'} placed</p>
        </div>

        {message && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
            <p className="text-red-400 text-sm">{message}</p>
          </div>
        )}

        <div className="space-y-4">
          {orders.map((order) => {
            const isOpen = openOrder === order.order_id;
            const StatusIcon = STATUS_CONFIG[order.order_status]?.icon || Clock;
            
            return (
              <div
                key={order.order_id}
                className="bg-slate-900/50 border border-slate-800 rounded-2xl overflow-hidden hover:border-orange-500/30 transition-all duration-300"
              >
                {/* Order Header */}
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center shrink-0">
                        <StatusIcon className={`w-6 h-6 ${STATUS_CONFIG[order.order_status]?.text || 'text-gray-400'}`} />
                      </div>
                      <div>
                        <h3 className="text-white font-bold text-lg mb-1">
                          Order #{order.order_id}
                        </h3>
                        <p className="text-gray-500 text-sm">
                          {new Date(order.order_date).toLocaleDateString('en-US', { 
                            month: 'short', 
                            day: 'numeric', 
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </p>
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="text-orange-400 font-bold text-2xl">
                        {formatCurrency(order.total_amount)}
                      </p>
                    </div>
                  </div>

                  {/* Status badges and items count */}
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className={`px-3 py-1.5 rounded-full text-xs font-semibold ${STATUS_CONFIG[order.order_status]?.bg || 'bg-slate-800'} ${STATUS_CONFIG[order.order_status]?.text || 'text-gray-400'}`}>
                      {order.order_status}
                    </span>
                    <span className={`px-3 py-1.5 rounded-full text-xs font-semibold ${PAYMENT_CONFIG[order.payment_status]?.bg || 'bg-slate-800'} ${PAYMENT_CONFIG[order.payment_status]?.text || 'text-gray-400'}`}>
                      {order.payment_status}
                    </span>
                    <span className="text-gray-500 text-sm">
                      {order.items.length} {order.items.length === 1 ? 'item' : 'items'}
                    </span>
                  </div>
                </div>

                {/* Toggle button */}
                <button
                  onClick={() => setOpenOrder(isOpen ? null : order.order_id)}
                  className="w-full px-6 py-3 bg-slate-800/50 hover:bg-slate-800 flex items-center justify-between transition-colors duration-200 border-t border-slate-800"
                >
                  <span className="text-gray-400 text-sm font-medium">
                    {isOpen ? 'Hide' : 'View'} order details
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-gray-400" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400" />
                  )}
                </button>

                {/* Order Items */}
                {isOpen && (
                  <div className="border-t border-slate-800 bg-slate-900/30">
                    <div className="p-6 space-y-3">
                      {order.items.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between py-3 border-b border-slate-800/50 last:border-0"
                        >
                          <div className="flex-1">
                            <p className="text-white font-medium">{item.menu_item}</p>
                            <p className="text-gray-500 text-sm">Qty: {item.quantity}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-white font-semibold">
                              {formatCurrency(item.item_price * item.quantity)}
                            </p>
                            <p className="text-gray-500 text-xs">
                              {formatCurrency(item.item_price)} each
                            </p>
                          </div>
                        </div>
                      ))}

                      {/* Total summary */}
                      <div className="pt-4 mt-4 border-t border-slate-800">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-400 font-medium">Total Amount</span>
                          <span className="text-orange-400 font-bold text-xl">
                            {formatCurrency(order.total_amount)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}