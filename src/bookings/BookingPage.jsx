import React, { useState, useEffect } from "react";
import { IoMdArrowRoundBack } from "react-icons/io";
import { IoArrowBack } from "react-icons/io5";
import { FaRegCalendarCheck } from "react-icons/fa";
import pic from "../assets/EmptyBookingpic.png";
import Appoinment1 from "../assets/Appoinment1.png";
import App2 from "../assets/Appointment2.png";
import { Link } from "react-router-dom";

// ----------------- MAIN COMPONENT -----------------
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

  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const savedBookings = JSON.parse(localStorage.getItem("bookings")) || [];
    setBookings(savedBookings);
  }, []);

  return (
    <>
      <EmptyBooking currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <BookAppointment
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        form={form}
        setForm={setForm}
        bookings={bookings}
        setBookings={setBookings}
      />
      <MyBookings
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        bookings={bookings}
      />
    </>
  );
};

export default BookingPage;

// ----------------- EMPTY BOOKING -----------------
export const EmptyBooking = ({ currentPage, setCurrentPage }) => (
  <div
    className={`flex flex-col justify-center items-center min-h-screen  bg-linear-to-br from-green-50 via-green-100 to-green-200 p-6 ${
      currentPage !== "empty" ? "hidden" : ""
    }`}
  >
    <button
      onClick={() => setCurrentPage("book")}
      className="text-green-800 hover:text-green-600 transition text-3xl font-bold absolute top-6 left-90 md:hidden"
    >
      <IoMdArrowRoundBack />
    </button>

    {/* RESPONSIVE FONT SIZE ADDED */}
    <h1 className="text-2xl md:text-3xl font-extrabold mb-4 text-green-800 drop-shadow">
      My Bookings
    </h1>

    {/* RESPONSIVE IMAGE WIDTH */}
    <img
      src={pic}
      alt="empty"
      className="w-48 md:w-64 mb-4 drop-shadow-lg rounded-xl"
    />

    <p className="text-green-800 text-lg mb-2 font-semibold">
      Your booking is empty!
    </p>

    <h3 className="text-gray-700 font-medium mb-5 text-center">
      Book your appointment at any time
    </h3>

    {/* RESPONSIVE BUTTON WIDTH */}
    <button
      onClick={() => setCurrentPage("book")}
      className="bg-green-600 w-full md:w-auto cursor-pointer hover:bg-green-700 transition text-white px-6 py-3 rounded-xl text-lg font-semibold shadow-lg hover:shadow-xl"
    >
      Book Appointment
    </button>
  </div>
);

// ----------------- BOOK APPOINTMENT -----------------
export const BookAppointment = ({
  currentPage,
  setCurrentPage,
  form,
  setForm,
  bookings,
  setBookings,
}) => {
  const [showDates, setShowDates] = useState(false);
  const today = new Date();
  const todayDate = today.toISOString().split("T")[0];

  const handleSubmit = () => {
    const { name, email, phone, service, date, time } = form;
    if (!name || !email || !phone || !service || !date || !time) {
      alert("Please fill all fields");
      return;
    }
    const updatedBookings = [...bookings, form];
    localStorage.setItem("bookings", JSON.stringify(updatedBookings));
    setBookings(updatedBookings);
    setForm({
      name: "",
      email: "",
      phone: "",
      service: "",
      description: "",
      date: "",
      time: "",
    });
    setCurrentPage("myBookings");
  };

  return (
    <div className={`min-h-screen p-6 ${currentPage !== "book" ? "hidden" : ""}`}>
      <div
        className="flex items-center gap-2 cursor-pointer text-green-800 hover:text-green-600 transition mb-4"
        onClick={() => setCurrentPage("myBookings")}
      >
        <IoArrowBack size={22} />
        <span className="font-semibold text-lg">
          My Bookings / Book Appointment
        </span>
      </div>

      <div className="max-w-5xl mx-auto bg-red-100 p-4 md:p-6 rounded-2xl shadow-2xl">
        {/* RESPONSIVE PADDING */}
        <h1 className="text-2xl md:text-4xl font-extrabold text-center mt-4 mb-6 text-green-800">
          Book Appointment
        </h1>

        {/* RESPONSIVE GRID GAP */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20">
          <img
            src={Appoinment1}
            alt="doctor"
            className="rounded-xl w-full shadow-md"
          />

          <div className="flex flex-col space-y-3">
            {[
              { label: "Name", key: "name" },
              { label: "Email", key: "email" },
              { label: "Ph. No", key: "phone" },
            ].map((field) => (
              <div
                key={field.key}
                className="flex flex-col md:flex-row md:items-center md:justify-between gap-2"
              >
                {/* RESPONSIVE STACKING */}
                <label className="font-semibold w-36 text-green-700">
                  {field.label} :
                </label>
                <input
                  className="border p-2 rounded-md w-full md:w-64 shadow-sm"
                  value={form[field.key]}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      [field.key]: e.target.value,
                    }))
                  }
                />
              </div>
            ))}

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
              <label className="font-semibold w-36 text-green-700">
                Type of service :
              </label>
              <select
                className="border p-2 rounded-md w-full md:w-64 shadow-sm"
                value={form.service}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, service: e.target.value }))
                }
              >
                <option value="">Select Service</option>
                <option value="Vaccination">Vaccination</option>
                <option value="Checkup">Checkup</option>
                <option value="Grooming">Grooming</option>
              </select>
            </div>

            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2">
              <label className="font-semibold w-36 text-green-700">
                Description :
              </label>
              <textarea
                className="border p-2 rounded-md w-full md:w-64 h-24 shadow-sm"
                value={form.description}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, description: e.target.value }))
                }
              />
            </div>
          </div>
        </div>

        {/* RESPONSIVE HEIGHT */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 items-center">
          <div className="w-full h-64 md:h-80 flex items-center justify-center">
            {showDates ? (
              <div className="flex flex-col items-center w-full h-full bg-white border border-green-300 p-5 rounded-xl shadow-md">
                <h2 className="font-bold text-green-800 mb-2">Select Date</h2>
                <input
                  type="date"
                  className="border p-2 rounded-md shadow-sm w-full md:w-64"
                  min={todayDate}
                  value={form.date}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, date: e.target.value }))
                  }
                />
              </div>
            ) : (
              <img
                src={App2}
                alt="calendar"
                className="rounded-xl shadow-md w-full h-full object-cover"
              />
            )}
          </div>

          <div className="bg-green-50 border border-green-300 p-5 rounded-xl shadow-md">
            <h2 className="text-center font-bold text-2xl md:text-3xl text-green-800 mb-3">
              Timings
            </h2>

            <p className="font-semibold text-xl text-green-700 mb-2">Today</p>

            {/* RESPONSIVE GRID FOR TIME BUTTONS */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
              {["10am", "11am", "12pm", "1pm", "2pm"].map((time) => (
                <button
                  key={time}
                  onClick={() =>
                    setForm((prev) => ({
                      ...prev,
                      time,
                      date: prev.date || todayDate,
                    }))
                  }
                  className={`px-4 py-2 rounded-lg border border-green-800 font-semibold transition
                    ${
                      form.time === time
                        ? "bg-green-600 text-white"
                        : "bg-green-200 hover:bg-green-300"
                    }`}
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
          <h3 className="text-center text-lg md:text-xl font-bold text-green-800 mt-6">
            Selected: {form.date} at {form.time}
          </h3>
        )}

        {/* RESPONSIVE BUTTON */}
        <button
          onClick={handleSubmit}
          className="bg-green-600 hover:bg-green-700 text-white w-full md:w-44 py-3 rounded-lg mt-6 mx-auto block text-lg font-bold"
        >
          Book Now
        </button>
      </div>
    </div>
  );
};

