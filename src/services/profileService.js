// src/services/profileService.js
import { getAuthHeaders } from "../utils/authUtils";

const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

const profileService = {
  async getProfile() {
    const res = await fetch(`${BASE_URL}/api/profile`, {
      headers: getAuthHeaders(),
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.message || "Failed to load profile");
    }
    return data.data; // UserProfileResponse
  },

  async updateProfile(payload) {
    const res = await fetch(`${BASE_URL}/api/profile`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.message || "Failed to update profile");
    }
    return data.data; // updated profile
  },

  async deactivate() {
    const res = await fetch(`${BASE_URL}/api/profile/deactivate`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.message || "Failed to deactivate account");
    }
    return data;
  },
};

export default profileService;
