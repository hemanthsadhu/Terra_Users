// src/services/wishlistService.js
import { getAuthHeaders } from "../utils/authUtils";

const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

const wishlistService = {
  async getWishlist() {
    const res = await fetch(`${BASE_URL}/api/wishlist`, {
      headers: getAuthHeaders(),
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.message || "Failed to load wishlist");
    }
    return data.data; // List<WishlistItemResponse>
  },

  async addToWishlist(productId) {
    const res = await fetch(`${BASE_URL}/api/wishlist/${productId}`, {
      method: "POST",
      headers: getAuthHeaders(),
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.message || "Failed to add to wishlist");
    }
    return data;
  },

  async removeFromWishlist(productId) {
    const res = await fetch(`${BASE_URL}/api/wishlist/${productId}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.message || "Failed to remove from wishlist");
    }
    return data;
  },
};

export default wishlistService;
