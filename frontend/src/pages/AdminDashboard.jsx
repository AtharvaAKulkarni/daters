// src/pages/AdminDashboard.jsx
import { useState, useEffect } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";

export default function AdminDashboard() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
  const [activeTab, setActiveTab] = useState("orders");
  const [orders, setOrders] = useState([]);
  const [completedOrders, setCompltedOrders] = useState([]);
  const [menu, setMenu] = useState([]);
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [openOrder, setOpenOrder] = useState(null);
  const [updatingOrderId, setUpdatingOrderId] = useState(null);
  const [openCompleted, setOpenCompleted] = useState(false);
    // MENU EDIT STATE
  const [editMenuItem, setEditMenuItem] = useState(null);
  // Auto login check
  useEffect(() => {
    const token = localStorage.getItem("admin_token");
    if (token && !loggedIn) {
      setLoggedIn(true);
      fetchOrders();
    }
  }, [loggedIn]);

  // ========== API CALLS ==========
  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/order", {
        withCredentials: true,
      });
      setOrders(res.data || []);
    } catch {
      toast.error("Failed to load orders");
    } finally {
      setLoading(false);
    }
  };
  const fetchCompleted=async()=>{
    try{
      const res=await axios.get("http://localhost:5000/api/order/completed", {
        withCredentials:true,
      })
      setCompletedOrders(res.data ||[]);
    }
    catch{
      toast.error("Failed to load orders");
    }
  }
  const fetchMenu = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/menu");
      setMenu(res.data || []);
    } catch {
      toast.error("Failed to load menu");
    } finally {
      setLoading(false);
    }
  };

  const fetchInventory = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/inventory");
      setInventory(res.data || []);
    } catch {
      toast.error("Failed to load inventory");
    } finally {
      setLoading(false);
    }
  };

  // ========== ADMIN ACTIONS ==========
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/admin/login", form, {
        withCredentials: true,
      });
      if (res.data.token) localStorage.setItem("admin_token", res.data.token);
      setLoggedIn(true);
      toast.success("Welcome Admin 👋");
      fetchOrders();
    } catch {
      toast.error("Login failed!");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("admin_token");
    setLoggedIn(false);
    toast("Logged out successfully");
  };

  const handleStatusChange = async (id, status) => {
    try {
      setUpdatingOrderId(id);
      toast.loading("Updating status...", { id: `u-${id}` });
      await axios.put(
        `http://localhost:5000/api/admin/updateStatus/${id}`,
        { order_status: status },
        { withCredentials: true }
      );
      toast.success("Status updated", { id: `u-${id}` });
      fetchOrders();
    } catch {
      toast.error("Failed to update status", { id: `u-${id}` });
    } finally {
      setUpdatingOrderId(null);
    }
  };

  // ================================
  // MENU ACTIONS
  // ================================

  const handleMenuDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/menu/${id}`);
      toast.success("Item deleted");
      fetchMenu();
    } catch {
      toast.error("Failed to delete item");
    }
  };

  const handleMenuEdit = (id) => {
    const item = menu.find((m) => m.id === id);
    setEditMenuItem(item);
  };

  const handleMenuUpdate = async () => {
    try {
      const { id, name, price, category, availability } = editMenuItem;

      await axios.put(`http://localhost:5000/api/menu/${id}`, {
        name,
        price,
        category,
        availability,
      });

      toast.success("Menu updated!");
      setEditMenuItem(null);
      fetchMenu();
    } catch {
      toast.error("Failed to update menu");
    }
  };

  // FORM INPUT UPDATES
  const handleEditInput = (e) => {
    const { name, value } = e.target;
    setEditMenuItem((prev) => ({ ...prev, [name]: value }));
  };

  // ========== LOGIN SCREEN ==========
  if (!loggedIn) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50 px-4">
        <Toaster />
        <form
          onSubmit={handleLogin}
          className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md"
        >
          <h1 className="text-2xl font-bold mb-6 text-center">Admin Login</h1>
          <input
            type="email"
            placeholder="Email"
            className="w-full border p-3 rounded-lg mb-4"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full border p-3 rounded-lg mb-4"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg">
            Login
          </button>
        </form>
      </div>
    );
  }

  // ========== DASHBOARD LAYOUT ==========
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Toaster />
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md p-6 flex flex-col justify-between">
        <div>
          <h2 className="text-xl font-bold mb-6">Admin Dashboard</h2>
          <nav className="space-y-3">
            <button
              onClick={() => {
                setActiveTab("orders");
                fetchOrders();
              }}
              className={`block w-full text-left px-3 py-2 rounded-lg ${activeTab === "orders"
                  ? "bg-blue-600 text-white"
                  : "hover:bg-gray-100"
                }`}
            >
              📦 Orders
            </button>
            <button
              onClick={() => {
                setActiveTab("menu");
                fetchMenu();
              }}
              className={`block w-full text-left px-3 py-2 rounded-lg ${activeTab === "menu"
                  ? "bg-blue-600 text-white"
                  : "hover:bg-gray-100"
                }`}
            >
              🍔 Menu
            </button>
            <button
              onClick={() => {
                setActiveTab("inventory");
                fetchInventory();
              }}
              className={`block w-full text-left px-3 py-2 rounded-lg ${activeTab === "inventory"
                  ? "bg-blue-600 text-white"
                  : "hover:bg-gray-100"
                }`}
            >
              📦 Inventory
            </button>
          </nav>
        </div>

        <button
          onClick={handleLogout}
          className="w-full bg-red-50 text-red-600 hover:bg-red-100 py-2 rounded-lg mt-6"
        >
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        {loading && <p className="text-gray-500">Loading...</p>}

        {/* ORDERS */}
        {activeTab === "orders" && (
          <>
            <h2 className="text-2xl font-semibold mb-6">Orders Management</h2>

            {/* Pending Orders */}
            <section className="mb-8">
              <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                <span className="text-yellow-600">🕒</span> Pending Orders (
                {orders?.filter((o) => o?.order_status === "Pending").length || 0})
              </h3>

              {loading ? (
                <p className="text-gray-500">Loading...</p>
              ) : !orders || orders.length === 0 ? (
                <p className="text-gray-500">No orders found.</p>
              ) : orders.filter((o) => o?.order_status === "Pending").length === 0 ? (
                <p className="text-gray-500">No pending orders right now.</p>
              ) : (
                <div className="space-y-4">
                  {orders
                    .filter((order) => order?.order_status === "Pending")
                    .map((order) => {
                      const isOpen = openOrder === order.order_id;
                      return (
                        <div
                          key={order.order_id}
                          className="bg-white rounded-2xl shadow-sm border p-5"
                        >
                          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                            <div>
                              <p className="font-semibold text-lg">
                                Order #{order.order_id}{" "}
                                <span className="text-gray-500 text-sm">
                                  — {order.customer_name || "Unknown"}
                                </span>
                              </p>
                              <p className="text-sm text-gray-500">
                                {order.order_date
                                  ? new Date(order.order_date).toLocaleString()
                                  : "No date"}
                              </p>
                            </div>

                            <div className="flex flex-wrap gap-2 items-center">
                              <button
                                onClick={() =>
                                  handleStatusChange(order.order_id, "Delivered")
                                }
                                className="bg-green-500 hover:bg-green-600 text-white text-sm px-3 py-1 rounded"
                                disabled={updatingOrderId === order.order_id}
                              >
                                Mark Completed
                              </button>

                              <span
                                className={`px-3 py-1 rounded-full text-xs font-medium ${order.payment_status === "Paid"
                                    ? "bg-green-100 text-green-800"
                                    : "bg-yellow-100 text-yellow-800"
                                  }`}
                              >
                                {order.payment_status || "Unknown"}
                              </span>

                              <p className="font-semibold text-gray-700">
                                ₹{Number(order.total_amount || 0).toFixed(2)}
                              </p>

                              <button
                                onClick={() =>
                                  setOpenOrder(isOpen ? null : order.order_id)
                                }
                                className="text-blue-600 text-sm font-medium hover:underline"
                              >
                                {isOpen ? "Hide items" : "View items"}
                              </button>
                            </div>
                          </div>

                          {isOpen && order?.items && (
                            <div className="mt-4 border-t pt-3">
                              <table className="w-full text-sm">
                                <thead className="bg-gray-50">
                                  <tr>
                                    <th className="text-left p-2">Item</th>
                                    <th className="text-center p-2">Qty</th>
                                    <th className="text-right p-2">Price</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {order.items.map((it, idx) => (
                                    <tr key={idx} className="border-t">
                                      <td className="p-2">{it.menu_item}</td>
                                      <td className="p-2 text-center">
                                        {it.quantity}
                                      </td>
                                      <td className="p-2 text-right">
                                        ₹{Number(it.item_price || 0).toFixed(2)}
                                      </td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          )}
                        </div>
                      );
                    })}
                </div>
              )}
            </section>

            {/* Completed Orders (Collapsible) */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold flex items-center gap-2">
                  <span className="text-green-600">✅</span> Completed Orders (
                  {orders?.filter((o) => o?.order_status === "Delivered").length || 0})
                </h3>
                <button
                  onClick={() => setOpenCompleted((s) => !s)}
                  className="text-sm text-blue-600 hover:underline"
                >
                  {openCompleted ? "Hide completed" : "Show completed"}
                </button>
              </div>

              {openCompleted && (
                <div className="space-y-4">
                  {orders?.filter((o) => o?.order_status === "Delivered").length === 0 ? (
                    <p className="text-gray-500">No completed orders yet.</p>
                  ) : (
                    orders
                      .filter((o) => o?.order_status === "Delivered")
                      .map((order) => {
                        const isOpen = openOrder === order.order_id;
                        return (
                          <div
                            key={order.order_id}
                            className="bg-white rounded-2xl shadow-sm border p-5"
                          >
                            <div className="flex justify-between items-center">
                              <div>
                                <p className="font-semibold">
                                  Order #{order.order_id} —{" "}
                                  <span className="text-gray-500">
                                    {order.customer_name || "Unknown"}
                                  </span>
                                </p>
                                <p className="text-sm text-gray-500">
                                  {order.order_date
                                    ? new Date(order.order_date).toLocaleString()
                                    : "No date"}
                                </p>
                              </div>

                              <div className="flex items-center gap-3">
                                <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                  Delivered
                                </span>
                                <p className="font-semibold">
                                  ₹{Number(order.total_amount || 0).toFixed(2)}
                                </p>
                                <button
                                  onClick={() =>
                                    setOpenOrder(isOpen ? null : order.order_id)
                                  }
                                  className="text-blue-600 text-sm font-medium hover:underline"
                                >
                                  {isOpen ? "Hide items" : "View items"}
                                </button>
                              </div>
                            </div>

                            {isOpen && order?.items && (
                              <div className="mt-3 border-t pt-3">
                                <table className="w-full text-sm">
                                  <thead className="bg-gray-50">
                                    <tr>
                                      <th className="text-left p-2">Item</th>
                                      <th className="text-center p-2">Qty</th>
                                      <th className="text-right p-2">Price</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {order.items.map((it, idx) => (
                                      <tr key={idx} className="border-t">
                                        <td className="p-2">{it.menu_item}</td>
                                        <td className="p-2 text-center">
                                          {it.quantity}
                                        </td>
                                        <td className="p-2 text-right">
                                          ₹{Number(it.item_price || 0).toFixed(2)}
                                        </td>
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            )}
                          </div>
                        );
                      })
                  )}
                </div>
              )}
            </section>
          </>
        )}

         {activeTab === "menu" && (
          <>
            <h2 className="text-2xl font-semibold mb-4">Menu</h2>

            {menu.length === 0 ? (
              <p>No items</p>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {menu.map((item) => (
                  <div key={item.id} className="bg-white border rounded-xl shadow p-4">
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-gray-600 mb-1">₹{item.price}</p>
                    <p className="text-gray-500">{item.category}</p>
                    <p className="text-gray-500 mb-3">{item.availability}</p>

                    <div className="flex justify-between">
                      <button
                        onClick={() => handleMenuEdit(item.id)}
                        className="px-3 py-1 bg-yellow-400 rounded"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleMenuDelete(item.id)}
                        className="px-3 py-1 bg-red-500 text-white rounded"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* -----------------------------
          EDIT MENU POPUP
        ------------------------------*/}
        {editMenuItem && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
            <div className="bg-white p-6 rounded-lg w-96 shadow-xl">
              <h3 className="text-xl font-semibold mb-4">Edit Menu Item</h3>

              <input
                className="w-full border p-2 rounded mb-2"
                name="name"
                value={editMenuItem.name}
                onChange={handleEditInput}
                placeholder="Name"
              />

              <input
                className="w-full border p-2 rounded mb-2"
                name="price"
                type="number"
                value={editMenuItem.price}
                onChange={handleEditInput}
                placeholder="Price"
              />

              <input
                className="w-full border p-2 rounded mb-2"
                name="category"
                value={editMenuItem.category}
                onChange={handleEditInput}
                placeholder="Category"
              />

              <input
                className="w-full border p-2 rounded mb-4"
                name="availability"
                value={editMenuItem.availability}
                onChange={handleEditInput}
                placeholder="Availability"
              />

              <div className="flex justify-between">
                <button
                  onClick={handleMenuUpdate}
                  className="px-4 py-1 bg-blue-600 text-white rounded"
                >
                  Update
                </button>

                <button
                  onClick={() => setEditMenuItem(null)}
                  className="px-4 py-1 bg-gray-400 text-white rounded"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* INVENTORY */}
        {activeTab === "inventory" && (
          <>
            <h2 className="text-2xl font-semibold mb-4">Inventory</h2>
            {inventory.length === 0 ? (
              <p>No inventory data available.</p>
            ) : (
              <table className="w-full bg-white border rounded-xl shadow">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="p-3 text-left">Item</th>
                    <th className="p-3 text-center">Quantity</th>
                    <th className="p-3 text-center">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {inventory.map((it) => (
                    <tr key={it.id} className="border-t">
                      <td className="p-3">{it.item_name}</td>
                      <td className="p-3 text-center">{it.quantity}</td>
                      <td
                        className={`p-3 text-center font-medium ${it.quantity < 10
                            ? "text-red-600"
                            : "text-green-600"
                          }`}
                      >
                        {it.quantity < 10 ? "Low Stock" : "Available"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </>
        )}
      </main>
    </div>
  );
}
