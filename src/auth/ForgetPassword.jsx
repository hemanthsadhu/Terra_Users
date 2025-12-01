import React, { useState } from "react";
import { FaArrowLeft } from "react-icons/fa";
import { useNavigate, Link } from "react-router-dom";

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

const ForgetPassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSend = async () => {
    setMessage("");
    setIsError(false);

    if (!email.trim()) {
      setMessage("Please enter your email address.");
      setIsError(true);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setMessage("Please enter a valid email address.");
      setIsError(true);
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(`${BASE_URL}/api/auth/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to send OTP");
      }

      setMessage("✅ OTP has been sent to your email!");
      setIsError(false);
      
      setTimeout(() => {
        navigate('/verification', { state: { email } });
      }, 1500);

    } catch (err) {
      setMessage(err.message);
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
          Forgot Password
        </h1>
        <p className="text-gray-500 text-sm mb-8 text-center max-w-xs">
          Enter your registered email address and we'll send you a verification code.
        </p>

        <div className="w-full mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Enter Email Address
          </label>
          <input
            type="email"
            placeholder="example@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
            className="w-full border border-gray-300 rounded-full px-4 py-3 text-sm bg-white shadow-sm focus:outline-none focus:ring-4 focus:ring-green-200 focus:border-green-500 transition-all duration-200 disabled:opacity-50"
          />
        </div>

        <Link 
          to="/login" 
          className="text-sm text-gray-500 mb-6 cursor-pointer hover:text-[#3EBB52] transition"
        >
          Back to sign in
        </Link>

        <button
          onClick={handleSend}
          disabled={loading}
          className="w-full bg-[#3EBB52] text-white rounded-full py-3 font-semibold text-lg shadow-md hover:bg-[#34a748] hover:shadow-lg active:scale-95 transition-all duration-200 disabled:opacity-50 flex justify-center items-center"
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          ) : "Send OTP"}
        </button>

        {message && (
          <p className={`mt-3 text-sm font-medium text-center ${isError ? "text-red-600" : "text-green-600"}`}>
            {message}
          </p>
        )}

        <p className="text-sm text-gray-600 mt-6 mb-3">Don't have an account?</p>
        <Link 
          to="/register"
          className="w-full border border-gray-300 rounded-full py-3 font-medium text-gray-700 hover:border-[#3EBB52] hover:text-[#3EBB52] transition text-center"
        >
          Sign up
        </Link>
      </div>
    </div>
  );
};

export default ForgetPassword;
