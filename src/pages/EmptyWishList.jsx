import { Link } from "react-router-dom";
// import { FaHeartBroken } from "react-icons/fa";
import wishlist0image from '../assets/wishlist0image.png'
export default function EmptyWishlist() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px">
      {/* <FaHeartBroken className="text-5xl text-red-500 mb-4" /> */}
      <img src={wishlist0image} className="text-5xl text-red-500 mb-4 h-40 w-50" alt="logo" />
      <h2 className="text-2xl font-bold text-gray-800 mb-2">Your wishlist is empty</h2>
      <p className="text-gray-600 mb-6">
        Looks like you haven’t added any items yet.
      </p>
      <Link
        to="/products"
        className="px-6 py-2 bg-green-600 text-white rounded text-sm font-semibold hover:bg-green-700"
      >
        Browse Products
      </Link>
    </div>
  );
}
