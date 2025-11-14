import React from "react";

const MyOrder = () => {
  const orders = [
    {
      id: 1,
      title: "Golden Retriever Puppy",
      date: "Oct 10, 2025",
      quantity: 1,
      status: "Pending",
      image: "/image6.png", // public/image6.png
    },
    {
      id: 2,
      title: "Labrador Puppy",
      date: "Oct 12, 2025",
      quantity: 2,
      status: "Confirmed",
      image: "/image6.png",
    },
    {
      id: 3,
      title: "Beagle Puppy",
      date: "Oct 15, 2025",
      quantity: 1,
      status: "Delivered",
      image: "/image6.png",
    },
  ];

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#E9FCE9] via-[#DFF9DF] to-[#F4FFF4] p-6">
      {/* Page Title */}
      <h1 className="text-center mb-8 text-3xl sm:text-4xl font-extrabold uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-green-600 via-green-500 to-green-700">
        My Bookings
      </h1>

      {/* Booking Cards */}
      <div className="flex flex-wrap justify-center gap-6">
        {orders.map((order) => (
          <div
            key={order.id}
            className="
              h-[300px] sm:h-80 
              w-[200px] sm:w-72 
              bg-white 
              rounded-xl 
              p-4 
              shadow-[0_0_10px_rgba(34,197,94,0.4)]
              hover:shadow-[0_0_20px_rgba(34,197,94,0.7)]
              transition-all 
              duration-300
              flex flex-col items-center
            "
          >
            <img
              src={order.image}
              alt={order.title}
              className="h-32 sm:h-48 w-32 sm:w-48 object-cover mb-4 rounded-md"
            />

            <h1 className="text-green-700 text-sm sm:text-base font-semibold mb-2 text-center">
              {order.title}
            </h1>

            <div className="flex flex-col gap-1 items-start text-green-400 text-xs sm:text-sm font-normal w-full">
              <h6>Order Date: {order.date}</h6>
              <h6>Quantity: {order.quantity}</h6>
              <h6>Status: {order.status}</h6>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyOrder;
