import { getAuthHeaders } from '../utils/authUtils';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

const reviewService = {
  // Get all reviews for a product
  async getProductReviews(productId) {
    const res = await fetch(`${BASE_URL}/api/v1/reviews/product/${productId}`);
    if (!res.ok) throw new Error('Failed to load reviews');
    return res.json(); // ApiResponse<List<ReviewResponse>>
  },

  // Get current user's reviews
  async getMyReviews() {
    const res = await fetch(`${BASE_URL}/api/v1/reviews/user`, {
      headers: getAuthHeaders()
    });
    if (!res.ok) throw new Error('Failed to load user reviews');
    return res.json();
  },

  // Create review
  async createReview({ productId, orderId, rating, reviewText }) {
    const res = await fetch(`${BASE_URL}/api/v1/reviews`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ productId, orderId, rating, reviewText })
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.message || 'Failed to create review');
    }
    return data;
  },

  // Update review
  async updateReview(id, { rating, reviewText }) {
    const res = await fetch(`${BASE_URL}/api/v1/reviews/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify({ rating, reviewText })
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.message || 'Failed to update review');
    }
    return data;
  },

  // Delete review (not used now but ready)
  async deleteReview(id) {
    const res = await fetch(`${BASE_URL}/api/v1/reviews/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.message || 'Failed to delete review');
    }
    return data;
  },

  // Get average rating
  async getProductRating(productId) {
    const res = await fetch(`${BASE_URL}/api/ratings/product/${productId}`);
    if (!res.ok) throw new Error('Failed to load rating');
    return res.json(); // ApiResponse<BigDecimal>
  }
};

export default reviewService;
