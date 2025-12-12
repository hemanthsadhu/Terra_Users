import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FiEye, FiEyeOff } from "react-icons/fi";  
const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false); 
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");
    setIsError(false);

    if (!email || !password) {
      setMessage("Please fill in both fields.");
      setIsError(true);
      return;
    }

    try {
      setLoading(true);
      await login({ email, password });
      
      setMessage("✅ Login successful! Redirecting...");
      setTimeout(() => {
        navigate("/usersdashboard");
      }, 1000);

    } catch (error) {
      setMessage(error.message || "Invalid credentials. Please try again.");
      setIsError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-green-200 via-white to-green-100 p-4">
      <div className="h-auto w-[300px] sm:w-[500px] md:w-[700px] lg:w-[850px] bg-white/70 backdrop-blur-md border border-green-100 rounded-3xl shadow-2xl flex items-center justify-center hover:shadow-green-300 transition-all duration-300 ease-in-out">
        <div className="w-full max-w-5xl bg-white/90 rounded-xl overflow-hidden flex flex-col md:flex-row">
          
          <div className="md:w-1/2 bg-gradient-to-b from-[#55af64] to-[#3EBB52] flex flex-col justify-center px-6 sm:px-10 md:px-14 py-10 text-white relative">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-17 h-17 bg-white/20 rounded-full flex items-center justify-center">
                <img src="/logo.png" alt="Terra Logo" className="w-17 h-17" />
              </div>
              <span className="text-lg sm:text-3xl font-bold ml-3 tracking-wider">TERRA</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold leading-tight mb-4">
              Welcome Back<br />to Terra
            </h1>

            <p className="text-white/90 text-sm sm:text-base max-w-sm leading-relaxed">
              Shop for pets, plants, <br /> and aquatic treasures <br /> all in one place.
            </p>
            
            <div>
              <img className="h-50 ml-15 mt-2 rounded-2xl" src="/dog.png" alt="Pet" />
            </div>
          </div>

          <div className="md:w-1/2 bg-white flex flex-col justify-center px-6 sm:px-8 md:px-12 py-8 sm:py-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">
              Login To Your <br /> Account
            </h2>

            <form className="flex flex-col gap-4" autoComplete="off" onSubmit={handleLogin}>
              <input
                type="text"
                placeholder="Email or Phone Number"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
                className="border border-gray-300 rounded-full px-4 py-3 shadow-sm focus:outline-none focus:ring-4 focus:ring-green-200 focus:border-green-500 transition-all duration-200 disabled:opacity-50"
              />

            
              <div className="relative w-full">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                  className="w-full border border-gray-300 rounded-full px-4 py-3 shadow-sm focus:outline-none focus:ring-4 focus:ring-green-200 focus:border-green-500 transition-all duration-200 disabled:opacity-50 pr-12"
                />

              
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-3 text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? <FiEyeOff size={22} /> : <FiEye size={22} />}
                </button>
              </div>

              <Link 
                to="/forgotpassword" 
                className="text-sm text-[#3EBB52] hover:underline self-start cursor-pointer"
              >
                Forgot Password?
              </Link>

              <button
                type="submit"
                disabled={loading}
                className="mt-2 bg-[#3EBB52] text-white rounded-full py-3 text-lg font-medium shadow-md hover:bg-[#34a748] hover:shadow-lg active:scale-95 transition-all duration-200 disabled:opacity-50 flex justify-center items-center"
              >
                {loading ? (
                  <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : "Login"}
              </button>

              {message && (
                <p className={`mt-3 text-sm font-medium text-center ${isError ? "text-red-600" : "text-green-600"}`}>
                  {message}
                </p>
              )}

              <p className="text-sm text-gray-600 mt-4 text-center md:text-left">
                Don't have an account?{" "}
                <Link to="/register" className="text-[#3EBB52] hover:underline">
                  Sign up
                </Link>
              </p>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Login;
