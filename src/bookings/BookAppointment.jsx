import React, { useState } from "react";
import { IoArrowBack } from "react-icons/io5";
import Appoinment1 from "../assets/Appoinment1.png";
import App2 from "../assets/Appointment2.png";

const BookAppointment = ({ setPage, onAddBooking }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    description: "",
    time: "",
    date: "",
  });

  const [showDates, setShowDates] = useState(false);

  const handleSubmit = () => {
    onAddBooking(form);
  };


  const today = new Date();
  const upcomingDates = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(today.getDate() + i);
    const options = { day: "numeric", month: "short" };
    return date.toLocaleDateString("en-US", options); 
  });

 
  const allTimeSlots = ["10:00", "11:00", "12:00", "13:00", "14:00", "15:00"];

 
  const getAvailableTimes = () => {
    const now = new Date();
    if (form.date === today.toLocaleDateString("en-US", { day: "numeric", month: "short" })) {
      today
      return allTimeSlots.filter((t) => {
        const [hour, minute] = t.split(":").map(Number);
        return hour > now.getHours() || (hour === now.getHours() && minute > now.getMinutes());
      });
    }
    return allTimeSlots; 
  };

  const availableTimes = getAvailableTimes();

  return (
    <>
   
    <div className="min-h-screen ">
      <div
        className="flex items-center gap-2 cursor-pointer  text-green-800 hover:text-green-600 transition"
        onClick={() => setPage("empty")}
      >
        <IoArrowBack size={22} />
        <span className="font-semibold text-lg">My Bookings / Book Appointment</span>
      </div>

      <br /><br />

      <div className="max-w-5xl mx-auto  bg-orange-100 p-6 rounded-2xl shadow-2xl">
      <h1 className="text-4xl font-extrabold text-center mt-4 mb-6 text-green-800 tracking-wide drop-shadow-md">
        Book Appointment
      </h1> 
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          <img src={Appoinment1} alt="doctor" className="rounded-xl w-full shadow-md" />

          <div className="flex flex-col space-y-2">
            {[{ label: "Name", key: "name" }, { label: "Email", key: "email" }, { label: "Ph. No", key: "phone" }].map(
              (field) => (
                <div key={field.key} className="flex items-center justify-between">
                  <label className="font-semibold w-36 text-green-700">{field.label} :</label>
                  <input
                    className="border p-2 rounded-md w-64 shadow-sm"
                    onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                  />
                </div>
              )
            )}

            <div className="flex items-center justify-between">
              <label className="font-semibold w-36 text-green-700">Type of service :</label>
              <select
                className="border p-2 rounded-md w-64 shadow-sm"
                onChange={(e) => setForm({ ...form, service: e.target.value })}
              >
                <option>Select Service</option>
                <option>Vaccination</option>
                <option>Checkup</option>
                <option>Grooming</option>
              </select>
            </div>

            <div className="flex items-start justify-between">
              <label className="font-semibold w-36 text-green-700">Description :</label>
              <textarea
                className="border p-2 rounded-md w-64 h-24 shadow-sm"
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 items-center">
          <img src={App2} alt="calendar" className="rounded-xl shadow-md w-full" />

          <div className="bg-green-50 border border-green-300 p-5 rounded-xl shadow-md">
            <h2 className="text-center font-bold text-lg text-green-800 mb-3">Timings</h2>

            <p className="font-semibold text-green-700">Select Time</p>
            <div className="grid grid-cols-4 gap-2 mt-2">
              {availableTimes.length === 0 ? (
                <p className="text-red-500 col-span-4 text-center">No available times for today</p>
              ) : (
                availableTimes.map((time) => (
                  <button
                    key={time}
                    onClick={() => setForm({ ...form, time })}
                    className={`border px-2 py-1 rounded-md text-sm transition ${
                      form.time === time ? "bg-green-600 text-white scale-105" : "hover:bg-green-500 hover:text-white"
                    }`}
                  >
                    {time}
                  </button>
                ))
              )}
            </div>

            <button
              onClick={() => setShowDates(!showDates)}
              className="text-green-700 underline mt-3 block mx-auto hover:text-green-900 font-semibold"
            >
              Pick Another Day
            </button>

            {showDates && (
              <div className="mt-4 p-3 rounded-lg bg-white shadow-inner border border-green-200">
                <p className="font-semibold text-green-700 mb-2">Select Date</p>
                <div className="grid grid-cols-3 gap-2">
                  {upcomingDates.map((date) => (
                    <button
                      key={date}
                      onClick={() => setForm({ ...form, date })}
                      className={`border px-2 py-1 rounded-md text-sm transition ${
                        form.date === date ? "bg-green-600 text-white scale-110" : "hover:bg-green-500 hover:text-white"
                      }`}
                    >
                      {date}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {(form.date || form.time) && (
          <h3 className="text-center text-xl font-bold text-green-800 mt-6">
            Selected: {form.date} {form.time && `at ${form.time}`}
          </h3>
        )}

        <button
          onClick={handleSubmit}
          className="bg-green-600 hover:bg-green-700 text-white w-44 py-3 rounded-lg mt-6 mx-auto block text-lg font-bold"
        >
          Book Now
        </button>
      </div>
    </div>
    </>
  );
};

export default BookAppointment;
