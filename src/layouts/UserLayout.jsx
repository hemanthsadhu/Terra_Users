import React from "react";
import { Outlet, NavLink, useLocation } from "react-router-dom";
import {
  FaHome,
  FaShoppingCart,
  FaLeaf,
  FaCalendarAlt,
  FaAddressBook,
  FaCog,
  FaArrowLeft, // NEW: mobile back icon (from original responsive file)
} from "react-icons/fa";

export default function UserLayout() {
  
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
  const toggleSidebar = () => setIsSidebarOpen((p) => !p);
  const closeSidebar = () => setIsSidebarOpen(false);
  
  const NAVBAR_HEIGHT_CLASS = "top-16"; // NEW COMMENT: updated from top-14 to fix height mismatch
  // NEW: FIX – auto close sidebar on route change (mobile)
  const location = useLocation();
  React.useEffect(() => {
    setIsSidebarOpen(false);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* NEW: pushes content below fixed navbar (from original file) */}
      
      <div className="pt-16 flex flex-1">
        {/* Sidebar */}
        
        <aside
          className="
            hidden md:block
            w-64 bg-white shadow-lg
            fixed bottom-0
            top-16
          "
        >
          {/* FIXED: removed inline style={{ top: '3.5rem' }} */}
          <div className="h-full overflow-y-auto p-6">
            <h2 className="text-xl font-bold text-green-800 mb-6">
              Dashboard
            </h2>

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
        
        <main className="flex-1 md:ml-64 px-4">
    
          
          <button
            onClick={toggleSidebar}
            className={`
              md:hidden
              fixed ${NAVBAR_HEIGHT_CLASS} left-4
              z-30
              px-3 py-2
              rounded-md
              bg-green-600
              text-white
              shadow-lg
              hover:bg-green-700
              transition
            `}
            aria-label="Toggle dashboard menu"
          >
            <FaHome />
          </button>

          {/* NEW: mobile overlay (from original responsive file) */}
          {isSidebarOpen && (
            <div
              className="fixed inset-0 bg-black/40 z-40 md:hidden"
              onClick={closeSidebar}
            />
          )}

          {/*  */}
          {/* NOTE: Slide-in behavior FIXED, layout unchanged */}
          <div
            className={`
              md:hidden
              fixed ${NAVBAR_HEIGHT_CLASS} left-0
              h-[calc(100vh-4rem)]
              w-64
              bg-white
              shadow-2xl
              z-50
              transform transition-transform duration-300
              ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
            `}
          >
            {/* NEW: sidebar header with back arrow */}
            <div className="flex items-center gap-2 px-4 py-3 border-b">
              <button
                onClick={closeSidebar}
                className="p-1 rounded-full hover:bg-gray-100"
                aria-label="Close menu"
              >
                <FaArrowLeft />
              </button>
              <h2 className="text-lg font-bold text-green-800">
                Dashboard
              </h2>
            </div>

            {/* NEW: mobile nav links */}
            <nav className="p-4 space-y-2">
              <NavLink
                to="/usersdashboard"
                end
                onClick={closeSidebar}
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
                onClick={closeSidebar}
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
                to="/usersdashboard/mybookings"
                onClick={closeSidebar}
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
                onClick={closeSidebar}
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
                onClick={closeSidebar}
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

          {/* PAGE CONTENT */}
          {/* NEW: layout-safe wrapper to PREVENT overlap with sidebar or navbar */}
          
          <div className="mt-4 relative min-h-[calc(100vh-4rem)] overflow-x-hidden">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
