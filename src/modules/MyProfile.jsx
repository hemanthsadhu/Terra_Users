import React, { useEffect, useState } from "react";
import profileService from "../services/profileService";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FiPhone, FiFlag, FiMapPin, FiGlobe } from "react-icons/fi";

const MyProfile = () => {
  const { isAuthenticated, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) navigate("/login");
  }, [authLoading, isAuthenticated, navigate]);

  useEffect(() => {
    loadProfile();
  }, [location]);

  const loadProfile = async () => {
    try {
      setLoading(true);
      const profile = await profileService.getProfile();
      setData(profile);
    } catch (err) {
      console.error("Profile load error:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading)
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-gray-300 border-t-green-600"></div>
      </div>
    );

  if (!data) return <p className="text-center mt-10">No profile data.</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-gray-100 p-6 flex justify-center">
      <div className="bg-white p-8 rounded-3xl shadow-2xl max-w-xl w-full border border-gray-200">

        {/* Back Arrow */}
        <div
          onClick={() => navigate(-1)}
          className="text-3xl cursor-pointer mb-6 select-none hover:text-green-600 transition"
        >
          ←
        </div>

        {/* Profile Section */}
        <div className="flex flex-col items-center">
          <div className="relative">
            <img
              src={data.profileImageUrl || "/default-avatar.png"}
              className="w-40 h-40 rounded-full object-cover border-4 border-green-500 shadow-md"
              alt=""
            />
            <div className="absolute inset-0 rounded-full ring-4 ring-green-300 opacity-30 animate-pulse"></div>
          </div>

          <h2 className="text-3xl mt-4 font-extrabold text-gray-800 tracking-wide">
            {data.firstName} {data.lastName}
          </h2>
          <p className="text-gray-500 text-lg">{data.email}</p>
        </div>

        <hr className="my-8 border-gray-300" />

        {/* Info Boxes */}
        <div className="space-y-4 text-gray-700">

          <div className="flex justify-between bg-gray-50 p-4 rounded-xl shadow-sm hover:shadow-md transition">
            <span className="flex gap-2 font-semibold">
              <FiPhone className="text-green-600" /> Phone
            </span>
            <span className="text-gray-800">{data.phone}</span>
          </div>

          <div className="flex justify-between bg-gray-50 p-4 rounded-xl shadow-sm hover:shadow-md transition">
            <span className="flex gap-2 font-semibold">
              <FiGlobe className="text-green-600" /> Country
            </span>
            <span className="text-gray-800">{data.country}</span>
          </div>

          <div className="flex justify-between bg-gray-50 p-4 rounded-xl shadow-sm hover:shadow-md transition">
            <span className="flex gap-2 font-semibold">
              <FiFlag className="text-green-600" /> State
            </span>
            <span className="text-gray-800">{data.state}</span>
          </div>

          <div className="flex justify-between bg-gray-50 p-4 rounded-xl shadow-sm hover:shadow-md transition">
            <span className="flex gap-2 font-semibold">
              <FiMapPin className="text-green-600" /> City
            </span>
            <span className="text-gray-800">{data.city}</span>
          </div>

        </div>

        {/* Edit Button */}
        <button
          onClick={() => navigate("/usersdashboard/accountsettings")}
          className="mt-8 w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl shadow-md font-semibold text-lg transition-all"
        >
           Edit Profile
        </button>

      </div>
    </div>
  );
};

export default MyProfile;
