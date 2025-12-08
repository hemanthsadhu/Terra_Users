import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaMapMarkerAlt, FaPlus, FaCheckCircle } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import orderService from '../services/orderService';
import { getAuthHeaders } from '../utils/authUtils'; // ✅ ADD THIS
import Popup from './Popup';
const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

function CheckoutPage() {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const { cart, clearCart } = useCart();

  const [addresses, setAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [notes, setNotes] = useState('');
  const [couponCode, setCouponCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetchingAddresses, setFetchingAddresses] = useState(true);

  //Popups
  const [confirmAction, setConfirmAction] = useState(null);
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [popupType, setPopupType] = useState("success");


  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    if (!cart || !cart.items || cart.items.length === 0) {
      navigate('/cart');
      return;
    }
    fetchAddresses();
  }, [isAuthenticated, cart]);

  const fetchAddresses = async () => {
    try {
      setFetchingAddresses(true);
      const response = await fetch(`${BASE_URL}/api/addresses`, {
        method: 'GET',
        headers: getAuthHeaders() // ✅ USING AUTH UTIL
      });

      if (response.ok) {
        const result = await response.json();
        if (result.success && result.data) {
          setAddresses(result.data);
          const defaultAddr = result.data.find(addr => addr.isDefault);
          if (defaultAddr) {
            setSelectedAddressId(defaultAddr.id);
          } else if (result.data.length > 0) {
            setSelectedAddressId(result.data[0].id);
          }
        }
      } else if (response.status === 401) {
        console.error('Unauthorized - redirecting to login');
        navigate('/login');
      }
    } catch (error) {
      console.error('Error fetching addresses:', error);
    } finally {
      setFetchingAddresses(false);
    }
  };

  const handlePlaceOrder = async () => {
    if (!selectedAddressId) {
      setPopupMessage("Please select a delivery address.");
      setPopupType("error");
      setShowPopup(true);
      return;
    }

    // Step 1: Ask for confirmation
    setPopupMessage("Place order with the selected items?");
    setPopupType("confirm");
    setShowPopup(true);

    // Step 2: Store the real action to run after YES
    setConfirmAction(() => async () => {

      try {
        setLoading(true);

        const response = await orderService.createOrder(
          selectedAddressId,
          notes,
          couponCode
        );

        if (response.success) {
          // Show success popup
          setPopupMessage("Order placed successfully!");
          setPopupType("success");
          setShowPopup(true);

          // Clear cart
          await clearCart();

          // Navigate to confirmation page
          navigate(`/order-confirmation/${response.data.id}`);
        }

      } catch (error) {
        setPopupMessage("Failed to place order: " + error.message);
        setPopupType("error");
        setShowPopup(true);
      } finally {
        setLoading(false);
      }

    });
  };


  if (fetchingAddresses) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate('/cart')}
            className="text-gray-600 hover:text-gray-800"
          >
            <FaArrowLeft className="text-xl" />
          </button>
          <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Shipping Address & Notes */}
          <div className="lg:col-span-2 space-y-6">
            {/* Shipping Address Section */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <FaMapMarkerAlt className="text-green-600" />
                  Delivery Address
                </h2>
                <button
                  onClick={() => navigate('/usersdashboard/address')}
                  className="flex items-center gap-2 text-green-600 hover:text-green-700 font-semibold"
                >
                  <FaPlus />
                  Add New
                </button>
              </div>

              {addresses.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-600 mb-4">No addresses found</p>
                  <button
                    onClick={() => navigate('/usersdashboard/address')}
                    className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                  >
                    Add Address
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {addresses.map((address) => (
                    <div
                      key={address.id}
                      onClick={() => setSelectedAddressId(address.id)}
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${selectedAddressId === address.id
                        ? 'border-green-600 bg-green-50'
                        : 'border-gray-200 hover:border-green-300'
                        }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-semibold text-gray-900">
                              {address.fullName}
                            </span>
                            {address.isDefault && (
                              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                                Default
                              </span>
                            )}
                          </div>
                          <p className="text-gray-700 text-sm">
                            {address.addressLine1}
                            {address.addressLine2 && `, ${address.addressLine2}`}
                          </p>
                          <p className="text-gray-700 text-sm">
                            {address.city}, {address.state} {address.postalCode}
                          </p>
                          <p className="text-gray-600 text-sm mt-1">
                            Phone: {address.phoneNumber}
                          </p>
                        </div>
                        {selectedAddressId === address.id && (
                          <FaCheckCircle className="text-green-600 text-xl shrink-0" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Order Notes Section */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Order Notes (Optional)
              </h2>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Any special instructions for your order..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                rows="4"
              />
            </div>

            {/* Coupon Code Section */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Coupon Code
              </h2>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                  placeholder="Enter coupon code"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <button
                  className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-semibold"
                  onClick={() => alert('Coupon validation coming soon')}
                >
                  Apply
                </button>
              </div>
            </div>
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Order Summary
              </h2>

              {/* Cart Items */}
              <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                {cart?.items?.map((item) => (
                  <div key={item.id} className="flex gap-3 pb-3 border-b">
                    <img
                      src={item.productImage || '/placeholder-product.png'}
                      alt={item.productName}
                      className="w-16 h-16 object-cover rounded"
                      onError={(e) => {
                        e.target.src = '/placeholder-product.png';
                      }}
                    />
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-900 line-clamp-2">
                        {item.productName}
                      </p>
                      <p className="text-sm text-gray-600">
                        Qty: {item.quantity}
                      </p>
                      <p className="text-sm font-semibold text-green-600">
                        ₹{item.itemTotal}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-2 mb-4 pt-4 border-t">
                <div className="flex justify-between text-gray-700">
                  <span>Subtotal ({cart?.totalItems} items)</span>
                  <span className="font-semibold">₹{cart?.subtotal}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Shipping</span>
                  <span className="font-semibold">
                    {parseFloat(cart?.shippingAmount) === 0 ? 'FREE' : `₹${cart?.shippingAmount}`}
                  </span>
                </div>
                {couponCode && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount ({couponCode})</span>
                    <span className="font-semibold">- ₹0.00</span>
                  </div>
                )}
              </div>

              {/* Total */}
              <div className="flex justify-between text-lg font-bold text-gray-900 pt-4 border-t mb-6">
                <span>Total</span>
                <span>₹{cart?.totalAmount}</span>
              </div>

              {/* Place Order Button */}
              <button
                onClick={handlePlaceOrder}
                disabled={loading || !selectedAddressId}
                className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed mb-3"
              >
                {loading ? 'Placing Order...' : 'Place Order'}
              </button>
              <Popup
                show={showPopup}
                message={popupMessage}
                type={popupType}
                onClose={() => setShowPopup(false)}
                onConfirm={confirmAction}
              />

              <p className="text-xs text-gray-500 text-center">
                By placing order, you agree to our Terms & Conditions
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CheckoutPage;
