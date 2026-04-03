import { useCart } from "@/context/CartContext"

export default function ProductCard({ product }) {
  const { addToCart } = useCart()

  return (
    <div className="bg-white rounded-2xl shadow-lg p-4 flex flex-col items-center hover:scale-105 transition">
      <img
        src={product.image}
        alt={product.name}
        className="rounded-xl w-64 h-48 object-cover mb-4"
      />
      <h3 className="text-xl font-semibold text-amber-800">{product.name}</h3>
      <p className="text-gray-600 mt-2">₹{product.price}</p>
      <button
        onClick={() => addToCart(product)}
        className="mt-4 bg-amber-700 text-white px-6 py-2 rounded-full hover:bg-amber-800"
      >
        Add to Cart
      </button>
    </div>
  )
}
