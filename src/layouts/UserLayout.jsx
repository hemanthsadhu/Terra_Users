import React from "react";
import { Outlet, NavLink, useLocation } from "react-router-dom";
import {
  FaHome,
  FaShoppingCart,
  FaLeaf,
  FaCalendarAlt,
  FaAddressBook,
  FaCog,
  FaArrowLeft, // NEW: mobile back icon
} from "react-icons/fa";

export default function UserLayout() {
  // NEW: state for mobile sidebar toggle
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

  // NEW: auto close sidebar on route change
  const location = useLocation();
  React.useEffect(() => {
    setIsSidebarOpen(false);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="hidden md:block w-64 bg-white shadow-lg">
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

            <NavLink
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
            </NavLink>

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

      {/* NEW: Mobile toggle button with FaHome */}
      
      <button
        onClick={() => setIsSidebarOpen(true)}
        className="md:hidden fixed top-16 left-4 z-40 p-2 rounded-md bg-green-600 text-white shadow hover:bg-green-700"
        // FIX: removed `sm:fixed` → real mobile screens (<640px) were not getting fixed positioning
        aria-label="Open menu"
      >
        <FaHome /> {/* FIXED: mobile button shows home icon */}
      </button>

      {/* NEW: mobile overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* NEW: Mobile sidebar */}
      <aside
        className={`
          md:hidden fixed inset-y-0 left-0 w-64 bg-white shadow-2xl z-999 top-16
          transform transition-transform duration-300
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <div className="p-4 border-b flex items-center gap-2">
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="p-1 rounded hover:bg-gray-100"
            aria-label="Close menu"
          >
            <FaArrowLeft />
          </button>
          <h2 className="text-lg font-bold text-green-800">Dashboard</h2>
        </div>
        <div className="p-4">
          <nav className="space-y-2">
            <NavLink
              to="/usersdashboard"
              end
              onClick={() => setIsSidebarOpen(false)}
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
              onClick={() => setIsSidebarOpen(false)}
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

            <NavLink
              to="/usersdashboard/myplants"
              onClick={() => setIsSidebarOpen(false)}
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
            </NavLink>

            <NavLink
              to="/usersdashboard/mybookings"
              onClick={() => setIsSidebarOpen(false)}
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
              onClick={() => setIsSidebarOpen(false)}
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
              onClick={() => setIsSidebarOpen(false)}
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
