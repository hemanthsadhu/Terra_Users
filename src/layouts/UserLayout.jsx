import React from "react";
import { Outlet, NavLink } from "react-router-dom";
import {
  FaHome,
  FaShoppingCart,
  FaLeaf,
  FaCalendarAlt,
  FaAddressBook,
  FaCog,
} from "react-icons/fa";

export default function UserLayout() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-lg">
        <div className="p-6">
          <h2 className="text-xl font-bold text-green-800 mb-6">Dashboard</h2>
          <nav className="space-y-2">
            <NavLink
              to="/usersdashboard"
              end
              className={({ isActive }) =>
                `flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? "bg-green-100 text-green-700 font-semibold"
                    : "text-gray-700 hover:bg-gray-100"
                }`
              }
            >
              <FaHome />
              <span>Overview</span>
            </NavLink>

            <NavLink
              to="/usersdashboard/myorders"
              className={({ isActive }) =>
                `flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? "bg-green-100 text-green-700 font-semibold"
                    : "text-gray-700 hover:bg-gray-100"
                }`
              }
            >
              <FaShoppingCart />
              <span>My Orders</span>
            </NavLink>

            {/* <NavLink
              to="/usersdashboard/myplants"
              className={({ isActive }) =>
                `flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? "bg-green-100 text-green-700 font-semibold"
                    : "text-gray-700 hover:bg-gray-100"
                }`
              }
            >
              <FaLeaf />
              <span>My Plants</span>
            </NavLink> */}

            <NavLink
              to="/usersdashboard/mybookings"
              className={({ isActive }) =>
                `flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? "bg-green-100 text-green-700 font-semibold"
                    : "text-gray-700 hover:bg-gray-100"
                }`
              }
            >
              <FaCalendarAlt />
              <span>My Bookings</span>
            </NavLink>

            <NavLink
              to="/usersdashboard/address"
              className={({ isActive }) =>
                `flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? "bg-green-100 text-green-700 font-semibold"
                    : "text-gray-700 hover:bg-gray-100"
                }`
              }
            >
              <FaAddressBook />
              <span>Addresses</span>
            </NavLink>

            <NavLink
              to="/usersdashboard/accountsettings"
              className={({ isActive }) =>
                `flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? "bg-green-100 text-green-700 font-semibold"
                    : "text-gray-700 hover:bg-gray-100"
                }`
              }
            >
              <FaCog />
              <span>Settings</span>
            </NavLink>
          </nav>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}
