import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaTrash, FaMinus, FaPlus, FaShoppingCart, FaArrowLeft } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import Popup from './Popup';

function CartPage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { cart, cartCount, loading, fetchCart, updateQuantity, removeItem, clearCart } = useCart();
  const [updating, setUpdating] = useState(false);
  //Pop ups
  const [showPopup, setShowPopup] = useState(false);
  const [removeId, setRemoveId] = useState(null);
  const [popupMessage, setPopupMessage] = useState("");
  const [popupType, setPopupType] = useState("success");
  const [confirmAction, setConfirmAction] = useState(null);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    fetchCart();
  }, [isAuthenticated]);

  const handleQuantityChange = async (cartItemId, newQuantity) => {
    if (newQuantity < 1) return;

    try {
      setUpdating(true);
      await updateQuantity(cartItemId, newQuantity);
    } catch (error) {
      // alert('Failed to update quantity');
      setPopupMessage("Failed to update quantity");
      setPopupType("error");
      setShowPopup(true);
    } finally {
      setUpdating(false);
    }
  };

  const handleRemoveItem = (productId) => {
    setPopupMessage("Remove this item from cart?");
    setPopupType("confirm");

    setConfirmAction(() => async () => {
      try {
        setUpdating(true);
        await removeItem(productId);

        setPopupMessage("Item removed from cart.");
        setPopupType("success");
        setShowPopup(true);

      } catch (error) {
        setPopupMessage("Failed to remove item");
        setPopupType("error");
        setShowPopup(true);
      } finally {
        setUpdating(false);
      }
    });

    setShowPopup(true);
  };

  const handleClearCart = async () => {
    setPopupMessage("Clear all items from cart?");
    setPopupType("confirm");
    setConfirmAction(() => async () => {
      try {
        setUpdating(true);
        await clearCart();
      } catch (error) {
        // alert('Failed to clear cart');
        setPopupMessage("Failed to clear cart");
        setPopupType("error");
        setShowPopup(true);
      } finally {
        setUpdating(false);
      }
    })
    setShowPopup(true);
    // if (!confirm('Clear all items from cart?')) return;


  };

  if (loading && !cart) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-600"></div>
      </div>
    );
  }

  // ✅ EMPTY CART STATE
  if (!cart || !cart.items || cart.items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-8"
          >
            <FaArrowLeft />
            <span>Back</span>
          </button>

          <div className="flex flex-col items-center justify-center py-16">
            <div className="mb-6">
              <FaShoppingCart className="text-8xl text-pink-400" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Your cart is empty
            </h2>
            <p className="text-gray-600 mb-8">
              Add something to make your pets Happy
            </p>
            <Link
              to="/products"
              className="px-8 py-3 bg-green-500 text-white rounded-lg font-semibold hover:bg-green-600 transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="text-gray-600 hover:text-gray-800"
            >
              <FaArrowLeft className="text-xl" />
            </button>
            <h1 className="text-3xl font-bold text-gray-900">
              Shopping Cart ({cartCount})
            </h1>
          </div>
          <button
            onClick={handleClearCart}
            disabled={updating}
            className="text-red-600 hover:text-red-700 font-semibold disabled:opacity-50"
          >
            Clear Cart
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.items.map((item) => (
              <div key={item.id} className="bg-white rounded-lg shadow-md p-4">
                <div className="flex gap-4">
                  {/* Product Image */}
                  <Link to={`/products/${item.productId}`} className="shrink-0">
                    <img
                      src={item.productImage || '/placeholder-product.png'}
                      alt={item.productName}
                      className="w-24 h-24 object-cover rounded-lg"
                      onError={(e) => {
                        e.target.src = '/placeholder-product.png';
                      }}
                    />
                  </Link>

                  {/* Product Info */}
                  <div className="flex-1">
                    <Link
                      to={`/products/${item.productId}`}
                      className="font-semibold text-gray-900 hover:text-green-600 block mb-1"
                    >
                      {item.productName}
                    </Link>
                    <div className="flex items-center gap-4 mt-2">
                      <span className="text-green-600 font-bold text-xl">
                        ₹{item.productPrice}
                      </span>
                    </div>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex flex-col items-end gap-4">
                    <button
                      onClick={() => handleRemoveItem(item.productId)}
                      disabled={updating}
                      className="text-red-600 hover:text-red-700 disabled:opacity-50"
                    >
                      <FaTrash />
                    </button>
                    <Popup
                      show={showPopup}
                      message={popupMessage}
                      type={popupType}
                      onClose={() => setShowPopup(false)}
                      onConfirm={confirmAction}   // Works because confirmAction is a function with productId inside closure
                    />


                    <div className="flex items-center border border-gray-300 rounded-lg">
                      <button
                        onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                        disabled={updating || item.quantity <= 1}
                        className="px-3 py-1 hover:bg-gray-100 disabled:opacity-50"
                      >
                        <FaMinus className="text-sm" />
                      </button>
                      <span className="px-4 py-1 border-x border-gray-300 font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                        disabled={updating}
                        className="px-3 py-1 hover:bg-gray-100 disabled:opacity-50"
                      >
                        <FaPlus className="text-sm" />
                      </button>
                    </div>

                    <span className="font-bold text-gray-900">
                      ₹{item.itemTotal}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Order Summary</h2>

              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-gray-700">
                  <span>Subtotal ({cartCount} items)</span>
                  <span className="font-semibold">₹{cart.subtotal}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Shipping</span>
                  <span className="font-semibold">
                    {parseFloat(cart.shippingAmount) === 0 ? 'FREE' : `₹${cart.shippingAmount}`}
                  </span>
                </div>
                {parseFloat(cart.shippingAmount) > 0 && (
                  <p className="text-xs text-gray-500">
                    Add ₹{(500 - parseFloat(cart.subtotal)).toFixed(2)} more for free shipping
                  </p>
                )}
              </div>

              <div className="border-t pt-4 mb-6">
                <div className="flex justify-between text-lg font-bold text-gray-900">
                  <span>Total</span>
                  <span>₹{cart.totalAmount}</span>
                </div>
              </div>

              <button
                onClick={() => navigate('/checkout')}
                className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors mb-3"
              >
                Proceed to Checkout
              </button>

              <Link
                to="/products"
                className="block w-full text-center bg-white border-2 border-green-600 text-green-600 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartPage;
