// src/pages/WishlistPage.jsx
import React, { useEffect, useState } from "react";
import wishlistService from "../services/wishlistService";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

export default function WishlistPage() {
  const { isAuthenticated, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate("/login");
    }
  }, [authLoading, isAuthenticated, navigate]);

  useEffect(() => {
    if (isAuthenticated) {
      loadWishlist();
    }
  }, [isAuthenticated]);

  const loadWishlist = async () => {
    try {
      setLoading(true);
      setError("");
      const list = await wishlistService.getWishlist();
      setItems(list || []);
    } catch (err) {
      console.error("Wishlist error:", err);
      setError(err.message || "Failed to load wishlist");
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (productId) => {
    try {
      await wishlistService.removeFromWishlist(productId);
      setItems((prev) => prev.filter((i) => i.productId !== productId));
    } catch (err) {
      alert(err.message || "Failed to remove from wishlist");
    }
  };

  const handleMoveToProduct = (slug, id) => {
    if (slug) {
      navigate(`/products/${id}`);
    } else {
      navigate(`/products/${id}`);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-md p-6">
        <h1 className="text-2xl font-bold mb-4 text-gray-800">My Wishlist</h1>

        {error && <p className="text-red-600 mb-3 text-sm">{error}</p>}

        {items.length === 0 ? (
          <div className="text-center py-10">
            <p className="text-gray-600 mb-4">
              Your wishlist is empty. Start adding products you love.
            </p>
            <Link
              to="/products"
              className="inline-block px-6 py-2 bg-green-600 text-white rounded-full text-sm font-semibold hover:bg-green-700"
            >
              Browse products
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 border-b pb-4 last:border-b-0"
              >
                <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                  <img
                    src={
                      item.productImage
                        ? item.productImage
                        : `${BASE_URL}/placeholder-product.png`
                    }
                    alt={item.productName}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = "/placeholder-product.png";
                    }}
                  />
                </div>
                <div className="flex-1">
                  <h2 className="font-semibold text-gray-900">
                    {item.productName}
                  </h2>
                  {item.category && (
                    <p className="text-xs text-gray-500">{item.category}</p>
                  )}
                  <p className="text-xs mt-1">
                    {item.inStock ? (
                      <span className="text-green-600 font-medium">
                        In stock
                      </span>
                    ) : (
                      <span className="text-red-500 font-medium">
                        Out of stock
                      </span>
                    )}
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() =>
                      handleMoveToProduct(item.slug, item.productId)
                    }
                    className="px-4 py-1 text-sm bg-green-600 text-white rounded-full hover:bg-green-700"
                  >
                    View
                  </button>
                  <button
                    onClick={() => handleRemove(item.productId)}
                    className="px-4 py-1 text-xs border border-gray-300 rounded-full text-gray-600 hover:bg-gray-50"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
