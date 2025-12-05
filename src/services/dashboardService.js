// src/services/dashboardService.js
import { getAuthHeaders } from "../utils/authUtils";

const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

const dashboardService = {
  async getUserDashboard() {
    const res = await fetch(`${BASE_URL}/api/users/dashboard`, {
      headers: getAuthHeaders(),
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.message || "Failed to load dashboard");
    }
    return data.data; // UserDashboardResponse
  },
};

export default dashboardService;
