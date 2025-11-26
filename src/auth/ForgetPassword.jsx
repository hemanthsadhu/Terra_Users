import React, { useState } from "react";
import { FaArrowLeft, FaFacebookF, FaGoogle, FaApple } from "react-icons/fa";
import { Link } from "react-router-dom";

const ForgetPassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const handleSend = () => {
    setMessage("");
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

    setMessage("Password reset link has been sent to your email!");
    setIsError(false);
    setEmail("");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-200 via-white to-green-100 p-6">
      <div className="bg-white/80 backdrop-blur-md w-[360px] rounded-3xl shadow-2xl p-8 flex flex-col items-center relative border border-green-100 hover:shadow-green-300 transition-all duration-300 ease-in-out">
        <button
          className="absolute left-6 top-6 text-gray-600 hover:text-[#3EBB52] transition"
          aria-label="Go back"
        >
          <FaArrowLeft size={18} />
        </button>

        <h1 className="text-2xl font-bold mb-4 mt-4 text-gray-800 text-center tracking-wide">
          Forgot Password
        </h1>
        <p className="text-gray-500 text-sm mb-8 text-center max-w-xs">
          Enter your registered email address and we’ll send you a password
          reset link.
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
            className="w-full border border-gray-300 rounded-full px-4 py-3 text-sm bg-white shadow-sm focus:outline-none focus:ring-4 focus:ring-green-200 focus:border-green-500 transition-all duration-200"
          />
        </div>

        <Link to='/login' className="text-sm text-gray-500 mb-6 cursor-pointer hover:text-[#3EBB52] transition">
          Back to sign in
        </Link>

        <button
          onClick={handleSend}
          className="w-full bg-[#3EBB52] text-white rounded-full py-3 font-semibold text-lg shadow-md hover:bg-[#34a748] hover:shadow-lg active:scale-95 transition-all duration-200"
        >
          Send
        </button>

        {message && (
          <p
            className={`mt-3 text-sm font-medium ${
              isError ? "text-red-600" : "text-green-600"
            }`}
          >
            {message}
          </p>
        )}

        <div className="flex items-center w-full my-5">
          <div className="flex-1 h-px bg-gray-300"></div>
          <span className="mx-3 text-gray-500 text-sm">or</span>
          <div className="flex-1 h-px bg-gray-300"></div>
        </div>

        <div className="flex justify-center gap-6 mb-6 text-gray-600">
          <FaFacebookF className="text-lg cursor-pointer hover:text-[#3EBB52] transition" />
          <FaGoogle className="text-lg cursor-pointer hover:text-[#3EBB52] transition" />
          <FaApple className="text-lg cursor-pointer hover:text-[#3EBB52] transition" />
        </div>

        <p className="text-sm text-gray-600 mb-3">Do you have an account?</p>
        <Link to='/register' className="w-full flex items-center justify-center border border-gray-300 rounded-full py-3 font-medium text-gray-700 hover:border-[#3EBB52] hover:text-[#3EBB52] transition">
          Sign up
        </Link>
      </div>
    </div>
  );
};

export default ForgetPassword;
