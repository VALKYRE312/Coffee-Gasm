import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

export default function Cart() {
  const { cart, removeFromCart, clearCart, wishlist, removeFromWishlist } = useCart();

  const total = cart.reduce(
  (sum, item) => sum + Number(String(item.price).replace(/[₹,]/g, "").trim()),
  0
);



  return (
    <div className="p-8">
      <h1 className="text-3xl font-semibold text-amber-900 mb-6">Your Cart</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <div className="space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="flex justify-between items-center p-4 border rounded-lg">
                <span>{item.name}</span>
                <span>₹{item.price}</span>
                <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:underline">
                  Remove
                </button>
              </div>
            ))}
          </div>

          <p className="text-lg font-semibold mt-4">Total: ₹{total}</p>

          <div className="flex gap-4 mt-4">
            <Link
              to="/checkout"
              className="bg-amber-400 text-white px-6 py-2 rounded-lg hover:bg-amber-500 transition"
            >
              Checkout
            </Link>
            <button onClick={clearCart} className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transition">
              Clear Cart
            </button>
          </div>
        </>
      )}

      {wishlist.length > 0 && (
        <div className="mt-8">
          <h2 className="text-2xl font-semibold text-amber-900 mb-4">Wishlist Items</h2>
          <div className="space-y-2">
            {wishlist.map((item) => (
              <div key={item.id} className="flex justify-between items-center p-2 border rounded-lg">
                <span>{item.name}</span>
                <span>₹{item.price}</span>
                <button onClick={() => removeFromWishlist(item.id)} className="text-red-500 hover:underline">
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
