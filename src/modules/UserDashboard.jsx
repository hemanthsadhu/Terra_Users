import React from "react";
// import mainbg from "../../public/mainbg.jpg";

import {
  FaHome,
  FaShoppingCart,
  FaLeaf,
  FaCalendarAlt,
  FaAddressBook,
  FaCog,
  FaQuestionCircle,
} from "react-icons/fa";
import UserNavbar from "./UserNavbar";


export default function Userdashboard() {
  return (
    <div
      style={{
        backgroundImage: 'url("/mainbg.jpg")',
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        minHeight: "100vh",
        width: "100%",
      }}
      className="font-sans min-h-screen w-full"
    >
      <UserNavbar />
      <main className="flex flex-row min-h-[80vh]">
        {/* Sidebar */}
        <aside className="bg-green-700 text-white min-w-[220px] p-4 flex flex-col min-h-[700px]">
          <div className="py-3 cursor-pointer rounded-md mb-2 bg-green-800 font-bold w-full text-center flex items-center justify-center gap-2">
            <FaHome /> Dashboard
          </div>
          <div className="py-3 cursor-pointer rounded-md mb-2 hover:bg-green-800 transition w-full text-center flex items-center gap-2 justify-center">
            <FaShoppingCart /> My Orders
          </div>
          <div className="py-3 cursor-pointer rounded-md mb-2 hover:bg-green-800 transition w-full text-center flex items-center gap-2 justify-center">
            <FaLeaf /> My Plants
          </div>
          <div className="py-3 cursor-pointer rounded-md mb-2 hover:bg-green-800 transition w-full text-center flex items-center gap-2 justify-center">
            <FaCalendarAlt /> My Bookings
          </div>
          <div className="py-3 cursor-pointer rounded-md mb-2 hover:bg-green-800 transition w-full text-center flex items-center gap-2 justify-center">
            <FaAddressBook /> Address Book
          </div>
          <div className="py-3 cursor-pointer rounded-md mb-2 hover:bg-green-800 transition w-full text-center flex items-center gap-2 justify-center">
            <FaCog /> Account Settings
          </div>
        </aside>
        {/* Dashboard Section */}
        <section className="flex-1 p-5 flex flex-col">
          <h2 className="text-2xl text-green-800 mb-2">
            Welcome back, <span className="text-green-600">user name</span>
          </h2>
          <p className="text-gray-600 text-sm mb-5">Here’s an overview of your account today.</p>
          <div className="flex flex-wrap gap-5 mb-8">
            <div className="bg-white rounded-xl p-7 min-w-[120px] shadow-md text-center text-lg flex flex-col items-center">
              <FaShoppingCart className="text-green-700 mb-2" /> Orders <span className="text-green-700 font-bold ml-1">0</span>
            </div>
            <div className="bg-white rounded-xl p-7 min-w-[120px] shadow-md text-center text-lg flex flex-col items-center">
              <FaLeaf className="text-green-700 mb-2" /> Plants <span className="text-green-700 font-bold ml-1">0</span>
            </div>
            <div className="bg-white rounded-xl p-7 min-w-[120px] shadow-md text-center text-lg flex flex-col items-center">
              <FaCalendarAlt className="text-green-700 mb-2" /> Bookings <span className="text-green-700 font-bold ml-1">0</span>
            </div>
            <div className="bg-white rounded-xl p-7 min-w-[120px] shadow-md text-center text-lg flex flex-col items-center">
              <FaAddressBook className="text-green-700 mb-2" /> Addresses
            </div>
            {/* <div className="bg-white rounded-xl p-7 min-w-[120px] shadow-md text-center text-lg flex flex-col items-center">
              <FaQuestionCircle className="text-green-700 mb-2" /> Help center
            </div> */}
          </div>
          <div className="bg-white rounded-xl p-4 text-lg shadow-md mt-1">
            <div>✅ Your plant <b>"Ferny"</b> was watered last time.</div>
            <div>Order <b>#ORD2456</b> has been shipped.</div>
            <div>You have a booking with <b>“Plant Doctor”</b> on <b></b>.</div>
          </div>
        </section>
      </main>
      
    </div>
  );
}
