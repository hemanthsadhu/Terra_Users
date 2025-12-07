import React, { useState } from "react";
import {
  FaChevronDown,
  FaUserCircle,
  FaShoppingCart,
  FaHeart,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import ContactPopup from "../components/ContactPopup";

function TerraNavbar() {
  const [hovered, setHovered] = useState("");
  const [openContact, setOpenContact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="bg-[#9AE69A] flex items-center justify-between px-4 py-2 min-h-[60px] w-full shadow sticky top-0 z-50">
        
        {/* Left Side - Logo */}
        <Link
          to="/"
          className="font-bold text-2xl flex items-center gap-2 select-none"
        >
          <img src="/navlogo.png" alt="Terra Logo" className="h-8 w-8" />
          TERRA
        </Link>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-2xl text-gray-800"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex flex-1 items-center justify-between max-w-6xl">
          
          <div className="flex items-center space-x-8 ml-10 font-semibold text-gray-800">
            {["pets", "plants", "aquatic"].map((item) => (
              <div
                key={item}
                className="relative cursor-pointer"
                onMouseEnter={() => setHovered(item)}
                onMouseLeave={() => setHovered("")}
              >
                <span className="flex items-center capitalize">
                  {item} <FaChevronDown className="ml-1 text-xs" />
                </span>

                {/* Dropdown Menu */}
                {hovered === item && (
                  <div className="absolute left-0 mt-2 bg-white shadow-lg rounded-lg p-3 w-32">
                    <p className="hover:bg-gray-200 px-2 py-1 rounded cursor-pointer">Category 1</p>
                    <p className="hover:bg-gray-200 px-2 py-1 rounded cursor-pointer">Category 2</p>
                    <p className="hover:bg-gray-200 px-2 py-1 rounded cursor-pointer">Category 3</p>
                  </div>
                )}
              </div>
            ))}

            <button onClick={() => setOpenContact(true)}>Contact Us</button>
          </div>

          {/* Search + Icons */}
          <div className="flex items-center space-x-4">
            <input
              type="text"
              placeholder="Search..."
              className="w-52 lg:w-[300px] bg-gray-200 text-gray-700 rounded-full pl-4 py-2 border border-gray-300"
            />
            <FaHeart className="text-2xl cursor-pointer" />
            <FaShoppingCart className="text-2xl cursor-pointer" />
            <FaUserCircle className="text-2xl cursor-pointer" />
          </div>
          
        </div>

      </header>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-md px-4 py-4 font-semibold text-gray-800 w-full space-y-3 animate-slideDown">
          {["Pets", "Plants", "Aquatic"].map((item) => (
            <button
              key={item}
              onClick={() => setMenuOpen(false)}
              className="w-full text-left"
            >
              {item}
            </button>
          ))}

          <button
            className="w-full text-left"
            onClick={() => {
              setOpenContact(true);
              setMenuOpen(false);
            }}
          >
            Contact Us
          </button>

          <div className="flex items-center w-full mt-2 space-x-2">
            <input
              type="text"
              placeholder="Search..."
              className="flex-1 bg-gray-200 text-gray-700 rounded-full pl-4 py-2 border border-gray-300"
            />
            <FaHeart className="text-xl cursor-pointer" />
            <FaShoppingCart className="text-xl cursor-pointer" />
            <FaUserCircle className="text-xl cursor-pointer" />
          </div>
        </div>
      )}

      <ContactPopup open={openContact} onClose={() => setOpenContact(false)} />
    </>
  );
}

export default TerraNavbar;
