import { useApiClient } from '../context/AuthorizedFetch';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

// Helper to create cart service with authenticated fetch
export const createCartService = (apiClient) => ({
  // Add item to cart
  addToCart: async (productId, quantity = 1, variantId = null) => {
    const response = await apiClient.post('/api/cart/add', {
      productId,
      quantity,
      variantId
    });
    return response;
  },

  // Get cart
  getCart: async () => {
    const response = await apiClient.get('/api/cart');
    return response;
  },

  // Update cart item quantity
  updateCartItem: async (cartItemId, quantity) => {
    const response = await apiClient.put('/api/cart/items', {
      cartItemId,
      quantity
    });
    return response;
  },

  // Remove item from cart
  removeFromCart: async (productId) => {
    const response = await apiClient.delete(`/api/cart/items/${productId}`);
    return response;
  },

  // Clear cart
  clearCart: async () => {
    const response = await apiClient.delete('/api/cart');
    return response;
  }
});

// Default export for non-hook usage (fallback)
const cartService = {
  addToCart: async (productId, quantity = 1, variantId = null) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${BASE_URL}/api/cart/add`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token ? `Bearer ${token}` : ''
      },
      body: JSON.stringify({ productId, quantity, variantId })
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to add to cart');
    }
    
    return response.json();
  },

  getCart: async () => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${BASE_URL}/api/cart`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token ? `Bearer ${token}` : ''
      }
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to fetch cart');
    }
    
    return response.json();
  },

  updateCartItem: async (cartItemId, quantity) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${BASE_URL}/api/cart/items`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token ? `Bearer ${token}` : ''
      },
      body: JSON.stringify({ cartItemId, quantity })
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to update cart');
    }
    
    return response.json();
  },

  removeFromCart: async (productId) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${BASE_URL}/api/cart/items/${productId}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token ? `Bearer ${token}` : ''
      }
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to remove item');
    }
    
    return response.json();
  },

  clearCart: async () => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${BASE_URL}/api/cart`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token ? `Bearer ${token}` : ''
      }
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to clear cart');
    }
    
    return response.json();
  }
};

export default cartService;
