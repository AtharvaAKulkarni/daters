const MenuItemCard = ({ item, addToCart }) => (
  <div className="bg-white shadow-lg rounded-xl p-4 text-center hover:scale-105 transition">
    <img src={item.img} alt={item.name} className="w-full h-32 object-cover rounded-lg mb-3" />
    <h3 className="text-lg font-semibold">{item.name}</h3>
    <p className="text-gray-500">{item.category}</p>
    <p className="text-amber-600 font-bold mt-2">₹{item.price}</p>
    <button
      onClick={() => addToCart(item)}
      className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg mt-3"
    >
      Add to Cart
    </button>
  </div>
);

export default MenuItemCard;