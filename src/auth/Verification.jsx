import React, { useRef, useState } from "react";
import { FaArrowLeft, FaFacebookF, FaGoogle, FaApple } from "react-icons/fa";

const Verification = () => {
  const inputs = useRef([]);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const handleInput = (e, index) => {
    const value = e.target.value;
    if (!/^[0-9]?$/.test(value)) {
      e.target.value = "";
      return;
    }
    if (value && index < 3) {
      inputs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !e.target.value && index > 0) {
      inputs.current[index - 1].focus();
    }
  };

  const resetOTP = () => {
    inputs.current.forEach((input) => (input.value = ""));
    inputs.current[0].focus();
  };

  const handleVerify = () => {
    const otp = inputs.current.map((input) => input.value).join("");
    setMessage(""); // clear previous message

    if (otp.length < 4) {
      setMessage("Please enter the full 4-digit OTP.");
      setIsError(true);
      return;
    }

    setMessage("✅ OTP Verified Successfully!");
    setIsError(false);
    resetOTP();
  };

  const handleResend = () => {
    setMessage("🔄 New OTP has been sent!");
    setIsError(false);
    resetOTP();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-200 via-white to-green-100 p-6">
      <div className="bg-white/80 backdrop-blur-md w-[360px] rounded-3xl shadow-2xl p-8 flex flex-col items-center relative border border-green-100 hover:shadow-green-300 transition-all duration-300 ease-in-out">
        {/* Back Button */}
        <button
          className="absolute left-6 top-6 text-gray-600 hover:text-[#3EBB52] transition"
          aria-label="Go back"
        >
          <FaArrowLeft size={18} />
        </button>

        <h1 className="text-2xl font-bold mb-4 mt-4 text-gray-800 text-center tracking-wide">
          Verification
        </h1>
        <p className="text-gray-500 text-sm mb-6 text-center max-w-xs">
          Please enter the 4-digit verification code we sent to your email.
        </p>

        <div className="flex justify-center gap-4 mb-6">
          {[0, 1, 2, 3].map((_, index) => (
            <input
              key={index}
              type="text"
              maxLength="1"
              ref={(el) => (inputs.current[index] = el)}
              onInput={(e) => handleInput(e, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className="w-12 h-12 border border-gray-300 rounded-2xl text-center text-lg font-semibold bg-white shadow-sm focus:outline-none focus:ring-4 focus:ring-green-200 focus:border-green-500 transition-all duration-200"
            />
          ))}
        </div>

        <p className="text-sm text-gray-500 mb-6">
          Didn’t receive a code?{" "}
          <span
            onClick={handleResend}
            className="text-[#3EBB52] cursor-pointer font-medium hover:underline"
          >
            Resend
          </span>
        </p>

        <button
          onClick={handleVerify}
          className="w-full bg-[#3EBB52] text-white rounded-full py-3 font-semibold text-lg shadow-md hover:bg-[#34a748] hover:shadow-lg active:scale-95 transition-all duration-200"
        >
          Verify
        </button>

        {/* ✅ Inline Message (no alerts) */}
        {message && (
          <p
            className={`mt-3 text-sm font-medium text-center ${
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
        <button className="w-full border border-gray-300 rounded-full py-3 font-medium text-gray-700 hover:border-[#3EBB52] hover:text-[#3EBB52] transition">
          Sign up
        </button>
      </div>
    </div>
  );
};

export default Verification;
