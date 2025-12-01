import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaTwitter, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="bg-[#F5E6D3] w-full relative z-10">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About Us */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4 text-lg">About us</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-gray-700 hover:text-green-600 transition-colors">
                  About us
                </Link>
              </li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4 text-lg">Help</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/payments" className="text-gray-700 hover:text-green-600 transition-colors">
                  Payments
                </Link>
              </li>
              <li>
                <Link to="/shipping" className="text-gray-700 hover:text-green-600 transition-colors">
                  Shipping
                </Link>
              </li>
              <li>
                <Link to="/cancellation" className="text-gray-700 hover:text-green-600 transition-colors">
                  Cancellation & Link
                </Link>
              </li>
              <li>
                <Link to="/returns" className="text-gray-700 hover:text-green-600 transition-colors">
                  Returns
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-gray-700 hover:text-green-600 transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Consumer Policy */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4 text-lg">Consumer policy</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/terms" className="text-gray-700 hover:text-green-600 transition-colors">
                  Terms and Conditions
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-gray-700 hover:text-green-600 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/shipping-policy" className="text-gray-700 hover:text-green-600 transition-colors">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link to="/cancellation-policy" className="text-gray-700 hover:text-green-600 transition-colors">
                  Cancellation Policy
                </Link>
              </li>
              <li>
                <Link to="/return-policy" className="text-gray-700 hover:text-green-600 transition-colors">
                  Return Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Shop by Categories */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4 text-lg">Shop by Categories</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/products?category=PLANTS" className="text-gray-700 hover:text-green-600 transition-colors">
                  Plants
                </Link>
              </li>
              <li>
                <Link to="/products?category=PETS" className="text-gray-700 hover:text-green-600 transition-colors">
                  Pets
                </Link>
              </li>
              <li>
                <Link to="/products?category=PETS" className="text-gray-700 hover:text-green-600 transition-colors">
                  Small Pets
                </Link>
              </li>
              <li>
                <Link to="/products?category=AQUATIC" className="text-gray-700 hover:text-green-600 transition-colors">
                  Fish
                </Link>
              </li>
              <li>
                <Link to="/products?category=PETS" className="text-gray-700 hover:text-green-600 transition-colors">
                  Bird
                </Link>
              </li>
              <li>
                <Link to="/products?category=PETS" className="text-gray-700 hover:text-green-600 transition-colors">
                  Toys & Accessories
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Contact Us & Follow Us */}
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
                  <a href="mailto:Terraemlshopja@gmail.com" className="text-gray-700 hover:text-green-600">
                    Terraemlshopja@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Follow Us */}
            <div>
              <h3 className="font-bold text-gray-900 mb-4 text-lg">Follow us</h3>
              <div className="flex gap-4">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-green-600 hover:text-white transition-colors"
                >
                  <FaFacebook className="text-2xl" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-green-600 hover:text-white transition-colors"
                >
                  <FaInstagram className="text-2xl" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-green-600 hover:text-white transition-colors"
                >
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
