import React, { useState } from "react";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { FaRegEyeSlash } from "react-icons/fa";
import pic1 from "../../public/pic1.png";
import pic2 from "../../public/pic2.png";
// import GenerateOtp from "./GenerateOtp";

const Register = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [termsAccepted, setTermsAccepted] = useState(false);

  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const handleCreateAccount = (e) => {
    e.preventDefault();
    setIsError(false);

    if (!fullName.trim()) {
      setMessage("Please enter your full name.");
      setIsError(true);
      return;
    }
    if (!email.trim()) {
      setMessage("Please enter your email.");
      setIsError(true);
      return;
    }
    if (password.length < 6) {
      setMessage("Password must be at least 6 characters.");
      setIsError(true);
      return;
    }
    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      setIsError(true);
      return;
    }
    if (!termsAccepted) {
      setMessage("Please accept the Terms & Conditions.");
      setIsError(true);
      return;
    }

    setMessage("Account created successfully!");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-b from-green-200 via-white to-green-100 p-4">
      <div className="w-full max-w-[1100px] bg-white/70 backdrop-blur-md border border-green-100 rounded-3xl shadow-2xl">
        <div className="flex flex-col md:flex-row overflow-hidden rounded-xl">
          
          {/* LEFT SIDE (unchanged) */}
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

              {/* Full Name */}
              <input
                type="text"
                placeholder="Enter Your Full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full border border-green-200 rounded-full px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-200"
              />

              {/* Email */}
              <input
                type="email"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-green-200 rounded-full px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-200"
              />

              {/* Password */}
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

              {/* Confirm Password */}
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

              {/* Terms */}
              <label className="flex items-start gap-3 mt-2">
                <input
                  type="checkbox"
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                />
                <span className="text-xs text-gray-600">
                   I agree to the <a href="" className="text-[#3EBB52]">Terms</a> &{" "} 
                  <a href="" className="text-[#3EBB52]">Privacy Policy</a>
                </span>
              </label>

              {/* Message */}
              {message && (
                <p className={`text-sm text-center ${isError ? "text-red-500" : "text-green-600"}`}>
                  {message}
                </p>
              )}

              {/* Submit */}
              <button className="mt-3 bg-linear-to-r from-[#3EBB52] to-[#5fd176] text-white rounded-full py-3 text-lg font-medium shadow-md">
                Create Account
              </button>

              <p className="text-sm text-center text-gray-600">
                Already have an account?{" "}
                <a className="text-[#3EBB52] hover:underline" href="#">
                  Login
                </a>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
