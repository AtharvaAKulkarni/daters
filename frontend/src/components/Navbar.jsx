import { Link } from "react-router-dom";
import { ShoppingCart, Package, Utensils, User, LogOut } from "lucide-react";
import { useState, useEffect } from "react";

const Navbar = () => {
  const [username, setUsername] = useState(null);
  const [showLogoutMenu, setShowLogoutMenu] = useState(false);

  useEffect(() => {
    const storedUsername = localStorage.getItem("username");
    setUsername(storedUsername);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("username");
    localStorage.removeItem("customer_id");
    window.location.href = "/login-signup";
  };

  return (
    <nav className="bg-slate-900/95 backdrop-blur-lg border-b border-slate-800 sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center max-w-7xl">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
            <span className="text-white font-black text-xl">C</span>
          </div>
          <h1 className="text-xl font-bold text-white group-hover:text-orange-400 transition-colors">
            Canteen
          </h1>
        </Link>

        {/* Nav Links */}
        <div className="flex items-center gap-8">
          <Link 
            to="/" 
            className="text-gray-300 hover:text-orange-400 transition-colors font-medium"
          >
            Home
          </Link>
          <Link 
            to="/menu" 
            className="flex items-center gap-2 text-gray-300 hover:text-orange-400 transition-colors font-medium"
          >
            <Utensils className="w-4 h-4" />
            Menu
          </Link>
          <Link 
            to="/cart" 
            className="flex items-center gap-2 text-gray-300 hover:text-orange-400 transition-colors font-medium"
          >
            <ShoppingCart className="w-4 h-4" />
            Cart
          </Link>
          <Link 
            to="/orders" 
            className="flex items-center gap-2 text-gray-300 hover:text-orange-400 transition-colors font-medium"
          >
            <Package className="w-4 h-4" />
            Orders
          </Link>
          
          {/* User Menu or Sign In */}
          {username ? (
            <div className="relative">
              <button
                onClick={() => setShowLogoutMenu(!showLogoutMenu)}
                className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-xl transition-all duration-200"
              >
                <User className="w-4 h-4" />
                {username}
              </button>

              {/* Logout Dropdown */}
              {showLogoutMenu && (
                <>
                  {/* Backdrop to close menu */}
                  <div 
                    className="fixed inset-0 z-10" 
                    onClick={() => setShowLogoutMenu(false)}
                  ></div>
                  
                  {/* Dropdown Menu */}
                  <div className="absolute right-0 mt-2 w-48 bg-slate-800 border border-slate-700 rounded-xl shadow-xl z-20 overflow-hidden">
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-3 text-left text-gray-300 hover:bg-red-500 hover:text-white transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <Link 
              to="/login-signup" 
              className="flex items-center gap-2 px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-all duration-200 active:scale-95"
            >
              <User className="w-4 h-4" />
              Sign In
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;  