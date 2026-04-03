import { useParams } from "react-router-dom";

export default function ProductDetail() {
  const { id } = useParams();

  return (
    <div className="p-10 text-center">
      <h1 className="text-3xl font-bold text-amber-900">Product Details</h1>
      <p className="mt-4 text-amber-700">You’re viewing product ID: {id}</p>
    </div>
  );
}
