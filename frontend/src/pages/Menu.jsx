import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";
import toast from "react-hot-toast";
import axios from "axios";
import { Plus } from "lucide-react";

const Menu = () => {
  const [menuItems, setMenuItems] = useState([]);
  
  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/menu");
        setMenuItems(res.data);
      } catch (err) {
        console.error("Error fetching menu:", err);
        toast.error("Failed to load menu");
      }
    };
    fetchMenu();
  }, []);
  
  const { addToCart } = useCart();
  
  const handleAddToCart = (item) => {
    addToCart(item);
    toast.success(`${item.name} added to cart`, {
      icon: '✓',
      style: {
        borderRadius: '12px',
        background: '#1a1a1a',
        color: '#fff',
      },
    });
  };
  
  return (
    <div className="min-h-screen bg-slate-950 relative">
      {/* Subtle gradient background */}
      <div className="fixed inset-0 bg-gradient-to-b from-orange-950/10 via-slate-950 to-slate-950 -z-10"></div>
      
      <div className="container mx-auto px-6 py-16 relative z-10 max-w-7xl">
        {/* Minimal header */}
        <div className="mb-14">
          <h1 className="text-5xl font-bold text-white mb-3 tracking-tight">
            Menu
          </h1>
          <p className="text-gray-400 text-lg">
            Fresh dishes, made daily
          </p>
        </div>
        
        {/* Compact menu grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
          {menuItems.map((item) => (
            <div
              key={item.id}
              className="group relative bg-slate-900/50 rounded-2xl overflow-hidden border border-slate-800 hover:border-orange-500/30 transition-all duration-300"
            >
              {/* Compact image */}
              <div className="relative h-40 overflow-hidden">
                <img
                  src={`src/assets/${item.name.toLowerCase()}.webp`}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-60"></div>
              </div>
              
              {/* Minimal content */}
              <div className="p-4">
                <h3 className="font-semibold text-white text-sm mb-2 line-clamp-1">
                  {item.name}
                </h3>
                
                <div className="flex items-center justify-between">
                  <span className="text-orange-400 font-bold text-lg">
                    ₹{item.price}
                  </span>
                  
                  {/* Minimal add button */}
                  <button
                    onClick={() => handleAddToCart(item)}
                    className="w-8 h-8 rounded-full bg-orange-500 hover:bg-orange-600 flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95"
                  >
                    <Plus className="w-4 h-4 text-white" strokeWidth={3} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Menu;