// ----------------- MY BOOKINGS -----------------
export const MyBookings = ({ currentPage, setCurrentPage, bookings }) => {
  const today = new Date();

  const upcomingBookings = bookings
    .filter((b) => new Date(b.date) >= today)
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  const previousBookings = bookings
    .filter((b) => new Date(b.date) < today)
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  const [showAllUpcoming, setShowAllUpcoming] = useState(false);
  const [showAllPrevious, setShowAllPrevious] = useState(false);

  const renderBookingCard = (b, i) => (
    <div
      key={i}
      className="bg-green-50 rounded-xl p-5 shadow-lg border border-green-200 hover:shadow-2xl hover:bg-green-100 transition"
    >
      <h3 className="text-lg font-bold text-center mb-3 text-green-800 underline">
        Appointment Details
      </h3>

      <div className="space-y-2 text-sm font-medium text-gray-700">
        <div className="flex justify-between">
          <span>Name</span>
          <span>{b.name}</span>
        </div>
        <div className="flex justify-between">
          <span>Email</span>
          <span>{b.email}</span>
        </div>
        <div className="flex justify-between">
          <span>Phone</span>
          <span>{b.phone}</span>
        </div>
        <div className="flex justify-between">
          <span>Service</span>
          <span>{b.service}</span>
        </div>
        <div className="flex justify-between">
          <span>Description</span>
          <span>{b.description}</span>
        </div>
        <div className="flex justify-between">
          <span>Date</span>
          <span>{b.date}</span>
        </div>
        <div className="flex justify-between">
          <span>Time</span>
          <span>{b.time}</span>
        </div>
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

  return (
    <div className={`min-h-screen p-6 md:p-8 ${currentPage !== "myBookings" ? "hidden" : ""}`}>
      {/* RESPONSIVE PADDING */}
      <h1 className="text-3xl md:text-4xl font-extrabold text-center mb-6">
        My Bookings
      </h1>

      {/* Upcoming Bookings */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-4">Upcoming Bookings</h2>

        {upcomingBookings.length === 0 ? (
          <p className="text-center text-green-700 font-semibold py-8">
            No upcoming bookings.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {(showAllUpcoming
              ? upcomingBookings
              : upcomingBookings.slice(0, 3)
            ).map(renderBookingCard)}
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

        {previousBookings.length === 0 ? (
          <p className="text-center text-green-700 font-semibold py-8">
            No previous bookings.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {(showAllPrevious
              ? previousBookings
              : previousBookings.slice(0, 3)
            ).map(renderBookingCard)}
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

        {/* RESPONSIVE FIX FOR BUTTON ALIGNMENT */}
        <button
          onClick={() => setCurrentPage("book")}
          className="bg-green-600 text-white mt-6 px-6 py-2 rounded mx-auto block cursor-pointer"
        >
          Book Appointment
        </button>
      </div>
    </div>
  );
};
