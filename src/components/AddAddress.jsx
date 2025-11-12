import React, { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { FaRegUser, FaCog, FaRegFileAlt, FaAddressBook } from "react-icons/fa";
import { LuShoppingCart, LuUserRound } from "react-icons/lu";
import { PiHandbag } from "react-icons/pi";
import { IoSearchOutline } from "react-icons/io5";

const AddAddress = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="h-screen w-full  bg-white">
      {/* Navbar */}
      <div className="h-[70px] w-full bg-[#9AE59A] flex items-center justify-between px-4 md:px-10 fixed top-0 left-0 z-50">
        {/* Left Section */}
        <div className="flex items-center gap-3">
          <GiHamburgerMenu
            className="text-2xl cursor-pointer md:hidden"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          />
          <h1 className="font-bold text-2xl sm:text-2xl md:text-3xl">T E R R A</h1>
        </div>

        {/* Search Bar */}
        <div className="hidden md:flex h-[35px] w-52 sm:w-64 lg:w-96 bg-white rounded-xl items-center justify-between px-3 shadow-sm">
          <input
            type="text"
            placeholder="Search..."
            className="w-full outline-none text-gray-600 placeholder-gray-400 text-sm sm:text-base bg-transparent"
          />
          <IoSearchOutline className="text-xl text-gray-600 ml-2" />
        </div>
   {/* Right Icons */}
        <div className="flex items-center gap-4 text-sm sm:text-base">
          <span>Service</span>
          <FaRegUser className="text-lg cursor-pointer" />
          <PiHandbag className="text-lg cursor-pointer" />
        </div>
      </div>

      {/* Sidebar + Main Layout */}
      <div className="flex pt-[70px] h-[calc(100vh-70px)] w-full">
        {/* Sidebar */}
        <div
          className={`fixed top-[70px] left-0 bg-[#2E7D32] text-white w-64 h-[calc(100vh-70px)] transform ${
            isSidebarOpen ? "translate-x-0" : "-translate-x-full"
          } transition-transform duration-300 md:translate-x-0 z-40 p-4 overflow-y-auto`}
        >
          <button
            className="md:hidden mb-4 text-white"
            onClick={() => setIsSidebarOpen(false)}
          >
            ✖ Close
          </button>

          {/* Sidebar Links */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-4 p-2 ml-2 rounded-md cursor-pointer hover:bg-[#4CAF50] transition">
              <LuUserRound className="text-2xl" /> Dashboard
            </div>
            <div className="flex items-center gap-4 p-2 ml-2 rounded-md cursor-pointer hover:bg-[#4CAF50] transition">
              <LuShoppingCart className="text-2xl" /> My Orders
            </div>
            <div className="flex items-center gap-4 p-2 ml-2 rounded-md cursor-pointer hover:bg-[#4CAF50] transition">
              <FaRegFileAlt className="text-xl" /> My Plants
            </div>
            <div className="flex items-center gap-4 p-2 ml-2 rounded-md cursor-pointer bg-[#4CAF50] transition">
              <FaAddressBook className="text-xl" /> Address Book
            </div>
            <div className="flex items-center gap-4 p-2 ml-2 rounded-md cursor-pointer hover:bg-[#4CAF50] transition">
              <FaCog className="text-xl" /> Settings
            </div>
          </div>
        </div>

        {/* Overlay for mobile */}
        {isSidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-40 md:hidden"
            onClick={() => setIsSidebarOpen(false)}
          ></div>
        )}

        {/* Main Content - New Address Form */}
        <div className="flex-1 ml-0 md:ml-64 mt-5 p-6 bg-white">
          <h1 className="font-black text-3xl text-green-700">Add New Address</h1>

          <div className="h-auto w-[550px] border-2 border-green-700 mt-9 ml-10 rounded-xl p-6 shadow-md">
            <form className="flex flex-col gap-5">
              <div>
                <label className="block text-green-800 font-semibold mb-1">Full Name</label>
                <input
                  type="text"
                  placeholder="Enter full name"
                  className="w-full border border-green-600 rounded-lg p-2 outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="block text-green-800 font-semibold mb-1">Phone Number</label>
                <input
                  type="text"
                  placeholder="Enter phone number"
                  className="w-full border border-green-600 rounded-lg p-2 outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="block text-green-800 font-semibold mb-1">Address</label>
                <textarea
                  rows="3"
                  placeholder="Enter address"
                  className="w-full border border-green-600 rounded-lg p-2 outline-none focus:ring-2 focus:ring-green-500"
                ></textarea>
              </div>

              <div className="flex gap-5">
                <div className="flex-1">
                  <label className="block text-green-800 font-semibold mb-1">City</label>
                  <input
                    type="text"
                    placeholder="City"
                    className="w-full border border-green-600 rounded-lg p-2 outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-green-800 font-semibold mb-1">State</label>
                  <input
                    type="text"
                    placeholder="State"
                    className="w-full border border-green-600 rounded-lg p-2 outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-green-800 font-semibold mb-1">Pincode</label>
                <input
                  type="text"
                  placeholder="Enter pincode"
                  className="w-full border border-green-600 rounded-lg p-2 outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              {/* Buttons */}
              <div className="flex justify-end gap-3 mt-6">
                <button
                  type="button"
                  className="bg-gray-400 text-white px-5 py-2 rounded-lg hover:bg-gray-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-green-700 text-white px-6 py-2 rounded-lg hover:bg-green-800"
                >
                  Save Address
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddAddress;
