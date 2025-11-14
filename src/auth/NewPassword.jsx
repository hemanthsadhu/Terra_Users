import React, { useState } from "react";
import { FaArrowLeft } from "react-icons/fa";

const NewPassword = () => {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("");

    if (password.length < 8) {
      setMessage("Password must be at least 8 characters long.");
      setIsError(true);
      return;
    }

    if (!/[A-Z]/.test(password)) {
      setMessage("Password must contain at least one uppercase letter.");
      setIsError(true);
      return;
    }

    if (!/[0-9]/.test(password)) {
      setMessage("Password must contain at least one number.");
      setIsError(true);
      return;
    }

    if (password !== confirm) {
      setMessage("Passwords do not match.");
      setIsError(true);
      return;
    }

    setMessage("✅ Password successfully set!");
    setIsError(false);
    setPassword("");
    setConfirm("");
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

        <h1 className="text-2xl font-bold mb-6 mt-4 text-gray-800 text-center tracking-wide">
          Create New Password
        </h1>
        <p className="text-gray-500 text-sm mb-8 text-center max-w-xs">
          Please create a strong password that meets the following requirements.
        </p>

        <form
          onSubmit={handleSubmit}
          className="w-full flex flex-col items-center"
        >
          <div className="w-full mb-5">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Enter New Password
            </label>
            <input
              type="password"
              placeholder="At least 8 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-300 rounded-full px-4 py-3 text-sm focus:outline-none focus:ring-4 focus:ring-green-200 focus:border-green-500 transition"
            />
            <p className="text-xs text-gray-500 mt-2 text-center">
              Password should be{" "}
              <span className="text-green-700 font-medium">
                at least 8 characters
              </span>
              , include{" "}
              <span className="text-green-700 font-medium">
                one uppercase letter
              </span>
              , and{" "}
              <span className="text-green-700 font-medium">one number</span>.
            </p>
          </div>

          <div className="w-full mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Confirm Password
            </label>
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className="w-full border border-gray-300 rounded-full px-4 py-3 text-sm focus:outline-none focus:ring-4 focus:ring-green-200 focus:border-green-500 transition"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#3EBB52] text-white rounded-full py-3 font-semibold text-lg shadow-md hover:bg-[#34a748] hover:shadow-lg active:scale-95 transition-all duration-200"
          >
            Send
          </button>

          {message && (
            <p
              className={`mt-3 text-sm font-medium text-center ${
                isError ? "text-red-600" : "text-green-600"
              }`}
            >
              {message}
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default NewPassword;
