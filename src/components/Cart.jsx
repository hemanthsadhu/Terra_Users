import React from "react";
import uibg1 from "../assets/cart.png";

const Cart = () => {
  return (
    <div className="h-screen w-full bg-orange-50 flex flex-col items-center justify-center -mt-10">

      <h1 className="text-2xl font-semibold">
        Your cart is empty!
      </h1>

      <img src={uibg1} alt="Cart" className="w-40 mb-4" />

      <p className="text-blue-900 mt-2">
        Add something to make your pets happy
      </p>

      {/* Green Button just after p */}
      <div className="h-[50px] w-[190px] bg-green-600 rounded-xl mt-6 flex items-center justify-center cursor-pointer">
        <span className="text-white font-semibold text-lg">
          Continue Shopping
        </span>
      </div>

    </div>
  );
};

export default Cart;
