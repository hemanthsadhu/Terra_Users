import React, { useState, useEffect } from "react";
import { FaArrowLeft, FaEye, FaEyeSlash } from "react-icons/fa";
import { useLocation, useNavigate, Link } from "react-router-dom";

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

const NewPassword = () => {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const location = useLocation();
  
  const email = location.state?.email;
  const otp = location.state?.otp;

  useEffect(() => {
    if (!email || !otp) {
      setMessage("Session expired. Please restart the process.");
      setIsError(true);
    }
  }, [email, otp]);

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setMessage("");
    setIsError(false);

    if (!newPassword || !confirmPassword) {
      setMessage("Please fill in both fields.");
      setIsError(true);
      return;
    }

    if (newPassword.length < 6) {
      setMessage("Password must be at least 6 characters long.");
      setIsError(true);
      return;
    }

    if (newPassword !== confirmPassword) {
      setMessage("Passwords do not match.");
      setIsError(true);
      return;
    }

    if (!email || !otp) {
      setMessage("Session expired. Please restart.");
      setIsError(true);
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(`${BASE_URL}/api/auth/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          email,
          otp,
          newPassword 
        })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Password reset failed");
      }

      setMessage("✅ Password reset successful! Redirecting to login...");
      setIsError(false);
      
      setTimeout(() => {
        navigate('/login');
      }, 2000);

    } catch (err) {
      setMessage(err.message || "Failed to reset password");
      setIsError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-200 via-white to-green-100 p-6">
      <div className="bg-white/80 backdrop-blur-md w-[360px] rounded-3xl shadow-2xl p-8 flex flex-col items-center relative border border-green-100 hover:shadow-green-300 transition-all duration-300 ease-in-out">
        
        <button 
          onClick={() => navigate(-1)} 
          className="absolute left-6 top-6 text-gray-600 hover:text-[#3EBB52] transition"
          aria-label="Go back"
        >
          <FaArrowLeft size={18} />
        </button>

        <h1 className="text-2xl font-bold mb-4 mt-4 text-gray-800 text-center tracking-wide">
          Reset Password
        </h1>
        <p className="text-gray-500 text-sm mb-8 text-center max-w-xs">
          Enter your new password below.
        </p>

        <form onSubmit={handleResetPassword} className="w-full flex flex-col gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              New Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter new password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                disabled={loading}
                className="w-full border border-gray-300 rounded-full px-4 py-3 pr-12 text-sm bg-white shadow-sm focus:outline-none focus:ring-4 focus:ring-green-200 focus:border-green-500 transition-all duration-200 disabled:opacity-50"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 hover:text-green-600"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Confirm Password
            </label>
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                disabled={loading}
                className="w-full border border-gray-300 rounded-full px-4 py-3 pr-12 text-sm bg-white shadow-sm focus:outline-none focus:ring-4 focus:ring-green-200 focus:border-green-500 transition-all duration-200 disabled:opacity-50"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 hover:text-green-600"
              >
                {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-2 w-full bg-[#3EBB52] text-white rounded-full py-3 font-semibold text-lg shadow-md hover:bg-[#34a748] hover:shadow-lg active:scale-95 transition-all duration-200 disabled:opacity-50 flex justify-center items-center"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : "Reset Password"}
          </button>

          {message && (
            <p className={`mt-3 text-sm font-medium text-center ${isError ? "text-red-600" : "text-green-600"}`}>
              {message}
            </p>
          )}
        </form>

        <Link 
          to="/login"
          className="text-sm text-gray-500 mt-6 cursor-pointer hover:text-[#3EBB52] transition"
        >
          Back to login
        </Link>
      </div>
    </div>
  );
};

export default NewPassword;
