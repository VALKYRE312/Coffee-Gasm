import { useCart } from "../context/CartContext";

export default function Checkout() {
  const { cart } = useCart();
 const total = cart.reduce(
  (sum, item) => sum + Number(String(item.price).replace(/[₹,]/g, "").trim()),
  0
);


  return (
    <div className="p-8">
      <h1 className="text-3xl font-semibold text-amber-900 mb-6">Checkout</h1>

      {cart.length === 0 ? (
        <p>No items to checkout.</p>
      ) : (
        <form className="space-y-4">
          <input type="text" placeholder="Full Name" className="w-full p-2 border rounded" />
          <input type="text" placeholder="Delivery Address" className="w-full p-2 border rounded" />
          <select className="w-full p-2 border rounded">
            <option>Credit/Debit Card</option>
            <option>UPI</option>
            <option>Cash on Delivery</option>
          </select>

          <button className="bg-amber-400 text-white px-6 py-2 rounded-lg hover:bg-amber-500 transition">
            Pay ₹{total}
          </button>
        </form>
      )}
    </div>
  );
}
