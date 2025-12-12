import React, { useState, useRef, useEffect } from "react";
import {
  FaChevronDown,
  FaUserCircle,
  FaShoppingCart,
  FaHeart,
  FaUser,
  FaBox,
  FaCog,
  FaSignOutAlt,
  FaSignInAlt,
  FaBars, // ✅ Added for mobile menu
  FaTimes, // ✅ Added for mobile menu
  FaSearch // ✅ Added search icon
} from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext"; // ✅ ADD THIS
import { CATEGORY_MAP, buildProductUrl } from "../utils/categoryMapping";
import ContactModal from "../components/ContactPopup";

function TerraNavbar() {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState("");
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const { isAuthenticated, user, logout } = useAuth();
  const { cartCount } = useCart(); // ✅ ADD THIS
  const navigate = useNavigate();
  const userMenuRef = useRef(null);
  const dropdownTimerRef = useRef(null);

  // ✅ MOBILE MENU STATE
  const [menuOpen, setMenuOpen] = useState(false);
  const [openCategoryMobile, setOpenCategoryMobile] = useState(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`); // ✅ KEEP ORIGINAL PATH
      setMenuOpen(false); // ✅ Close mobile menu on search
    }
  };

  const handleLogout = () => {
    try {
      setShowUserMenu(false);
      logout();
      setTimeout(() => {
        window.location.href = "/login"; // ✅ KEEP ORIGINAL PATH
      }, 100);
    } catch (error) {
      console.error("Logout error:", error);
      window.location.href = "/login"; // ✅ KEEP ORIGINAL PATH
    }
  };

  const handleCategoryClick = (category, subcategory = null) => {
    const url = buildProductUrl(category, subcategory); // ✅ KEEP ORIGINAL FUNCTION
    navigate(url); // ✅ KEEP ORIGINAL NAVIGATION
    setHovered("");
    setMenuOpen(false); // ✅ Close mobile menu when category clicked
  };

  const handleMouseEnter = (category) => {
    if (dropdownTimerRef.current) {
      clearTimeout(dropdownTimerRef.current);
    }
    setHovered(category);
  };

  const handleMouseLeave = () => {
    dropdownTimerRef.current = setTimeout(() => {
      setHovered("");
    }, 200);
  };

  const renderDropdownMenu = (categoryKey) => {
    const category = CATEGORY_MAP[categoryKey];

    return (
      <div
        className="absolute left-0 mt-0 w-64 bg-white rounded-lg shadow-xl py-2 z-50 border border-gray-200"
        onMouseEnter={() => handleMouseEnter(categoryKey)}
        onMouseLeave={handleMouseLeave}
      >
        <div className="px-4 py-2 text-green-700 font-semibold border-b">
          Shop by Type
        </div>

        {category.subcategories.map((item, index) => {
          if (item.separator) {
            return <hr key={`sep-${index}`} className="my-2" />;
          }

          if (item.isHeader) {
            return (
              <div
                key={`header-${index}`}
                className="px-4 py-2 text-green-700 font-semibold text-sm"
              >
                {item.label}
              </div>
            );
          }

          return (
            <button
              key={index}
              onClick={() => handleCategoryClick(categoryKey, item.value)}
              className="w-full text-left px-6 py-2 hover:bg-green-50 text-gray-700 transition-colors"
            >
              {item.label}
            </button>
          );
        })}

        <hr className="my-2" />
        <button
          onClick={() => handleCategoryClick(categoryKey)}
          className="w-full text-left px-4 py-2 hover:bg-green-100 text-green-700 font-semibold"
        >
          View All {category.name}
        </button>
      </div>
    );
  };

  return (
    <>
      <header className="fixed top-0 left-0 w-full bg-[#9AE69A] flex flex-col md:flex-row items-center justify-between px-4 py-2 min-h-[54px] shadow-md z-50">
        
        {/* ✅ MOBILE TOP BAR */}
        <div className="flex w-full items-center justify-between md:hidden">
          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            className="text-2xl p-2"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>

          <Link
            to="/"
            className="font-bold text-xl flex items-center gap-2"
          >
            <img src="/navlogo.png" alt="Terra Logo" className="h-8 w-8" />
            TERRA
          </Link>

          <button onClick={() => navigate(isAuthenticated ? "/cart" : "/cartNoLogin")}>
            <FaShoppingCart className="text-2xl" />
          </button>
        </div>

        {/* Logo + Brand Name */}
        <Link
          to="/"
          className="hidden md:flex font-bold text-2xl flex items-center gap-2 mb-2 md:mb-0"
        >
          <img src="/navlogo.png" alt="Terra Logo" className="h-8 w-8" />
          TERRA
        </Link>

        {/* Main Nav & Icons */}
        <div className="hidden md:flex flex-col md:flex-row flex-1 items-center justify-between w-full max-w-6xl">
          
          {/* Navigation Links */}
          <nav className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-8 mb-2 md:mb-0 md:ml-10">
            {/* Pets Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => handleMouseEnter("PETS")}
              onMouseLeave={handleMouseLeave}
            >
              <span className="flex items-center text-gray-800 font-semibold cursor-pointer hover:text-green-700 transition-colors py-2">
                Pets <FaChevronDown className="ml-1 text-xs" />
              </span>
              {hovered === "PETS" && renderDropdownMenu("PETS")}
            </div>

            {/* Plants Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => handleMouseEnter("PLANTS")}
              onMouseLeave={handleMouseLeave}
            >
              <span className="flex items-center text-gray-800 font-semibold cursor-pointer hover:text-green-700 transition-colors py-2">
                Plants <FaChevronDown className="ml-1 text-xs" />
              </span>
              {hovered === "PLANTS" && renderDropdownMenu("PLANTS")}
            </div>

            {/* Aquatic Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => handleMouseEnter("AQUATIC")}
              onMouseLeave={handleMouseLeave}
            >
              <span className="flex items-center text-gray-800 font-semibold cursor-pointer hover:text-green-700 transition-colors py-2">
                Aquatic <FaChevronDown className="ml-1 text-xs" />
              </span>
              {hovered === "AQUATIC" && renderDropdownMenu("AQUATIC")}
            </div>

            <button
              onClick={() => { setOpen(true) }}
              className="flex items-center text-gray-800 font-semibold cursor-pointer hover:text-green-700 transition-colors"
            >
              Contact Us
            </button>
            <ContactModal
              isOpen={open}
              onClose={() => setOpen(false)}
            />
          </nav>

          {/* Search and Icons */}
          <div className="flex items-center space-x-2 md:space-x-4">
            {/* Search Bar */}
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-[140px] sm:w-[180px] md:w-60 lg:w-[320px] bg-white text-gray-700 rounded-full pl-4 pr-10 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              {/* ✅ SEARCH ICON */}
              {searchQuery === "" && (
                <FaSearch className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600" />
              )}
            </form>

            {/* Wishlist Icon */}
            <button
              onClick={() => {
                if (!isAuthenticated) {
                  navigate("/wishlistNoLogin"); // 🔥 Show WishlistNoLogin
                } else {
                  navigate("/wishlist");
                }
              }}
              className="relative"
            >
              <FaHeart className="text-lg sm:text-xl md:text-2xl text-gray-800 hover:text-red-500 cursor-pointer transition-colors" />
            </button>

            {/* Cart Icon with Badge */}
            <button
              onClick={() => {
                if (!isAuthenticated) {
                  navigate("/cartNoLogin"); // 🔥 Show CartNoLogin page
                } else {
                  navigate("/cart"); // 🔥 Show real cart
                }
              }}
              className="relative"
            >
              <FaShoppingCart className="text-lg sm:text-xl md:text-2xl text-gray-800 hover:text-green-700 cursor-pointer transition-colors" />

              {isAuthenticated && cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
                  {cartCount > 9 ? "9+" : cartCount}
                </span>
              )}
            </button>

            {/* User Profile/Login Icon */}
            {isAuthenticated ? (
              <div className="relative" ref={userMenuRef}>
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center space-x-2 hover:bg-green-100 rounded-full p-2 transition-colors"
                >
                  {user?.profileImageUrl ? (
                    <img
                      src={user.profileImageUrl}
                      alt={user.fullName}
                      className="h-8 w-8 rounded-full object-cover"
                    />
                  ) : (
                    <FaUserCircle className="text-2xl text-gray-800" />
                  )}
                  <FaChevronDown className="text-xs text-gray-600" />
                </button>

                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl py-2 z-50 border border-gray-200">
                    <div className="px-4 py-3 border-b border-gray-200">
                      <p className="text-sm font-semibold text-gray-800">
                        {user?.fullName}
                      </p>
                      <p className="text-xs text-gray-500 truncate">
                        {user?.email}
                      </p>
                    </div>

                    <Link
                      to="/usersdashboard"
                      onClick={() => setShowUserMenu(false)}
                      className="flex items-center px-4 py-2 hover:bg-green-50 text-gray-700"
                    >
                      <FaUser className="mr-3 text-green-600" />
                      My Profile
                    </Link>

                    <Link
                      to="/usersdashboard/myorders"
                      onClick={() => setShowUserMenu(false)}
                      className="flex items-center px-4 py-2 hover:bg-green-50 text-gray-700"
                    >
                      <FaBox className="mr-3 text-green-600" />
                      My Orders
                    </Link>

                    <Link
                      to="/usersdashboard/accountsettings"
                      onClick={() => setShowUserMenu(false)}
                      className="flex items-center px-4 py-2 hover:bg-green-50 text-gray-700"
                    >
                      <FaCog className="mr-3 text-green-600" />
                      Settings
                    </Link>

                    <hr className="my-2" />

                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center px-4 py-2 hover:bg-red-50 text-red-600"
                    >
                      <FaSignOutAlt className="mr-3" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="flex items-center space-x-2 bg-green-700 text-white px-4 py-2 rounded-full hover:bg-green-800 transition-colors"
              >
                <FaSignInAlt className="text-sm" />
                <span className="hidden md:inline text-sm font-semibold">
                  Login
                </span>
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* ✅ MOBILE MENU */}
      {menuOpen && (
        <div className="md:hidden mt-[64px] bg-white shadow-md rounded-lg p-4 space-y-4 w-full">

          {/* Mobile Search */}
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-200 text-gray-700 rounded-full pl-4 pr-10 py-2 border border-gray-300 focus:outline-none"
            />
            {searchQuery === "" && (
              <FaSearch className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600" />
            )}
          </form>

          {/* Category Accordions */}
          <div className="flex flex-col divide-y">
            {["PETS", "PLANTS", "AQUATIC"].map((catKey) => {
              const cat = CATEGORY_MAP[catKey];
              const isOpen = openCategoryMobile === catKey;

              return (
                <div key={catKey} className="py-2">
                  <button
                    onClick={() =>
                      setOpenCategoryMobile((prev) =>
                        prev === catKey ? null : catKey
                      )
                    }
                    className="w-full flex items-center justify-between px-2 py-2 text-left font-semibold text-gray-800 hover:bg-green-50 rounded"
                  >
                    <span>{cat.name}</span>
                    <FaChevronDown
                      className={`transition-transform ${
                        isOpen ? "rotate-180" : "rotate-0"
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="mt-2 px-4">
                      {cat.subcategories.map((item, idx) => {
                        if (item.separator)
                          return <hr key={idx} className="my-2" />;

                        if (item.isHeader)
                          return (
                            <div key={idx} className="text-sm font-semibold text-green-700 py-1">
                              {item.label}
                            </div>
                          );

                        return (
                          <button
                            key={idx}
                            onClick={() => handleCategoryClick(catKey, item.value)}
                            className="w-full text-left py-2 hover:bg-green-50 rounded text-gray-700"
                          >
                            {item.label}
                          </button>
                        );
                      })}

                      <button
                        onClick={() => handleCategoryClick(catKey)}
                        className="w-full text-left py-2 mt-2 bg-green-100 text-green-700 rounded font-semibold"
                      >
                        View All {cat.name}
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Contact Us */}
          <button
            onClick={() => {
              setMenuOpen(false);
              setTimeout(() => setOpen(true), 10);
            }}
            className="block w-full text-left font-semibold text-gray-800 py-2 hover:bg-green-50 rounded"
          >
            Contact Us
          </button>

          {/* Wishlist / Cart / Login */}
          <div className="flex flex-col space-y-3 pt-3">
            <button
              onClick={() => {
                navigate(isAuthenticated ? "/wishlist" : "/wishlistNoLogin");
                setMenuOpen(false);
              }}
              className="flex items-center gap-2"
            >
              <FaHeart className="text-xl" /> Wishlist
            </button>

            <button
              onClick={() => {
                navigate(isAuthenticated ? "/cart" : "/cartNoLogin");
                setMenuOpen(false);
              }}
              className="flex items-center gap-2"
            >
              <FaShoppingCart className="text-xl" /> Cart
            </button>

            {isAuthenticated ? (
              <button
                onClick={() => {
                  setMenuOpen(false);
                  handleLogout();
                }}
                className="flex items-center gap-2 text-red-600 font-semibold"
              >
                <FaSignOutAlt /> Logout
              </button>
            ) : (
              <button
                onClick={() => {
                  navigate("/login");
                  setMenuOpen(false);
                }}
                className="flex items-center gap-2 bg-green-700 text-white px-3 py-2 rounded"
              >
                <FaSignInAlt /> Login
              </button>
            )}
          </div>
        </div>
      )}

      <div style={{ height: "42px" }}></div>
    </>
  );
}

export default TerraNavbar;
