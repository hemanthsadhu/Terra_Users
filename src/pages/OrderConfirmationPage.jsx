import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { FaCheckCircle, FaBox, FaHome } from 'react-icons/fa';
import orderService from '../services/orderService';

function OrderConfirmationPage() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrderDetails();
  }, [orderId]);

  const fetchOrderDetails = async () => {
    try {
      setLoading(true);
      const response = await orderService.getOrderDetails(orderId);
      if (response.success) {
        setOrder(response.data);
      }
    } catch (error) {
      console.error('Error fetching order:', error);
    } finally {
      setLoading(false);
    }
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
        <Link
          to="/usersdashboard/myorders"
          className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
        >
          View My Orders
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-3xl mx-auto px-4">
        {/* Success Icon */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
            <FaCheckCircle className="text-5xl text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Order Placed Successfully!
          </h1>
          <p className="text-gray-600">
            Thank you for your order. We'll send you a confirmation email shortly.
          </p>
        </div>

        {/* Order Details Card */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="border-b pb-4 mb-4">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-gray-600">Order Number</p>
                <p className="text-lg font-bold text-gray-900">{order.orderNumber}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">Total Amount</p>
                <p className="text-2xl font-bold text-green-600">₹{order.totalAmount}</p>
              </div>
            </div>
          </div>

          {/* Order Status */}
          <div className="mb-4">
            <p className="text-sm text-gray-600">Order Status</p>
            <span className="inline-block mt-1 px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full text-sm font-semibold">
              {order.orderStatus}
            </span>
          </div>

          {/* Delivery Address */}
          {order.shippingAddress && (
            <div className="bg-gray-50 rounded-lg p-4 mb-4">
              <p className="font-semibold text-gray-900 mb-2">Delivery Address</p>
              <p className="text-gray-700 text-sm">
                {order.shippingAddress.fullName}
              </p>
              <p className="text-gray-700 text-sm">
                {order.shippingAddress.addressLine1}
              </p>
              {order.shippingAddress.addressLine2 && (
                <p className="text-gray-700 text-sm">
                  {order.shippingAddress.addressLine2}
                </p>
              )}
              <p className="text-gray-700 text-sm">
                {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.postalCode}
              </p>
              <p className="text-gray-700 text-sm">
                Phone: {order.shippingAddress.phoneNumber}
              </p>
            </div>
          )}

          {/* Order Items */}
          <div>
            <p className="font-semibold text-gray-900 mb-3">Items Ordered ({order.orderItems?.length})</p>
            <div className="space-y-3">
              {order.orderItems?.map((item) => (
                <div key={item.id} className="flex gap-3 pb-3 border-b last:border-b-0">
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">{item.productName}</p>
                    <p className="text-sm text-gray-600">
                      Qty: {item.quantity} × ₹{item.productPrice}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">₹{item.subtotal}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            to="/usersdashboard/myorders"
            className="flex-1 flex items-center justify-center gap-2 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
          >
            <FaBox />
            View All Orders
          </Link>
          <Link
            to="/"
            className="flex-1 flex items-center justify-center gap-2 bg-white border-2 border-green-600 text-green-600 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors"
          >
            <FaHome />
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}

export default OrderConfirmationPage;
