import React, { useRef, useState, useEffect } from "react";
import { FaArrowLeft } from "react-icons/fa";
import { useLocation, useNavigate, Link } from "react-router-dom";

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

const Verification = () => {
  const inputs = useRef([]);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const location = useLocation();
  
  const email = location.state?.email;

  useEffect(() => {
    if (!email) {
      setMessage("No email found. Please restart the process.");
      setIsError(true);
    }
  }, [email]);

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

  const handleVerify = async () => {
    const otp = inputs.current.map((input) => input.value).join("");
    setMessage("");
    setIsError(false);
    
    if (otp.length < 4) {
      setMessage("Please enter the full 4-digit OTP.");
      setIsError(true);
      return;
    }

    if (!email) {
      setMessage("Email missing. Restart the process.");
      setIsError(true);
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(`${BASE_URL}/api/auth/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          phoneNumber: email,
          otp 
        })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Verification failed");
      }

      setMessage("✅ OTP Verified Successfully!");
      setIsError(false);
      
      setTimeout(() => {
        navigate('/newpassword', { state: { email, otp } });
      }, 1000);

    } catch (err) {
      setMessage(err.message || "Invalid OTP");
      setIsError(true);
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (!email) return;
    
    try {
      setMessage("Sending...");
      setIsError(false);
      
      const response = await fetch(`${BASE_URL}/api/auth/resend-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      
      const data = await response.json();
      
      if (response.ok && data.success) {
        setMessage("🔄 New OTP has been sent!");
        setIsError(false);
        inputs.current.forEach((input) => (input.value = ""));
        inputs.current[0].focus();
      } else {
        throw new Error(data.message || "Failed to resend OTP");
      }
    } catch (e) {
      setMessage(e.message || "Failed to resend OTP");
      setIsError(true);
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
          Verification
        </h1>
        <p className="text-gray-500 text-sm mb-6 text-center max-w-xs">
          Please enter the 4-digit verification code we sent to<br/>
          <span className="font-semibold text-green-700">{email || "your email"}</span>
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
              disabled={loading}
              className="w-12 h-12 border border-gray-300 rounded-2xl text-center text-lg font-semibold bg-white shadow-sm focus:outline-none focus:ring-4 focus:ring-green-200 focus:border-green-500 transition-all duration-200 disabled:opacity-50"
            />
          ))}
        </div>

        <p className="text-sm text-gray-500 mb-6">
          Didn't receive a code?{" "}
          <span 
            onClick={handleResend} 
            className="text-[#3EBB52] cursor-pointer font-medium hover:underline"
          >
            Resend
          </span>
        </p>

        <button
          onClick={handleVerify}
          disabled={loading}
          className="w-full bg-[#3EBB52] text-white rounded-full py-3 font-semibold text-lg shadow-md hover:bg-[#34a748] hover:shadow-lg active:scale-95 transition-all duration-200 disabled:opacity-50 flex justify-center items-center"
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          ) : "Verify"}
        </button>

        {message && (
          <p className={`mt-3 text-sm font-medium text-center ${isError ? "text-red-600" : "text-green-600"}`}>
            {message}
          </p>
        )}

        <p className="text-sm text-gray-600 mt-6 mb-3">Already have an account?</p>
        <Link 
          to="/login"
          className="w-full border border-gray-300 rounded-full py-3 font-medium text-gray-700 hover:border-[#3EBB52] hover:text-[#3EBB52] transition text-center"
        >
          Sign in
        </Link>
      </div>
    </div>
  );
};

export default Verification;
