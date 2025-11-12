import React, { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { FaRegUser, FaCog, FaRegFileAlt, FaAddressBook } from "react-icons/fa";
import { LuShoppingCart, LuUserRound } from "react-icons/lu";
import { PiHandbag } from "react-icons/pi";
import { IoSearchOutline } from "react-icons/io5";

const Address = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // 🧩 Addresses stored in state
  const [addresses, setAddresses] = useState([
    { id: 1, name: "Priti Sahu", address: "123 Green Street, Raipur, Chhattisgarh" },
    { id: 2, name: "Rohit Sharma", address: "45 Rose Colony, Nagpur, Maharashtra" },
    { id: 3, name: "Sneha Verma", address: "78 Lotus Road, Pune, Maharashtra" },
  ]);

  // 🧩 Handle Delete
  const handleDelete = (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this address?");
    if (confirmDelete) {
      setAddresses(addresses.filter((item) => item.id !== id));
    }
  };

  // 🧩 Handle Edit (simple prompt example)
  const handleEdit = (id) => {
    const newAddress = prompt("Enter new address:");
    if (newAddress) {
      setAddresses(
        addresses.map((item) =>
          item.id === id ? { ...item, address: newAddress } : item
        )
      );
    }
  };

  return (
    <div className="h-screen w-full overflow-hidden bg-white">
      {/* Navbar */}
      <div className="h-[70px] w-full bg-[#9AE59A] flex items-center justify-between px-4 md:px-10 fixed top-0 left-0 z-50">
        <div className="flex items-center gap-3">
          <GiHamburgerMenu
            className="text-2xl cursor-pointer md:hidden"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          />
          <h1 className="font-bold text-2xl sm:text-2xl md:text-3xl">T E R R A</h1>
        </div>

        <div className="hidden md:flex h-[35px] w-52 sm:w-64 lg:w-96 bg-white rounded-xl items-center justify-between px-3 shadow-sm">
          <input
            type="text"
            placeholder="Search..."
            className="w-full outline-none text-gray-600 placeholder-gray-400 text-sm sm:text-base bg-transparent"
          />
          <IoSearchOutline className="text-xl text-gray-600 ml-2" />
        </div>

        <div className="flex items-center gap-4 text-sm sm:text-base">
          <span>Service</span>
          <FaRegUser className="text-lg cursor-pointer" />
          <PiHandbag className="text-lg cursor-pointer" />
        </div>
      </div>

      {/* Sidebar + Main Layout */}
      <div className="flex pt-[70px] h-[calc(100vh-70px)] w-full">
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
            <div className="flex items-center gap-4 p-2 ml-2 rounded-md cursor-pointer hover:bg-[#4CAF50] transition">
              <FaAddressBook className="text-xl" /> Address Book
            </div>
            <div className="flex items-center gap-4 p-2 ml-2 rounded-md cursor-pointer hover:bg-[#4CAF50] transition">
              <FaCog className="text-xl" /> Settings
            </div>
          </div>
        </div>

        {isSidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-40 md:hidden"
            onClick={() => setIsSidebarOpen(false)}
          ></div>
        )}

        {/* Main Content */}
        <div className="flex-1 ml-0 md:ml-64 mt-5 p-4 bg-white">
          <h1 className="font-black text-3xl text-green-700">Address Book</h1>

          <div className="h-auto w-[550px] border-2 border-green-700 mt-9 ml-10 rounded-xl p-6 ml-9">
            <div className="flex justify-center">
              <button className="bg-green-700 text-white px-6 py-2 rounded-xl hover:bg-green-800 transition-all duration-200">
                Add New Address
              </button>
            </div>

            <h1 className="font-black text-2xl mt-8 ml-2">Saved Addresses</h1>

            <div className="mt-5 flex flex-col gap-4">
              {addresses.map((item) => (
                <div
                  key={item.id}
                  className="bg-green-100 border border-green-600 h-auto w-[500px] rounded-2xl p-4 flex justify-between items-center"
                >
                  <div>
                    <h2 className="font-semibold text-green-800">{item.name}</h2>
                    <p className="text-sm text-gray-700">{item.address}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(item.id)}
                      className="bg-yellow-500 text-white px-3 py-1 rounded-lg hover:bg-yellow-600"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Address;
