import React, { createContext, useContext } from 'react';
import { useAuth } from './AuthContext';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';
const ApiClientContext = createContext(null);

export const ApiClientProvider = ({ children }) => {
  const { logout } = useAuth();

  const getToken = () => {
    try {
      return localStorage.getItem('accessToken') || null;
    } catch (e) {
      console.error('Error getting token:', e);
      return null;
    }
  };

  const refreshAccessToken = async () => {
    try {
      const refreshToken = localStorage.getItem('refreshToken');
      if (!refreshToken) {
        throw new Error('No refresh token available');
      }

      const response = await fetch(`${BASE_URL}/api/auth/refresh`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ refreshToken }),
      });

      if (!response.ok) {
        throw new Error('Token refresh failed');
      }

      const result = await response.json();
      if (result.success && result.data.accessToken) {
        console.log('🔄 Token refreshed successfully');
        localStorage.setItem('accessToken', result.data.accessToken);
        return result.data.accessToken;
      }

      throw new Error('Invalid refresh response');
    } catch (error) {
      console.error('❌ Token refresh failed:', error);
      logout(); // Logout user if refresh fails
      throw error;
    }
  };

  const apiClient = async (path, options = {}) => {
    const token = getToken();
    
    const mergedHeaders = {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };

    const finalOptions = {
      ...options,
      headers: mergedHeaders,
    };

    // Ensure path begins with slash
    const safePath = path.startsWith('/') ? path : `/${path}`;
    const url = BASE_URL + safePath;

    try {
      let response = await fetch(url, finalOptions);

      // Handle 401 (token expired) - attempt refresh
      if (response.status === 401) {
        console.log('⚠️ 401 Unauthorized, attempting refresh...');
        
        try {
          const newToken = await refreshAccessToken();
          
          // Retry original request with new token
          mergedHeaders.Authorization = `Bearer ${newToken}`;
          finalOptions.headers = mergedHeaders;
          response = await fetch(url, finalOptions);
        } catch (refreshError) {
          console.error('❌ Could not refresh token, redirecting to login.');
          throw refreshError;
        }
      }

      return response;
    } catch (error) {
      console.error('❌ API request failed:', error);
      throw error;
    }
  };

  return <ApiClientContext.Provider value={apiClient}>{children}</ApiClientContext.Provider>;
};

export const useApiClient = () => {
  const ctx = useContext(ApiClientContext);
  if (!ctx) throw new Error('useApiClient must be used inside ApiClientProvider');
  return ctx;
};
