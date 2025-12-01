import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

export const CartProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [cart, setCart] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const [loading, setLoading] = useState(false);

  const getAuthHeaders = () => {
    const token = localStorage.getItem('token') || 
                  localStorage.getItem('accessToken') ||
                  sessionStorage.getItem('token');
    
    return {
      'Content-Type': 'application/json',
      'Authorization': token ? `Bearer ${token}` : ''
    };
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchCart();
    } else {
      setCart(null);
      setCartCount(0);
    }
  }, [isAuthenticated]);

  const fetchCart = async () => {
    if (!isAuthenticated) return;
    
    try {
      setLoading(true);
      
      const response = await fetch(`${BASE_URL}/api/cart`, {
        method: 'GET',
        headers: getAuthHeaders()
      });
      
      if (!response.ok) {
        console.error('Failed to fetch cart:', response.status);
        setCart(null);
        setCartCount(0);
        return;
      }
      
      const result = await response.json();
      console.log('✅ Cart fetched:', result);
      
      if (result.success && result.data) {
        setCart(result.data);
        // ✅ Get totalItems from CartResponse
        const itemCount = result.data.totalItems || 0;
        console.log('🛒 Cart item count:', itemCount);
        setCartCount(itemCount);
      } else {
        setCart(null);
        setCartCount(0);
      }
    } catch (error) {
      console.error('❌ Error fetching cart:', error);
      setCart(null);
      setCartCount(0);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (productId, quantity = 1, variantId = null) => {
    try {
      console.log('➕ Adding to cart:', { productId, quantity, variantId });
      
      const response = await fetch(`${BASE_URL}/api/cart/add`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({ productId, quantity, variantId })
      });
      
      if (!response.ok) {
        const error = await response.json();
        console.error('❌ Add to cart failed:', error);
        throw new Error(error.message || 'Failed to add to cart');
      }
      
      const result = await response.json();
      console.log('✅ Added to cart:', result);
      
      if (result.success) {
        // ✅ FORCE REFRESH CART
        await fetchCart();
        return true;
      }
      return false;
    } catch (error) {
      console.error('❌ Error adding to cart:', error);
      throw error;
    }
  };

  const updateQuantity = async (cartItemId, quantity) => {
    try {
      const response = await fetch(`${BASE_URL}/api/cart/items`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify({ cartItemId, quantity })
      });
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to update cart');
      }
      
      const result = await response.json();
      if (result.success) {
        await fetchCart();
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error updating cart:', error);
      throw error;
    }
  };

  const removeItem = async (productId) => {
    try {
      const response = await fetch(`${BASE_URL}/api/cart/items/${productId}`, {
        method: 'DELETE',
        headers: getAuthHeaders()
      });
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to remove item');
      }
      
      const result = await response.json();
      if (result.success) {
        await fetchCart();
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error removing from cart:', error);
      throw error;
    }
  };

  const clearCart = async () => {
    try {
      const response = await fetch(`${BASE_URL}/api/cart`, {
        method: 'DELETE',
        headers: getAuthHeaders()
      });
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to clear cart');
      }
      
      const result = await response.json();
      if (result.success) {
        setCart(null);
        setCartCount(0);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error clearing cart:', error);
      throw error;
    }
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount,
        loading,
        fetchCart,
        addToCart,
        updateQuantity,
        removeItem,
        clearCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
