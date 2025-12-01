import React, { useEffect, useState } from "react";
import { IoArrowBack } from "react-icons/io5";
import { FaRegCalendarCheck } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [showAllUpcoming, setShowAllUpcoming] = useState(false);
  const [showAllPrevious, setShowAllPrevious] = useState(false);
  const navigate = useNavigate();

  const today = new Date();

  useEffect(() => {
    const savedBookings = JSON.parse(localStorage.getItem("bookings")) || [];
    setBookings(savedBookings);
  }, []);

  const upcomingBookings = bookings
    .filter((b) => new Date(b.date) >= today)
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  const previousBookings = bookings
    .filter((b) => new Date(b.date) < today)
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  const displayedUpcoming = showAllUpcoming ? upcomingBookings : upcomingBookings.slice(0, 3);
  const displayedPrevious = showAllPrevious ? previousBookings : previousBookings.slice(0, 3);

  const renderBookingCard = (item, index) => (
    <div
      key={index}
      className="bg-green-50 rounded-xl p-5 shadow-lg border border-green-200 hover:shadow-2xl hover:bg-green-100 transition"
    >
      <h3 className="text-lg font-bold text-center mb-3 text-green-800 underline">
        Appointment Details
      </h3>

      <div className="space-y-2 text-sm font-medium text-gray-700">
        <div className="flex justify-between"><span>Name</span><span>{item.name}</span></div>
        <div className="flex justify-between"><span>Email</span><span>{item.email}</span></div>
        <div className="flex justify-between"><span>Phone</span><span>{item.phone}</span></div>
        <div className="flex justify-between"><span>Service</span><span>{item.service}</span></div>
        <div className="flex justify-between"><span>Description</span><span>{item.description}</span></div>
        <div className="flex justify-between"><span>Date</span><span>{item.date}</span></div>
        <div className="flex justify-between"><span>Time</span><span>{item.time}</span></div>
      </div>

      <div className="flex justify-between items-center mt-5">
        <FaRegCalendarCheck size={24} className="text-green-700" />
        <button
          className="text-xs px-4 py-1 bg-green-600 text-white rounded-md font-semibold shadow-md hover:bg-green-700 transition"
          onClick={() => navigate("/book")}
        >
          Book Again
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen p-8">
      {/* Back Button */}
      <button
        className="mb-4 flex items-center gap-2 text-green-800 hover:text-green-600 font-semibold"
        onClick={() => navigate("/book")}
      >
        <IoArrowBack size={24} /> Book Appointment
      </button>

      <h1 className="text-4xl font-extrabold text-center mb-6">My Bookings</h1>

      <div className="p-6 rounded-2xl max-w-6xl mx-auto shadow-xl border bg-red-100 border-green-300">
        {/* Upcoming Bookings */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-4">Upcoming Bookings</h2>
          {displayedUpcoming.length === 0 ? (
            <p className="text-center text-green-700 font-semibold py-8">
              No upcoming bookings.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayedUpcoming.map(renderBookingCard)}
            </div>
          )}
          {upcomingBookings.length > 3 && (
            <p
              className="text-green-700 font-semibold cursor-pointer hover:underline mt-2 text-center"
              onClick={() => setShowAllUpcoming(!showAllUpcoming)}
            >
              {showAllUpcoming ? "View Less" : "View All Upcoming"}
            </p>
          )}
        </div>

        {/* Previous Bookings */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Previous Bookings</h2>
          {displayedPrevious.length === 0 ? (
            <p className="text-center text-green-700 font-semibold py-8">
              No previous bookings.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayedPrevious.map(renderBookingCard)}
            </div>
          )}
          {previousBookings.length > 3 && (
            <p
              className="text-green-700 font-semibold cursor-pointer hover:underline mt-2 text-center"
              onClick={() => setShowAllPrevious(!showAllPrevious)}
            >
              {showAllPrevious ? "View Less" : "View All Previous"}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyBookings;
