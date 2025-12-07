import React, { useState, useEffect } from "react";
import { IoMdArrowRoundBack } from "react-icons/io";
import { IoArrowBack } from "react-icons/io5";
import { FaRegCalendarCheck } from "react-icons/fa";
import pic from "../assets/EmptyBookingpic.png";
import Appoinment1 from "../assets/Appoinment1.png";
import App2 from "../assets/Appointment2.png";
import { useNavigate } from "react-router-dom";

const BookingPage = () => {
  const [currentPage, setCurrentPage] = useState(
    JSON.parse(localStorage.getItem("bookings"))?.length > 0 ? "myBookings" : "empty"
  );

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    description: "",
    date: "",
    time: "",
  });
  const [showDates, setShowDates] = useState(false);
  const [bookings, setBookings] = useState([]);
  const [showAllUpcoming, setShowAllUpcoming] = useState(false);
  const [showAllPrevious, setShowAllPrevious] = useState(false);

  const navigate = useNavigate();
  const todayDate = new Date().toISOString().split("T")[0];
  const today = new Date();

  useEffect(() => {
    const savedBookings = JSON.parse(localStorage.getItem("bookings")) || [];
    setBookings(savedBookings);
  }, [currentPage]);

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.phone || !form.service || !form.date || !form.time) {
      alert("Please fill all fields");
      return;
    }

    const existingBookings = JSON.parse(localStorage.getItem("bookings")) || [];
    localStorage.setItem("bookings", JSON.stringify([...existingBookings, form]));

    setForm({ name: "", email: "", phone: "", service: "", description: "", date: "", time: "" });
    setCurrentPage("myBookings");
  };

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
      <h3 className="text-lg font-bold text-center mb-3 text-green-800 underline">Appointment Details</h3>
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
          onClick={() => setCurrentPage("book")}
        >
          Book Again
        </button>
      </div>
    </div>
  );

  const EmptyBooking = () => (
    <div className="flex flex-col justify-center items-center min-h-screen p-6">
      <button
        onClick={() => setCurrentPage("book")}
        className="text-green-800 hover:text-green-600 transition text-3xl font-bold absolute top-6 left-6"
      >
        <IoMdArrowRoundBack />
      </button>
      <h1 className="text-3xl font-extrabold mb-4 text-green-800 drop-shadow">My Bookings</h1>
      <img src={pic} alt="empty" className="w-64 mb-4 drop-shadow-lg rounded-xl" />
      <p className="text-green-800 text-lg mb-2 font-semibold">Your booking is empty!</p>
      <h3 className="text-gray-700 font-medium mb-5">Book your appointment at any time</h3>
      <button
        onClick={() => setCurrentPage("book")}
        className="bg-green-600 cursor-pointer hover:bg-green-700 transition text-white px-6 py-3 rounded-xl text-lg font-semibold shadow-lg hover:shadow-xl"
      >
        Book Appointment
      </button>
    </div>
  );

  const BookAppointment = () => (
    <div className="min-h-screen p-6">
      <div
        className="flex items-center gap-2 cursor-pointer text-green-800 hover:text-green-600 transition mb-4"
        onClick={() => setCurrentPage("myBookings")}
      >
        <IoArrowBack size={22} />
        <span className="font-semibold text-lg">My Bookings / Book Appointment</span>
      </div>

      <div className="max-w-5xl mx-auto bg-red-100 p-6 rounded-2xl shadow-2xl">
        <h1 className="text-4xl font-extrabold text-center mt-4 mb-6 text-green-800 tracking-wide drop-shadow-md">
          Book Appointment
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          <img src={Appoinment1} alt="doctor" className="rounded-xl w-full shadow-md" />
          <div className="flex flex-col space-y-2">
            {[
              { label: "Name", key: "name" },
              { label: "Email", key: "email" },
              { label: "Ph. No", key: "phone" },
            ].map((field) => (
              <div key={field.key} className="flex items-center justify-between">
                <label className="font-semibold w-36 text-green-700">{field.label} :</label>
                <input
                  className="border p-2 rounded-md w-64 shadow-sm"
                  onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                  value={form[field.key]}
                />
              </div>
            ))}

            <div className="flex items-center justify-between">
              <label className="font-semibold w-36 text-green-700">Type of service :</label>
              <select
                className="border p-2 rounded-md w-64 shadow-sm"
                value={form.service}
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
                value={form.description}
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
                  min={todayDate}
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
            <p className="font-semibold text-xl text-green-700 mb-2">Today</p>
            <div className="grid grid-cols-3 gap-3 mb-4">
              {["10am", "11am", "12pm", "1pm", "2pm"].map((time) => (
                <button
                  key={time}
                  onClick={() => setForm({ ...form, time, date: form.date || todayDate })}
                  className={`px-4 py-2 rounded-lg border border-green-800 font-semibold transition
                    ${form.time === time ? "bg-green-600 text-white" : "bg-green-200 hover:bg-green-300"}`}
                >
                  {time}
                </button>
              ))}
            </div>

            <button
              onClick={() => setShowDates(!showDates)}
              className="bg-green-600 hover:bg-green-700 text-white w-full py-3 mt-2 rounded-lg flex items-center justify-center gap-2 font-bold"
            >
              {showDates ? "Close Calendar" : "Pick Another Day"}
            </button>
          </div>
        </div>

        {form.time && (
          <h3 className="text-center text-xl font-bold text-green-800 mt-6">
            Selected: {form.date} at {form.time}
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

  const MyBookings = () => (
    <div className="min-h-screen p-8">
      <button
        className="mb-4 flex items-center gap-2 text-green-800 hover:text-green-600 font-semibold"
        onClick={() => setCurrentPage("book")}
      >
        <IoArrowBack size={24} /> Book Appointment
      </button>
      <h1 className="text-4xl font-extrabold text-center mb-6">My Bookings</h1>
      <div className="p-6 rounded-2xl max-w-6xl mx-auto shadow-xl border bg-red-100 border-green-300">
        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-4">Upcoming Bookings</h2>
          {displayedUpcoming.length === 0 ? (
            <p className="text-center text-green-700 font-semibold py-8">No upcoming bookings.</p>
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

        <div>
          <h2 className="text-2xl font-bold mb-4">Previous Bookings</h2>
          {displayedPrevious.length === 0 ? (
            <p className="text-center text-green-700 font-semibold py-8">No previous bookings.</p>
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

  if (currentPage === "empty") return <EmptyBooking />;
  if (currentPage === "book") return <BookAppointment />;
  if (currentPage === "myBookings") return <MyBookings />;
  return null;
};

export default BookingPage;
