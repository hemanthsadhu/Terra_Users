import { getAuthHeaders } from '../utils/authUtils';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

export const orderService = {
  // Create order from cart
  createOrder: async (shippingAddressId, notes = '', couponCode = '') => {
    const response = await fetch(`${BASE_URL}/api/orders`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({
        shippingAddressId,
        notes,
        couponCode,
        shippingAmount: 50
      })
    });
    
    if (!response.ok) {
      if (response.status === 401) {
        window.location.href = '/login';
        throw new Error('Session expired. Please login again.');
      }
      const error = await response.json();
      throw new Error(error.message || 'Failed to create order');
    }
    
    return response.json();
  },

  // Get customer orders (paginated)
  getMyOrders: async (page = 0, size = 10) => {
    const response = await fetch(
      `${BASE_URL}/api/orders/my-orders?page=${page}&size=${size}`,
      {
        method: 'GET',
        headers: getAuthHeaders()
      }
    );
    
    if (!response.ok) {
      if (response.status === 401) {
        window.location.href = '/login';
        throw new Error('Session expired. Please login again.');
      }
      const error = await response.json();
      throw new Error(error.message || 'Failed to fetch orders');
    }
    
    return response.json();
  },

  // Get single order details
  getOrderDetails: async (orderId) => {
    const response = await fetch(`${BASE_URL}/api/orders/${orderId}`, {
      method: 'GET',
      headers: getAuthHeaders()
    });
    
    if (!response.ok) {
      if (response.status === 401) {
        window.location.href = '/login';
        throw new Error('Session expired. Please login again.');
      }
      const error = await response.json();
      throw new Error(error.message || 'Failed to fetch order details');
    }
    
    return response.json();
  },

  // Cancel order
  cancelOrder: async (orderId) => {
    const response = await fetch(`${BASE_URL}/api/orders/${orderId}/cancel`, {
      method: 'PUT',
      headers: getAuthHeaders()
    });
    
    if (!response.ok) {
      if (response.status === 401) {
        window.location.href = '/login';
        throw new Error('Session expired. Please login again.');
      }
      const error = await response.json();
      throw new Error(error.message || 'Failed to cancel order');
    }
    
    return response.json();
  }
};

export default orderService;
