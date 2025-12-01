/**
 * Authentication Utility Functions
 * Centralized token and auth management
 */

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

/**
 * Get authentication token from storage
 */
export const getToken = () => {
  return localStorage.getItem('token') || 
         localStorage.getItem('accessToken') ||
         sessionStorage.getItem('token') ||
         sessionStorage.getItem('accessToken');
};

/**
 * Get authentication headers with JWT token
 */
export const getAuthHeaders = () => {
  const token = getToken();
  
  if (!token) {
    console.warn('⚠️ No authentication token found');
  }
  
  return {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  };
};

/**
 * Check if user is authenticated
 */
export const isAuthenticated = () => {
  const token = getToken();
  return !!token;
};

/**
 * Save authentication token
 */
export const saveToken = (token) => {
  localStorage.setItem('token', token);
};

/**
 * Save user data
 */
export const saveUser = (user) => {
  localStorage.setItem('user', JSON.stringify(user));
};

/**
 * Get user data from storage
 */
export const getUser = () => {
  const userStr = localStorage.getItem('user');
  try {
    return userStr ? JSON.parse(userStr) : null;
  } catch (error) {
    console.error('Error parsing user data:', error);
    return null;
  }
};

/**
 * Clear authentication data
 */
export const clearAuth = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('accessToken');
  localStorage.removeItem('user');
  sessionStorage.removeItem('token');
  sessionStorage.removeItem('accessToken');
};

/**
 * Make authenticated API request
 */
export const apiRequest = async (endpoint, options = {}) => {
  const url = `${BASE_URL}${endpoint}`;
  
  const config = {
    ...options,
    headers: {
      ...getAuthHeaders(),
      ...options.headers,
    },
  };

  try {
    const response = await fetch(url, config);
    
    // Handle 401 Unauthorized
    if (response.status === 401) {
      console.error('❌ Unauthorized - session expired');
      clearAuth();
      window.location.href = '/login';
      throw new Error('Session expired. Please login again.');
    }

    return response;
  } catch (error) {
    console.error('API Request Error:', error);
    throw error;
  }
};

export default {
  getToken,
  getAuthHeaders,
  isAuthenticated,
  saveToken,
  saveUser,
  getUser,
  clearAuth,
  apiRequest
};
