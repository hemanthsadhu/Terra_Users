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
    if (!form.date || !form.time) {
      alert("Please select both date and time");
      return;
    }
    onAddBooking(form);
  };

  return (
    <div className="min-h-screen">
      <div
        className="flex items-center gap-2 cursor-pointer text-green-800 hover:text-green-600 transition"
        onClick={() => setPage("empty")}
      >
        <IoArrowBack size={22} />
        <span className="font-semibold text-lg">My Bookings / Book Appointment</span>
      </div>

      <br /><br />

      <div className="max-w-5xl mx-auto bg-red-100 p-6 rounded-2xl shadow-2xl">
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

         
          <div className="w-full h-80 flex items-center justify-center">
            {showDates ? (
              <div className="flex flex-col items-center w-full h-full bg-white border border-green-300 p-5 rounded-xl shadow-md">
                <h2 className="font-bold text-green-800 mb-2">Select Date</h2>
                <input
                  type="date"
                  className="border p-2 rounded-md shadow-sm w-64"
                  min={new Date().toISOString().split("T")[0]}
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                />
              </div>
            ) : (
              <img src={App2} alt="calendar" className="rounded-xl shadow-md w-full h-full object-cover" />
            )}
          </div>

         
          <div className="bg-green-50 border border-green-300 p-5 rounded-xl shadow-md">
            <h2 className="text-center font-bold text-3xl text-green-800 mb-3">Timings</h2>

            {/* TODAY */}
            <p className="font-semibold text-xl text-green-700 mb-2">Today</p>
            <div className="grid grid-cols-3 gap-3 mb-4">
              {["10am", "11am", "12pm", "1pm", "2pm"].map((time) => (
                <button
                  key={time}
                  onClick={() => setForm({ ...form, time })}
                  className={`px-4 py-2 rounded-lg border border-green-800 font-semibold transition
                    ${form.time === time ? "bg-green-600 text-white" : "bg-green-200 hover:bg-green-300"}
                  `}
                >
                  {time}
                </button>
              ))}
            </div>

            {/* TOMORROW */}
            <p className="font-semibold text-xl text-green-700 mb-2">Tomorrow</p>
            <div className="grid grid-cols-3 gap-3 mb-4">
              {["10am", "11am", "12pm", "1pm", "2pm"].map((time) => (
                <button
                  key={time}
                  onClick={() => setForm({ ...form, time })}
                  className={`px-4 py-2 rounded-lg border border-green-800 font-semibold transition
                    ${form.time === time ? "bg-green-600 text-white" : "bg-green-200 hover:bg-green-300"}
                  `}
                >
                  {time}
                </button>
              ))}
            </div>

            <button
              onClick={() => setShowDates(!showDates)}
              className="bg-green-600 hover:bg-green-700 text-white w-full py-3 mt-2 rounded-lg flex items-center justify-center gap-2 font-bold"
            >
              Pick Another Day
            </button>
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
  );
};

export default BookAppointment;