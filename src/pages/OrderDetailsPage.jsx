import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaMapMarkerAlt, FaBox } from 'react-icons/fa';
import orderService from '../services/orderService';
import Popup from './Popup';

function OrderDetailsPage() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(false);
  const [orderStatus, setOrderStatus] = useState();
  //Pop ups

  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [popupType, setPopupType] = useState("success");
  const [confirmAction, setConfirmAction] = useState(null);




  const handleCancelOrder = () => {
    setPopupMessage("Are you sure you want to cancel this order?");
    setPopupType("confirm");

    setConfirmAction(() => async () => {
      try {
        setCancelling(true);
        const response = await orderService.cancelOrder(orderId);

        if (response.success) {
          setPopupMessage("Order cancelled successfully!");
          setPopupType("success");
          setShowPopup(true);
          fetchOrderDetails();
        }

      } catch (error) {
        setPopupMessage("Failed to cancel order: " + error.message);
        setPopupType("error");
        setShowPopup(true);
      } finally {
        setCancelling(false);
      }
    });

    setShowPopup(true);
  };



  useEffect(() => {
    fetchOrderDetails();
  }, [orderId]);

  const fetchOrderDetails = async () => {
    try {
      setLoading(true);
      const response = await orderService.getOrderDetails(orderId);
      console.log('📦 Order details response:', response);
      if (response.success) {
        setOrder(response.data);
        setOrderStatus(response.data.orderStatus);
        // console.log(orderStatus);
      } else {
        throw new Error(response.message || 'Failed to load order');
      }
    } catch (error) {
      console.error('❌ Error fetching order:', error);
      // alert('Failed to load order details: ' + error.message);
      setPopupMessage("Failed to load order details:  " + error.message);
      setPopupType("error");
      setShowPopup(true);
    } finally {
      setLoading(false);
    }
  };



  const handleReviewProduct = (item) => {
    if (!item?.productId) {
      console.error('❌ Missing productId for item:', item);
      // alert('Cannot review: Product information missing');
      setPopupMessage("Cannot review: Product information missing");
      setPopupType("error");
      setShowPopup(true);
      return;
    }

    // ✅ Try both /product and /products routes
    const productPath = `/products/${item.productId}?orderId=${order.id}`;
    console.log('🔗 Navigating to review page:', productPath);

    try {
      if (orderStatus === 'DELIVERED') {
        navigate(productPath);
      } else {
        setPopupMessage("Product should be delivered before review.");
        setPopupType("error");
        setShowPopup(true);
      }
    } catch (err) {
      console.error('❌ Navigation failed:', err);
      // Fallback to singular route
      navigate(`/product/${item.productId}?orderId=${order.id}`);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      PENDING: 'bg-yellow-100 text-yellow-800',
      CONFIRMED: 'bg-blue-100 text-blue-800',
      PROCESSING: 'bg-purple-100 text-purple-800',
      SHIPPED: 'bg-indigo-100 text-indigo-800',
      DELIVERED: 'bg-green-100 text-green-800',
      CANCELLED: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const canCancelOrder = () => {
    return order && ['PENDING', 'CONFIRMED'].includes(order.orderStatus);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-600"></div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Order Not Found</h2>
        <button
          onClick={() => navigate('/usersdashboard/myorders')}
          className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
        >
          Back to Orders
        </button>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-5xl mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/usersdashboard/myorders')}
              className="text-gray-600 hover:text-gray-800"
            >
              <FaArrowLeft className="text-xl" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Order Details</h1>
              <p className="text-gray-600 text-sm">
                Order #{order.orderNumber}
              </p>
            </div>
          </div>

          {canCancelOrder() && (
            <button
              onClick={handleCancelOrder}
              disabled={cancelling}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50"
            >
              {cancelling ? 'Cancelling...' : 'Cancel Order'}
            </button>

          )}
          <Popup
            show={showPopup}
            message={popupMessage}
            type={popupType}
            onClose={() => setShowPopup(false)}
            onConfirm={confirmAction}
          />

        </div>

        {/* Order Status Card */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <p className="text-sm text-gray-600 mb-1">Order Status</p>
              <span
                className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor(
                  order.orderStatus
                )}`}
              >
                {order.orderStatus}
              </span>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Payment Status</p>
              <span
                className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor(
                  order.paymentStatus
                )}`}
              >
                {order.paymentStatus}
              </span>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Order Date</p>
              <p className="font-semibold text-gray-900">
                {new Date(order.orderDate || order.createdAt).toLocaleDateString(
                  'en-IN',
                  {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                  }
                )}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Order Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <FaBox className="text-green-600" />
                Order Items ({order.orderItems?.length || 0})
              </h2>

              <div className="space-y-4">
                {!order.orderItems || order.orderItems.length === 0 ? (
                  <p className="text-gray-600">No items in this order</p>
                ) : (
                  order.orderItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-4 pb-4 border-b last:border-b-0"
                    >
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900 mb-1">
                          {item.productName || 'Unknown Product'}
                        </p>
                        <p className="text-sm text-gray-600">
                          Quantity: {item.quantity || 0}
                        </p>
                        <p className="text-sm text-gray-600">
                          Price: ₹{item.productPrice || 0}
                        </p>
                        {item.retailerName && (
                          <p className="text-xs text-gray-500 mt-1">
                            Sold by: {item.retailerName}
                          </p>
                        )}
                        <button
                          type="button"
                          className="mt-2 text-sm text-green-600 hover:underline font-semibold"
                          onClick={() => handleReviewProduct(item)}
                        >
                          ⭐ Review this product
                        </button>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-900">
                          ₹{item.subtotal || 0}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Summary & Address */}
          <div className="lg:col-span-1 space-y-6">
            {/* Price Summary */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Price Details
              </h2>
              <div className="space-y-2">
                <div className="flex justify-between text-gray-700">
                  <span>Subtotal</span>
                  <span>
                    ₹
                    {parseFloat(order.totalAmount || 0) -
                      parseFloat(order.shippingAmount || 0)}
                  </span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Shipping</span>
                  <span>
                    {parseFloat(order.shippingAmount || 0) === 0
                      ? 'FREE'
                      : `₹${order.shippingAmount}`}
                  </span>
                </div>
                {order.discountAmount &&
                  parseFloat(order.discountAmount) > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount</span>
                      <span>- ₹{order.discountAmount}</span>
                    </div>
                  )}
                <div className="border-t pt-2 flex justify-between font-bold text-lg text-gray-900">
                  <span>Total</span>
                  <span>₹{order.totalAmount || 0}</span>
                </div>
              </div>
            </div>

            {/* Delivery Address */}
            {order.shippingAddress && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <FaMapMarkerAlt className="text-green-600" />
                  Delivery Address
                </h2>
                <div className="text-gray-700 text-sm space-y-1">
                  <p className="font-semibold text-gray-900">
                    {order.shippingAddress.fullName || 'N/A'}
                  </p>
                  <p>{order.shippingAddress.addressLine1 || ''}</p>
                  {order.shippingAddress.addressLine2 && (
                    <p>{order.shippingAddress.addressLine2}</p>
                  )}
                  <p>
                    {order.shippingAddress.city || ''},{' '}
                    {order.shippingAddress.state || ''}{' '}
                    {order.shippingAddress.postalCode ||
                      order.shippingAddress.pincode ||
                      ''}
                  </p>
                  <p className="pt-2">
                    Phone: {order.shippingAddress.phoneNumber || 'N/A'}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrderDetailsPage;
