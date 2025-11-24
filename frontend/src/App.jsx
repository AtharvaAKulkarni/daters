import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Cart from "./pages/Cart";
import Bill from "./pages/Bill";
import Footer from "./components/Footer";
import { CartProvider } from "./context/CartContext";
import AuthPage from "./pages/AuthPage";
import Orders from "./pages/Order";
import AdminDashboard from "./pages/AdminDashboard";

function AppContent() {
  const location = useLocation();

  // Check if current path is admin
  const isAdminPage = location.pathname === "/admin";

  return (
    <>
      {!isAdminPage && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/bill" element={<Bill />} />
        <Route path="/login-signup" element={<AuthPage />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
      {!isAdminPage && <Footer />}
    </>
  );
}

function App() {
  return (
    <CartProvider>
      <Router>
        <AppContent />
      </Router>
    </CartProvider>
  );
}

export default App;
