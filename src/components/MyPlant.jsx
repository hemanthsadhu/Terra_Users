import React, { useState } from "react";
import { LuUserRound, LuShoppingCart } from "react-icons/lu";
import { FaRegFileAlt, FaRegUser, FaAddressBook, FaCog } from "react-icons/fa";
import { HiOutlineCalendarDateRange } from "react-icons/hi2";
import { IoSearchOutline } from "react-icons/io5";
import { PiHandbag } from "react-icons/pi";
import { GiHamburgerMenu } from "react-icons/gi";
import uibg2 from "../assets/image 5.png";
// import uibg3 from "../assets/image 6.png";
import uibg5 from "../assets/tree.jpg"

const MyPlant = () => {
const [isSidebarOpen, setIsSidebarOpen] = useState(false);

return ( <div className="h-screen w-full overflow-hidden bg-white">
{/* Header */} <div className="h-[70px] w-full bg-[#9AE59A] flex items-center justify-between px-4 md:px-10 fixed top-0 left-0 z-50"> <div className="flex items-center gap-3">
<GiHamburgerMenu
className="text-2xl cursor-pointer md:hidden"
onClick={() => setIsSidebarOpen(!isSidebarOpen)}
/> <img src={uibg2} alt="logo" className="h-[40px] w-[40px]" /> <h1 className="font-bold text-2xl sm:text-2xl md:text-3xl">T E R R A</h1> </div>

```
    {/* Search bar */}
    <div className="hidden md:flex h-[35px] w-52 sm:w-64 lg:w-96 bg-white rounded-xl items-center justify-between px-3 shadow-sm">
      <input
        type="text"
        placeholder="Search..."
        className="w-full outline-none text-gray-600 placeholder-gray-400 text-sm sm:text-base bg-transparent"
      />
      <IoSearchOutline className="text-xl text-gray-600 ml-2" />
    </div>

    {/* Right icons */}
    <div className="flex items-center gap-4 text-sm sm:text-base">
      <span>Service</span>
      <FaRegUser className="text-lg cursor-pointer" />
      <PiHandbag className="text-lg cursor-pointer" />
    </div>
  </div>

  {/* Sidebar and main layout */}
  <div className="flex pt-[70px] h-[calc(100vh-70px)] w-full">
    {/* Sidebar */}
    <div
      className={`fixed top-[70px] left-0 bg-[#2E7D32] text-white w-64 sm:w-64 md:w-64 h-[calc(100vh-70px)] transform ${
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      } transition-transform duration-300 md:translate-x-0 z-40 p-4 overflow-y-auto`}
    >
      <button
        className="md:hidden mb-4 text-white"
        onClick={() => setIsSidebarOpen(false)}
      >
        ✖ Close
      </button>

      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-4 p-2 ml-2 rounded-md cursor-pointer">
          <LuUserRound className="text-2xl" /> Dashboard
        </div>

        {/* Only My Orders hover */}
        <div className="flex items-center gap-4 p-2 ml-2 rounded-md cursor-pointer hover:bg-[#4CAF50] transition-colors duration-200">
          <LuShoppingCart className="text-2xl" /> My Orders
        </div>

        <div className="flex items-center gap-4 p-2 ml-2 rounded-md cursor-pointer">
          <FaRegFileAlt className="text-xl" /> My Plants
        </div>
        <div className="flex items-center gap-4 p-2 ml-2 rounded-md cursor-pointer">
          <HiOutlineCalendarDateRange className="text-xl" /> My Bookings
        </div>
        <div className="flex items-center gap-4 p-2 ml-2 rounded-md cursor-pointer">
          <FaAddressBook className="text-xl" /> Address Book
        </div>
        <div className="flex items-center gap-4 p-2 ml-2 rounded-md cursor-pointer">
          <FaCog className="text-xl" /> Account Settings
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

    {/* Main content */}
    <div className="flex-1 ml-0 md:ml-64 mt-5 p-4 flex flex-col gap-6">
      <div>
        
        <h1 className="font-semibold text-green-700 text-2xl sm:text-3xl mt-5">
          My Bookings
        </h1>
      </div>

      {/* Orders */}
      <div className="flex flex-wrap justify-center gap-5">
        {[1, 2, 3].map((order) => (
          <div
            key={order}
            className="h-[300px] sm:h-80 w-[200px] sm:w-72 shadow-lg p-4 flex flex-col items-center rounded-xl bg-white"
          >
            <img
              src={uibg5}
              alt="Order"
              className="h-32 sm:h-48 w-32 sm:w-48 object-cover mb-4 rounded-md"
            />
            <h1 className="text-green-700 text-sm sm:text-base font-semibold mb-2 text-center">
              Golden Retriever Puppy
            </h1>
            <div className="flex flex-col gap-1 items-start text-gray-700 text-xs sm:text-sm font-normal w-full">
              <h6>Order Date: Oct 10, 2025</h6>
              <h6>Quantity: 1</h6>
              <h6>Status: Pending</h6>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
</div>


);
};

export default MyPlant;
