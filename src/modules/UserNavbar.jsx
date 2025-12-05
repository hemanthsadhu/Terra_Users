import React, { useState } from "react";
// import image from "../../public/navlogo.png";
import {
  FaChevronDown,
  FaUserCircle,
  FaShoppingCart,
  FaHeart,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import ContactPopup from "../components/ContactPopup";


function TerraNavbar() {
  const [hovered, setHovered] = useState("");
  const [openContact, setOpenContact] = useState(false); 

  return (
    <>
    <header className="bg-[#9AE69A] flex flex-col md:flex-row items-center justify-between px-4 py-2 min-h-[54px] w-full shadow">
      {/* Logo + Brand Name */}
      <Link to='/' className="font-bold text-2xl flex items-center gap-2 mb-2 md:mb-0">
        <img src="/public/navlogo.png" alt="Terra Logo" className="h-8 w-8" />
        TERRA
      </Link>

      {/* Main Nav & Icons */}
      <div className="flex flex-col md:flex-row flex-1 items-center justify-between w-full max-w-6xl">
        {/* Navigation Links */}
        <div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-8 mb-2 md:mb-0 md:ml-10">
          {/* Extra margin-left above for gap between TERRA and Pets */}
          {/* Pets Dropdown */}
          <div
            className="relative group"
            onMouseEnter={() => setHovered("pets")}
            onMouseLeave={() => setHovered("")}
          >
            <span className="flex items-center text-gray-800 font-semibold cursor-pointer">
              Pets <FaChevronDown className="ml-1 text-xs" />
            </span>
            {/* Uncomment this block for hover dropdown:
            {hovered === "pets" && (
              <div className="absolute left-0 mt-2 w-52 bg-white rounded shadow-lg py-2 z-50">
                <div className="px-4 py-2 text-green-700">Shop by Pet</div>
                <a href="#" className="block px-6 py-1 hover:bg-green-50">Dogs</a>
                <a href="#" className="block px-6 py-1 hover:bg-green-50">Cats</a>
                <a href="#" className="block px-6 py-1 hover:bg-green-50">Birds</a>
                <a href="#" className="block px-6 py-1 hover:bg-green-50">Small Animals</a>
                <hr className="my-1" />
                <a href="#" className="block px-4 py-1 hover:bg-green-50">Pet Food</a>
                <a href="#" className="block px-4 py-1 hover:bg-green-50">Accessories & Toys</a>
                <a href="#" className="block px-4 py-1 hover:bg-green-50">Medicine & Health</a>
                <a href="#" className="block px-4 py-1 hover:bg-green-50">Grooming & Care</a>
              </div>
            )}
            */}
          </div>
          {/* Plants Dropdown */}
          <div
            className="relative group"
            onMouseEnter={() => setHovered("plants")}
            onMouseLeave={() => setHovered("")}
          >
            <span className="flex items-center text-gray-800 font-semibold cursor-pointer">
              Plants <FaChevronDown className="ml-1 text-xs" />
            </span>
            {/* Uncomment this block for hover dropdown:
            {hovered === "plants" && (
              <div className="absolute left-0 mt-2 w-64 bg-white rounded shadow-lg py-2 z-50">
                <div className="px-4 py-2 text-green-700">Shop by Type</div>
                <a href="#" className="block px-6 py-1 hover:bg-green-50">Indoor</a>
                <a href="#" className="block px-6 py-1 hover:bg-green-50">Outdoor</a>
                <a href="#" className="block px-6 py-1 hover:bg-green-50">Flowering</a>
                <a href="#" className="block px-6 py-1 hover:bg-green-50">Succulents</a>
                <hr className="my-1" />
                <div className="px-4 py-2 text-green-700">Plant Care & Medicine</div>
                <a href="#" className="block px-6 py-1 hover:bg-green-50">Fertilizers</a>
                <a href="#" className="block px-6 py-1 hover:bg-green-50">Pest Control</a>
                <hr className="my-1" />
                <div className="px-4 py-2 text-green-700">Accessories</div>
                <a href="#" className="block px-6 py-1 hover:bg-green-50">Pots</a>
                <a href="#" className="block px-6 py-1 hover:bg-green-50">Soil</a>
                <a href="#" className="block px-6 py-1 hover:bg-green-50">Tools</a>
              </div>
            )}
            */}
          </div>
          {/* Aquatic Dropdown */}
          <div
            className="relative group"
            onMouseEnter={() => setHovered("aquatic")}
            onMouseLeave={() => setHovered("")}
          >
            <span className="flex items-center text-gray-800 font-semibold cursor-pointer">
              Aquatic <FaChevronDown className="ml-1 text-xs" />
            </span>
            {/* Uncomment this block for hover dropdown:
            {hovered === "aquatic" && (
              <div className="absolute left-0 mt-2 w-64 bg-white rounded shadow-lg py-2 z-50">
                <div className="px-4 py-2 text-green-700">Shop by Type</div>
                <a href="#" className="block px-6 py-1 hover:bg-green-50">Freshwater Fish</a>
                <a href="#" className="block px-6 py-1 hover:bg-green-50">Saltwater Fish</a>
                <a href="#" className="block px-6 py-1 hover:bg-green-50">Invertebrates</a>
                <hr className="my-1" />
                <a href="#" className="block px-4 py-1 hover:bg-green-50">Aquatic Food</a>
                <div className="px-4 py-2 text-green-700">Aquariums & Accessories</div>
                <a href="#" className="block px-6 py-1 hover:bg-green-50">Tanks</a>
                <a href="#" className="block px-6 py-1 hover:bg-green-50">Filters</a>
                <a href="#" className="block px-6 py-1 hover:bg-green-50">Decor</a>
                <hr className="my-1" />
                <a href="#" className="block px-4 py-1 hover:bg-green-50">Water Care & Medicine</a>
              </div>
            )}
            */}
          </div>
          {/* <a href="#" className="flex items-center text-gray-800 font-semibold cursor-pointer">
            Contact Us
          </a> */}
             <button
                onClick={() => setOpenContact(true)}
                className="text-gray-800 font-semibold cursor-pointer"
              >
                Contact Us
              </button>
        </div>

        {/* Search and Icons - adapt on mobile */}
        <div className="flex items-center space-x-2 md:space-x-4">
          <input
            type="text"
            placeholder="Search..."
            className="w-[140px] sm:w-[180px] md:w-60 lg:w-[320px] bg-gray-200 text-gray-700 rounded-full pl-4 py-2 border border-gray-300"
          />
          <FaHeart className="text-lg sm:text-xl md:text-2xl text-gray-800 cursor-pointer" />
          <FaShoppingCart className="text-lg sm:text-xl md:text-2xl text-gray-800 cursor-pointer" />
          <FaUserCircle className="text-lg sm:text-xl md:text-2xl text-black-900 cursor-pointer" />
        </div>
      </div>
    </header>
     {/* POPUP COMPONENT */}
      <ContactPopup open={openContact} onClose={() => setOpenContact(false)} />
      </>
  );
}

export default TerraNavbar;

