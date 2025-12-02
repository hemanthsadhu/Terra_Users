import { IoMdArrowRoundBack } from "react-icons/io";
import pic from "../assets/EmptyBookingpic.png";
import React from "react";
import { useNavigate } from "react-router-dom";


const EmptyBooking = ({ setPage }) => {
   let navigate =useNavigate();
   let handleBookNow = () => {
    navigate("/book");
  };

  return (
    <div className="flex flex-col justify-center items-center min-h-screen p-6">
      
   
      <button
        onClick={() => setPage("home")}
        className="text-green-800 hover:text-green-600 transition text-3xl font-bold absolute top-6 left-6"
      >
        <IoMdArrowRoundBack />
      </button>

      <h1 className="text-3xl font-extrabold mb-4 text-green-800 drop-shadow">
        My Bookings
      </h1>

     
      <img
        src={pic}
        alt="empty"
        className="w-64 mb-4 drop-shadow-lg rounded-xl"
      />

      <p className="text-green-800 text-lg mb-2 font-semibold">
        Your booking is empty!
      </p>

      <h3 className="text-gray-700 font-medium mb-5">
        Book your appointment at any time
      </h3>

      
      <button
        onClick={() => handleBookNow()}
        className="bg-green-600 cursor-pointer hover:bg-green-700 transition text-white px-6 py-3 rounded-xl text-lg font-semibold shadow-lg hover:shadow-xl"
      >
        Book Appointment
      </button>
    </div>
  );
};

export default EmptyBooking;
