import React, { useEffect, useState } from "react";
import {
  FaShoppingCart,
  FaHeart,
  FaAddressBook,
  FaClock,
} from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

export default function Userdashboard() {
  const { user, isAuthenticated, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    ordersCount: 0,
    wishlistCount: 0,
    addressesCount: 0,
    recentlyViewedCount: 0,
    lastOrderNumber: null,
    lastOrderStatus: null,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate("/login");
    }
  }, [authLoading, isAuthenticated, navigate]);

  useEffect(() => {
    if (isAuthenticated) {
      fetchDashboardStats();
    }
  }, [isAuthenticated]);

  const fetchDashboardStats = async () => {
    try {
      setLoading(true);
      setError("");

      // Example combined endpoint; adapt to your backend
      const res = await fetch(`${BASE_URL}/api/users/dashboard`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("accessToken") || ""}`,
        },
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to load dashboard");
      }

      setStats({
        ordersCount: data.data.ordersCount || 0,
        wishlistCount: data.data.wishlistCount || 0,
        addressesCount: data.data.addressesCount || 0,
        recentlyViewedCount: data.data.recentlyViewedCount || 0,
        lastOrderNumber: data.data.lastOrderNumber || null,
        lastOrderStatus: data.data.lastOrderStatus || null,
      });
    } catch (err) {
      console.error("Dashboard error:", err);
      setError(err.message || "Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  };

  const displayName = user?.fullName || user?.name || "User";

  return (
    <div
      // style={{
      //   backgroundImage: 'url("/mainbg.jpg")',
      //   backgroundRepeat: "no-repeat",
      //   backgroundSize: "cover",
      //   minHeight: "100vh",
      //   width: "100%",
      // }}
      className="font-sans min-h-screen w-full  bg-linear-to-br from-green-50 via-green-100 to-green-200"
    >
      <main className="flex flex-row min-h-[80vh]">
        <section className="flex-1 p-5 flex flex-col">
          <h2 className="text-2xl text-green-800 mb-2">
            Welcome back,{" "}
            <span className="text-green-600">
              {authLoading ? "..." : displayName}
            </span>
          </h2>
          <p className="text-gray-600 text-sm mb-5">
            Here’s an overview of your account today.
          </p>

          {error && (
            <p className="text-sm text-red-600 mb-3">
              {error} – try refreshing the page.
            </p>
          )}

          {/* Stats cards */}
          <div className="flex flex-wrap gap-5 mb-8">
            <Link
              to="/usersdashboard/myorders"
              className="bg-white rounded-xl p-7 min-w-[140px] shadow-md text-center text-lg flex flex-col items-center hover:shadow-lg transition"
            >
              <FaShoppingCart className="text-green-700 mb-2" /> Orders{" "}
              <span className="text-green-700 font-bold ml-1">
                {loading ? "…" : stats.ordersCount}
              </span>
            </Link>

            <Link
              to="/wishlist"
              className="bg-white rounded-xl p-7 min-w-[140px] shadow-md text-center text-lg flex flex-col items-center hover:shadow-lg transition"
            >
              <FaHeart className="text-green-700 mb-2" /> Wishlist{" "}
              <span className="text-green-700 font-bold ml-1">
                {loading ? "…" : stats.wishlistCount}
              </span>
            </Link>

            <Link
              to="/usersdashboard/address"
              className="bg-white rounded-xl p-7 min-w-[140px] shadow-md text-center text-lg flex flex-col items-center hover:shadow-lg transition"
            >
              <FaAddressBook className="text-green-700 mb-2" /> Addresses{" "}
              <span className="text-green-700 font-bold ml-1">
                {loading ? "…" : stats.addressesCount}
              </span>
            </Link>

            <Link
              to="/recently-viewed"
              className="bg-white rounded-xl p-7 min-w-[160px] shadow-md text-center text-lg flex flex-col items-center hover:shadow-lg transition"
            >
              <FaClock className="text-green-700 mb-2" /> Recently Viewed{" "}
              <span className="text-green-700 font-bold ml-1">
                {loading ? "…" : stats.recentlyViewedCount}
              </span>
            </Link>
          </div>

          {/* Activity summary */}
          <div className="bg-white rounded-xl p-4 text-sm md:text-lg shadow-md mt-1 space-y-1">
            <div>
              {stats.ordersCount > 0 ? (
                <>
                  Your latest order{" "}
                  <b>#{stats.lastOrderNumber || "N/A"}</b>{" "}
                  {stats.lastOrderStatus ? (
                    <>
                      is currently <b>{stats.lastOrderStatus}</b>.
                    </>
                  ) : (
                    <>has been placed recently.</>
                  )}
                </>
              ) : (
                <>You haven’t placed any orders yet.</>
              )}
            </div>
            <div>
              {stats.wishlistCount > 0 ? (
                <>
                  You have <b>{stats.wishlistCount}</b> item
                  {stats.wishlistCount > 1 ? "s" : ""} in your wishlist waiting
                  to be ordered.
                </>
              ) : (
                <>Your wishlist is empty. Start adding your favourite products.</>
              )}
            </div>
            <div>
              {stats.addressesCount > 0 ? (
                <>
                  You have <b>{stats.addressesCount}</b> saved address
                  {stats.addressesCount > 1 ? "es" : ""} for faster checkout.
                </>
              ) : (
                <>Add a delivery address to speed up checkout next time.</>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
