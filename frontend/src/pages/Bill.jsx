const Bill = ({ cart }) => {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  return (
    <div className="p-8 text-center">
      <h2 className="text-3xl font-bold text-amber-600 mb-4">Order Bill</h2>
      {cart.length === 0 ? (
        <p>No items ordered.</p>
      ) : (
        <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold mb-4">Order Summary</h3>
          {cart.map((item) => (
            <div key={item.id} className="flex justify-between mb-2">
              <span>{item.name} x {item.qty}</span>
              <span>₹{item.price * item.qty}</span>
            </div>
          ))}
          <hr className="my-3" />
          <p className="text-lg font-bold">Total: ₹{total}</p>
          <p className="text-green-600 mt-3 font-medium">✅ Order Placed Successfully!</p>
        </div>
      )}
    </div>
  );
};

export default Bill;