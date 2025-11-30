import React, { useState } from "react";

const ProductPrice = () => {
  const [cartItems, setCartItems] = useState([
    { id: 1, title: "Product Price", price: 2500, qty: 1, image: "" },
    { id: 2, title: "Product Price", price: 1800, qty: 1, image: "" },
  ]);

  const increaseQty = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id && item.qty > 1 ? { ...item, qty: item.qty - 1 } : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = cartItems.length > 0 ? 120 : 0;
  const totalPrice = subtotal + shipping;

  return (
    <div className="w-full min-h-screen p-10 grid grid-cols-1 lg:grid-cols-3 gap-12">

      {/* LEFT — CART SECTION */}
      <div className="lg:col-span-2 space-y-10">
        {cartItems.map((item) => (
          <div
            key={item.id}
            className="flex p-8 bg-red-50 rounded-3xl shadow-sm items-center"
          >
            {/* Product Image */}
            <div className="w-48 h-48 bg-green-100 rounded-2xl"></div>

            {/* Product Info */}
            <div className="ml-10 flex-1">
              <h2 className="text-3xl font-semibold">{item.title}</h2>
              <p className="text-4xl font-bold mt-4">₹ {item.price}</p>

              <button
                onClick={() => removeItem(item.id)}
                className="mt-6 flex items-center gap-2 text-blue-700 text-xl"
              >
                🗑 Remove
              </button>
            </div>

            {/* Quantity Box — row-wise */}
            <div className="flex items-center bg-white shadow-sm rounded-md w-36 h-12 ml-6 border">
              <button
                className="w-1/3 h-full flex items-center justify-center text-2xl font-bold"
                onClick={() => decreaseQty(item.id)}
              >
                −
              </button>
              <span className="w-1/3 flex items-center justify-center text-lg font-semibold">
                {item.qty}
              </span>
              <button
                className="w-1/3 h-full flex items-center justify-center text-2xl font-bold"
                onClick={() => increaseQty(item.id)}
              >
                +
              </button>
            </div>
          </div>
        ))}

        {cartItems.length === 0 && (
          <p className="text-center text-gray-600 text-3xl mt-20">Your cart is empty</p>
        )}
      </div>

      {/* RIGHT — ORDER SUMMARY */}
      <div className="p-16 bg-red-50 rounded-3xl shadow-sm min-h-[550px]">
        <h2 className="text-4xl font-bold text-red-900 mb-8">Order Summary</h2>

        <div className="space-y-6 text-2xl">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>₹ {subtotal}</span>
          </div>

          <div className="flex justify-between">
            <span>Estimated Shipping</span>
            <span>₹ {shipping}</span>
          </div>

          <hr className="my-6" />

          <div className="flex justify-between font-bold text-3xl">
            <span>Total Price</span>
            <span>₹ {totalPrice}</span>
          </div>
        </div>

        <button className="w-full mt-10 bg-orange-500 hover:bg-orange-600 text-white py-5 rounded-xl text-2xl font-semibold shadow-lg">
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default ProductPrice;
