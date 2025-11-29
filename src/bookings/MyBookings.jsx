import React, { useState } from "react";
import { IoArrowBack } from "react-icons/io5";
import { FaRegCalendarCheck } from "react-icons/fa";

const MyBookings = ({ bookings, setPage, onBookAgain }) => {
  const [showAll, setShowAll] = useState(false);

  const sortedBookings = [...bookings].reverse();
  const displayedBookings = showAll ? sortedBookings : sortedBookings.slice(0, 3);

  return (
    <div className="min-h-screen  p-8">
     
      <button
        className="mb-4 flex items-center gap-2 text-green-800 hover:text-green-600 font-semibold"
        onClick={() => setPage("empty")}
      >
        <IoArrowBack size={24} />
      </button>

      <h1 className="text-4xl font-extrabold text-center mb-6  ">
        My Bookings
      </h1>

      <div className=" p-6 rounded-2xl max-w-6xl mx-auto shadow-xl border  bg-orange-100 border-green-300">
        
        <div className="flex justify-between items-center mb-4 px-4">
          <h2 className="text-2xl font-bold ">My Bookings</h2>

          {bookings.length > 0 && !showAll && (
            <p
              className="text-sm font-semibold cursor-pointer  hover:underline"
              onClick={() => setShowAll(true)}
            >
              View All My Bookings
            </p>
          )}
        </div>

       
        {displayedBookings.length === 0 ? (
          <p className="text-center text-green-700 font-semibold py-8">
            No bookings yet. Book your appointment!
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-4">
            {displayedBookings.map((item, index) => (
              <div
                key={index}
                className="bg-green-50 rounded-xl p-5 shadow-lg border border-green-200 hover:shadow-2xl hover:bg-green-100 transition"
              >
                <h3 className="text-lg font-bold text-center mb-3 text-green-800 underline">
                  Appointment Details
                </h3>

                <div className="space-y-2 text-sm font-medium text-gray-700">
                  <div className="flex justify-between">
                    <span>Name</span>
                    <span>{item.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Date</span>
                    <span>{item.date}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Booking ID</span>
                    <span>#100{index}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Time</span>
                    <span>{item.time}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Location</span>
                    <span>Hyderabad</span>
                  </div>
                </div>

                <div className="flex justify-between items-center mt-5">
                  <FaRegCalendarCheck size={24} className="text-green-700" />

                  
                  <button
                    className="text-xs px-4 py-1 bg-green-600 text-white rounded-md font-semibold shadow-md hover:bg-green-700 transition"
                    onClick={() => {
                     
                      onBookAgain(item);
                      setPage("book"); 
                    }}
                  >
                    Book Again
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

       
        {showAll && bookings.length > 0 && (
          <div className="text-center mt-4">
            <p
              className="text-green-700 font-semibold cursor-pointer hover:underline"
              onClick={() => setShowAll(false)}
            >
              View Less
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBookings;
