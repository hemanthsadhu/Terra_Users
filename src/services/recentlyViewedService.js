// src/services/recentlyViewedService.js
import { getAuthHeaders } from "../utils/authUtils";

const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

const recentlyViewedService = {
  async getRecentlyViewed() {
    const res = await fetch(`${BASE_URL}/api/recently-viewed`, {
      headers: getAuthHeaders(),
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.message || "Failed to load recently viewed");
    }
    return data.data; // List<RecentlyViewedResponse>
  },

  async trackView(productId) {
    const res = await fetch(`${BASE_URL}/api/recently-viewed/${productId}`, {
      method: "POST",
      headers: getAuthHeaders(),
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.message || "Failed to track view");
    }
    return data;
  },
};

export default recentlyViewedService;
