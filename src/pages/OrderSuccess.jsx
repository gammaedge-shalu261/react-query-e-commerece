import { Link } from "react-router-dom";

export default function OrderSuccess() {
  return (
    <div className="h-[80vh] flex flex-col justify-center items-center">
      <h1 className="text-3xl font-bold text-green-600">🎉 Order Successful!</h1>
      <p className="text-gray-600 mt-2">Thank you for shopping with us ❤️</p>

      <Link to="/" className="mt-4 bg-blue-600 text-white px-6 py-2 rounded shadow hover:bg-blue-700">
        Continue Shopping 🛍️
      </Link>
    </div>
  );
}