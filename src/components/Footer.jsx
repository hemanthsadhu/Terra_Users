import React, { useState } from 'react'; // ✅ NEW: useState added for mobile dropdown functionality
import { Link } from 'react-router-dom';
import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaChevronDown // ✅ NEW: Chevron icon added to replace + and -
} from 'react-icons/fa';

function Footer() {

  // ✅ NEW: State to control which mobile dropdown is open
  const [openSection, setOpenSection] = useState(null);

  // ✅ NEW: Function to toggle dropdowns on mobile view
  const toggleSection = (section) => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <footer className="bg-[#F5E6D3] w-full relative z-10">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">

          {/* About Us */}
          <div>
            {/* ✅ UPDATED: Changed h3 click behavior to support accordion (mobile only) */}
            <h3
              className="font-bold text-gray-900 mb-4 text-lg cursor-pointer md:cursor-default flex justify-between items-center"
              onClick={() => toggleSection('about')} // ✅ NEW: Mobile dropdown click handler
            >
              About us

              {/* ✅ NEW: Replaced + / − with chevron icon */}
              <FaChevronDown
                className={`md:hidden transition-transform duration-300 ${
                  openSection === 'about' ? 'rotate-180' : 'rotate-0'
                }`}
              />
            </h3>

            {/* Desktop / Windows view - ORIGINAL CODE (unchanged) */}
            <ul className="space-y-2 hidden md:block">
              <li>
                <Link to="/about" className="text-gray-700 hover:text-green-600 transition-colors">
                  About us
                </Link>
              </li>
            </ul>

            {/* Mobile dropdown view */}
            {/* ✅ UPDATED: Added accordion animation (mobile only) */}
            <div
              className={`md:hidden overflow-hidden transition-all duration-300 ${
                openSection === 'about' ? 'max-h-40' : 'max-h-0'
              }`}
            >
              {openSection === 'about' && (
                <ul className="space-y-2">
                  <li>
                    <Link
                      to="/about"
                      onClick={() => setOpenSection(null)} // ✅ NEW: Close accordion after click
                      className="text-gray-700 hover:text-green-600 transition-colors"
                    >
                      About us
                    </Link>
                  </li>
                </ul>
              )}
            </div>
          </div>

          {/* Help */}
          <div>
            {/* ✅ UPDATED: Accordion support added */}
            <h3
              className="font-bold text-gray-900 mb-4 text-lg cursor-pointer md:cursor-default flex justify-between items-center"
              onClick={() => toggleSection('help')} // ✅ NEW
            >
              Help

              {/* ✅ NEW: Chevron icon instead of + / − */}
              <FaChevronDown
                className={`md:hidden transition-transform duration-300 ${
                  openSection === 'help' ? 'rotate-180' : 'rotate-0'
                }`}
              />
            </h3>

            {/* Desktop / Windows view - ORIGINAL CODE */}
            <ul className="space-y-2 hidden md:block">
              <li><Link to="/faq" className="text-gray-700 hover:text-green-600 transition-colors">Payments</Link></li>
              <li><Link to="/faq" className="text-gray-700 hover:text-green-600 transition-colors">Shipping</Link></li>
              <li><Link to="/faq" className="text-gray-700 hover:text-green-600 transition-colors">Cancellation & Link</Link></li>
              <li><Link to="/faq" className="text-gray-700 hover:text-green-600 transition-colors">Returns</Link></li>
              <li><Link to="/faq" className="text-gray-700 hover:text-green-600 transition-colors">FAQ</Link></li>
            </ul>

            {/* Mobile dropdown view */}
            {/* ✅ UPDATED: Accordion animation added */}
            <div
              className={`md:hidden overflow-hidden transition-all duration-300 ${
                openSection === 'help' ? 'max-h-80' : 'max-h-0'
              }`}
            >
              {openSection === 'help' && (
                <ul className="space-y-2">
                  <li><Link to="/faq" onClick={() => setOpenSection(null)} className="text-gray-700 hover:text-green-600 transition-colors">Payments</Link></li>
                  <li><Link to="/faq" onClick={() => setOpenSection(null)} className="text-gray-700 hover:text-green-600 transition-colors">Shipping</Link></li>
                  <li><Link to="/faq" onClick={() => setOpenSection(null)} className="text-gray-700 hover:text-green-600 transition-colors">Cancellation & Link</Link></li>
                  <li><Link to="/faq" onClick={() => setOpenSection(null)} className="text-gray-700 hover:text-green-600 transition-colors">Returns</Link></li>
                  <li><Link to="/faq" onClick={() => setOpenSection(null)} className="text-gray-700 hover:text-green-600 transition-colors">FAQ</Link></li>
                </ul>
              )}
            </div>
          </div>

          {/* Consumer Policy */}
          <div>
            {/* ✅ UPDATED: Accordion support added */}
            <h3
              className="font-bold text-gray-900 mb-4 text-lg cursor-pointer md:cursor-default flex justify-between items-center"
              onClick={() => toggleSection('policy')} // ✅ NEW
            >
              Consumer policy

              {/* ✅ NEW: Chevron icon instead of + / − */}
              <FaChevronDown
                className={`md:hidden transition-transform duration-300 ${
                  openSection === 'policy' ? 'rotate-180' : 'rotate-0'
                }`}
              />
            </h3>

            {/* Desktop / Windows view - ORIGINAL CODE */}
            <ul className="space-y-2 hidden md:block">
              <li><Link to="/privacy" className="text-gray-700 hover:text-green-600 transition-colors">Terms and Conditions</Link></li>
              <li><Link to="/privacy" className="text-gray-700 hover:text-green-600 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/privacy" className="text-gray-700 hover:text-green-600 transition-colors">Shipping Policy</Link></li>
              <li><Link to="/privacy" className="text-gray-700 hover:text-green-600 transition-colors">Cancellation Policy</Link></li>
              <li><Link to="/return" className="text-gray-700 hover:text-green-600 transition-colors">Return Policy</Link></li>
            </ul>

            {/* Mobile dropdown view */}
            {/* ✅ UPDATED: Accordion animation added */}
            <div
              className={`md:hidden overflow-hidden transition-all duration-300 ${
                openSection === 'policy' ? 'max-h-80' : 'max-h-0'
              }`}
            >
              {openSection === 'policy' && (
                <ul className="space-y-2">
                  <li><Link to="/privacy" onClick={() => setOpenSection(null)} className="text-gray-700 hover:text-green-600 transition-colors">Terms and Conditions</Link></li>
                  <li><Link to="/privacy" onClick={() => setOpenSection(null)} className="text-gray-700 hover:text-green-600 transition-colors">Privacy Policy</Link></li>
                  <li><Link to="/privacy" onClick={() => setOpenSection(null)} className="text-gray-700 hover:text-green-600 transition-colors">Shipping Policy</Link></li>
                  <li><Link to="/privacy" onClick={() => setOpenSection(null)} className="text-gray-700 hover:text-green-600 transition-colors">Cancellation Policy</Link></li>
                  <li><Link to="/return" onClick={() => setOpenSection(null)} className="text-gray-700 hover:text-green-600 transition-colors">Return Policy</Link></li>
                </ul>
              )}
            </div>
          </div>

          {/* Shop by Categories */}
          <div>
            {/* ✅ UPDATED: Accordion support added */}
            <h3
              className="font-bold text-gray-900 mb-4 text-lg cursor-pointer md:cursor-default flex justify-between items-center"
              onClick={() => toggleSection('categories')} // ✅ NEW
            >
              Shop by Categories

              {/* ✅ NEW: Chevron icon instead of + / − */}
              <FaChevronDown
                className={`md:hidden transition-transform duration-300 ${
                  openSection === 'categories' ? 'rotate-180' : 'rotate-0'
                }`}
              />
            </h3>

            {/* Desktop / Windows view - ORIGINAL CODE */}
            <ul className="space-y-2 hidden md:block">
              <li><Link to="/products?category=PLANTS" className="text-gray-700 hover:text-green-600 transition-colors">Plants</Link></li>
              <li><Link to="/products?category=PETS" className="text-gray-700 hover:text-green-600 transition-colors">Pets</Link></li>
              <li><Link to="/products?category=PETS" className="text-gray-700 hover:text-green-600 transition-colors">Small Pets</Link></li>
              <li><Link to="/products?category=AQUATIC" className="text-gray-700 hover:text-green-600 transition-colors">Fish</Link></li>
              <li><Link to="/products?category=PETS" className="text-gray-700 hover:text-green-600 transition-colors">Bird</Link></li>
              <li><Link to="/products?category=PETS" className="text-gray-700 hover:text-green-600 transition-colors">Toys & Accessories</Link></li>
            </ul>

            {/* Mobile dropdown view */}
            {/* ✅ UPDATED: Accordion animation added */}
            <div
              className={`md:hidden overflow-hidden transition-all duration-300 ${
                openSection === 'categories' ? 'max-h-96' : 'max-h-0'
              }`}
            >
              {openSection === 'categories' && (
                <ul className="space-y-2">
                  <li><Link to="/products?category=PLANTS" onClick={() => setOpenSection(null)} className="text-gray-700 hover:text-green-600 transition-colors">Plants</Link></li>
                  <li><Link to="/products?category=PETS" onClick={() => setOpenSection(null)} className="text-gray-700 hover:text-green-600 transition-colors">Pets</Link></li>
                  <li><Link to="/products?category=PETS" onClick={() => setOpenSection(null)} className="text-gray-700 hover:text-green-600 transition-colors">Small Pets</Link></li>
                  <li><Link to="/products?category=AQUATIC" onClick={() => setOpenSection(null)} className="text-gray-700 hover:text-green-600 transition-colors">Fish</Link></li>
                  <li><Link to="/products?category=PETS" onClick={() => setOpenSection(null)} className="text-gray-700 hover:text-green-600 transition-colors">Bird</Link></li>
                  <li><Link to="/products?category=PETS" onClick={() => setOpenSection(null)} className="text-gray-700 hover:text-green-600 transition-colors">Toys & Accessories</Link></li>
                </ul>
              )}
            </div>
          </div>
        </div>

        {/* Contact Us & Follow Us */}
        {/* ORIGINAL CODE BELOW - UNCHANGED */}
        <div className="border-t border-gray-300 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Contact Us */}
            <div>
              <h3 className="font-bold text-gray-900 mb-4 text-lg">Contact us</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <FaMapMarkerAlt className="text-green-600 mt-1 flex-shrink-0" />
                  <div className="text-gray-700">
                    <p className="font-semibold">Registered Office Address</p>
                    <p>Satyam O2KO Towers</p>
                    <p>Punagutata, Hyderabad</p>
                    <p>Telangana, India</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <FaPhone className="text-green-600" />
                  <a href="tel:+919550835330" className="text-gray-700 hover:text-green-600">
                    +91 9550835330
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <FaEnvelope className="text-green-600" />
                  <a href="mailto:terraonlineshopping@gmail.com" className="text-gray-700 hover:text-green-600">
                    terraonlineshopping@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Follow Us */}
            <div>
              <h3 className="font-bold text-gray-900 mb-4 text-lg">Follow us</h3>
              <div className="flex gap-4">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-green-600 hover:text-white transition-colors">
                  <FaFacebook className="text-2xl" />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-green-600 hover:text-white transition-colors">
                  <FaInstagram className="text-2xl" />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-green-600 hover:text-white transition-colors">
                  <FaTwitter className="text-2xl" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-300 mt-8 pt-6 text-center">
          <p className="text-gray-600">
            Copyright © 2025 All rights reserved by Terra
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
