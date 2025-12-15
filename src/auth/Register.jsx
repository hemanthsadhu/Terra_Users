import React, { useState } from "react";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { FaRegEyeSlash } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import pic1 from "../../public/pic1.png";
import pic2 from "../../public/pic2.png";
import authService from "../services/authService";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState(""); // ✅ new
  const [otp, setOtp] = useState("");                 // ✅ new
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [sendingOtp, setSendingOtp] = useState(false);
  const [registering, setRegistering] = useState(false);
  const [otpSent, setOtpSent] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const validateForm = () => {
    if (!fullName.trim()) {
      setMessage("Please enter your full name.");
      setIsError(true);
      return false;
    }
    if (!phoneNumber.trim()) {
      setMessage("Please enter your phone number.");
      setIsError(true);
      return false;
    }
    // backend requires E.164 style for phone: +xxxxxxxx [file:17]
    if (!/^\+?[1-9]\d{6,14}$/.test(phoneNumber.trim())) {
      setMessage("Please enter a valid phone number with country code (e.g. +919876543210).");
      setIsError(true);
      return false;
    }
    if (!email.trim()) {
      setMessage("Please enter your email.");
      setIsError(true);
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setMessage("Please enter a valid email.");
      setIsError(true);
      return false;
    }
    if (password.length < 6) {
      setMessage("Password must be at least 6 characters.");
      setIsError(true);
      return false;
    }
    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      setIsError(true);
      return false;
    }
    if (!termsAccepted) {
      setMessage("Please accept the Terms & Conditions.");
      setIsError(true);
      return false;
    }
    return true;
  };


  const validatePhone = (value) => {
    const regex = /^[6-9]\d{9}$/; // Indian 10-digit mobile numbers
    if (!regex.test(value)) {
      setPhoneError("Enter a valid 10-digit mobile number");
      return false;
    }
    setPhoneError("");
    return true;
  };

  const handlePhoneChange = (e) => {
    const value = e.target.value.replace(/\D/g, ""); // allow digits only
    if (value.length <= 10) {
      setPhoneNumber(value);
      if (value.length === 10) validatePhone(value);
      else setPhoneError("");
    }
  };

  const handleSendOtp = async () => {
    setMessage("");
    setIsError(false);

    if (!phoneNumber.trim()) {
      setMessage("Please enter your phone number first.");
      setIsError(true);
      return;
    }
    if (!/^\+?[1-9]\d{6,14}$/.test(phoneNumber.trim())) {
      setMessage("Please enter a valid phone number with country code (e.g. +919876543210).");
      setIsError(true);
      return;
    }

    try {
      setSendingOtp(true);
      await authService.sendRegistrationOtp(phoneNumber.trim());
      setOtpSent(true);
      setMessage("✅ OTP sent to your phone. Please enter it below.");
      setIsError(false);
    } catch (err) {
      setMessage(err.message || "Failed to send OTP.");
      setIsError(true);
    } finally {
      setSendingOtp(false);
    }
  };

  const handleCreateAccount = async (e) => {
    e.preventDefault();
    setIsError(false);
    setMessage("");

    if (!validateForm()) return;

    if (!otpSent) {
      setMessage("Please send OTP first.");
      setIsError(true);
      return;
    }
    if (!otp.trim()) {
      setMessage("Please enter the OTP sent to your phone.");
      setIsError(true);
      return;
    }

    try {
      setRegistering(true);

      const data = await authService.registerUser({
        fullName: fullName.trim(),
        email: email.trim(),
        password,
        phoneNumber: phoneNumber.trim(),
        otp: otp.trim()
      });

      // data = ApiResponse<AuthResponse>
      setMessage("✅ Account created successfully!");
      setIsError(false);

      // Optional: auto login with AuthContext, since backend returns tokens [file:17]
      if (data.data) {
        await login({
          email: data.data.email,
          password // or use tokens directly if your AuthContext supports it
        }).catch(() => {
          // if login fails due to different flow, just redirect to login
          navigate("/login");
        });
      } else {
        navigate("/login");
      }

      // Clear fields
      setFullName("");
      setPhoneNumber("");
      setOtp("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
      setTermsAccepted(false);
      setOtpSent(false);
    } catch (err) {
      setMessage(err.message || "Registration failed.");
      setIsError(true);
    } finally {
      setRegistering(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-b from-green-200 via-white to-green-100 p-4">
      <div className="w-full max-w-[1100px] bg-white/70 backdrop-blur-md border border-green-100 rounded-3xl shadow-2xl">
        <div className="flex flex-col md:flex-row overflow-hidden rounded-xl">
          {/* LEFT SIDE */}
          <div className="md:w-1/2 bg-linear-to-b from-[#55af64] to-[#3EBB52] p-8 md:p-12 text-white flex flex-col justify-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <img src={pic1} alt="" className="w-8 h-8" />
              </div>
              <span className="text-xl md:text-3xl font-bold tracking-wider">
                TERRA
              </span>
            </div>

            <h1 className="text-2xl md:text-4xl font-bold leading-tight">
              Join the <br /> Terra Family
            </h1>

            <p className="text-sm md:text-base text-white/90 max-w-sm">
              Create an account to explore pets, plants, and aquatic life.
            </p>

            <div className="mt-2">
              <img src={pic2} className="rounded-2xl w-full max-w-[220px]" />
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="md:w-1/2 bg-white p-6 md:p-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
              Create Account
            </h2>

            <form className="flex flex-col gap-4" onSubmit={handleCreateAccount}>
              <input
                type="text"
                placeholder="Enter Your Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full border border-green-200 rounded-full px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-200"
              />

              {/* Phone number for OTP */}
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Phone (with country code, e.g. +919876543210)"
                  value={phoneNumber}
                  onChange={handlePhoneChange}
                  className="flex-1 border border-green-200 rounded-full px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-200"
                />
                <button
                  type="button"
                  onClick={handleSendOtp}
                  disabled={sendingOtp}
                  className="px-4 py-2 rounded-full bg-green-600 text-white text-sm font-semibold hover:bg-green-700 disabled:opacity-50"
                >
                  {sendingOtp ? "Sending..." : otpSent ? "Resend OTP" : "Send OTP"}
                </button>
              </div>

              {/* OTP input */}
              {otpSent && (
                <input
                  type="text"
                  placeholder="Enter OTP"
                  value={otp}
                  onChange={(e) =>
                    setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                  }
                  className="w-full border border-green-200 rounded-full px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-200"
                />
              )}

              <input
                type="email"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-green-200 rounded-full px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-200"
              />

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border border-green-200 rounded-full px-4 py-3 pr-12"
                />
                <span
                  className="absolute right-4 top-3 cursor-pointer text-gray-500"
                  onClick={() => setShowPassword((s) => !s)}
                >
                  {showPassword ? <FaRegEyeSlash /> : <MdOutlineRemoveRedEye />}
                </span>
              </div>

              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full border border-green-200 rounded-full px-4 py-3 pr-12"
                />
                <span
                  className="absolute right-4 top-3 cursor-pointer text-gray-500"
                  onClick={() => setShowConfirmPassword((s) => !s)}
                >
                  {showConfirmPassword ? <FaRegEyeSlash /> : <MdOutlineRemoveRedEye />}
                </span>
              </div>

              <label className="flex items-start gap-3 mt-2">
                <input
                  type="checkbox"
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                />
                <span className="text-xs text-gray-600">
                  I agree to the{" "}
                  <a href="#" className="text-[#3EBB52]">
                    Terms
                  </a>{" "}
                  &{" "}
                  <a href="#" className="text-[#3EBB52]">
                    Privacy Policy
                  </a>
                </span>
              </label>

              {message && (
                <p
                  className={`text-sm text-center ${isError ? "text-red-500" : "text-green-600"
                    }`}
                >
                  {message}
                </p>
              )}

              <button
                type="submit"
                disabled={registering}
                className="mt-3 bg-linear-to-r from-[#3EBB52] to-[#5fd176] text-white rounded-full py-3 text-lg font-medium shadow-md disabled:opacity-50"
              >
                {registering ? "Creating account..." : "Create Account"}
              </button>

              <p className="text-sm text-center text-gray-600">
                Already have an account?{" "}
                <Link to="/login" className="text-[#3EBB52] hover:underline">
                  Login
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
