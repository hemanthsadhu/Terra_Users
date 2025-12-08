import React from 'react'
import TerraNavbar from '../modules/UserNavbar'
import pleaseLoginImage from '/pleaseLoginImage.png'
import { FaArrowLeftLong } from "react-icons/fa6";
import { useNavigate } from 'react-router-dom';

export default function WishlistNoLogin() {

    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-white">
            <TerraNavbar/>

            {/* Back Arrow Button */}
            <div className="px-4 pt-6 sm:px-6 md:px-8">
                <button
                    onClick={() => navigate("/")}
                    aria-label="Go back"
                    className="inline-flex items-center gap-2 text-2xl p-2 rounded-md hover:bg-gray-100 active:scale-95 transition"
                >
                    <FaArrowLeftLong />
                </button>
            </div>

            {/* Main Content */}
            <main className="flex flex-col items-center gap-4 px-6 py-8 sm:py-10 lg:py-12 max-w-3xl mx-auto text-center">

                <h1 className="text-2xl sm:text-3xl font-bold mt-2">
                    Please login to view your wishlist
                </h1>

                <img
                    src={pleaseLoginImage}
                    alt="login to view wishlist"
                    className="mt-6 w-40 sm:w-56 md:w-72 lg:w-80 mx-auto object-contain"
                    width={300}
                    loading="lazy"
                />

                <p className="font-medium text-sm sm:text-base">Your wishlist is empty</p>
                <p className="text-sm sm:text-base text-gray-600 max-w-md">
                    Login or create an account to start saving your favorite things.
                </p>

                {/* Login & Signup Buttons */}
                <div className="w-full max-w-xs sm:max-w-md">
                    <div className="mt-4 flex flex-col sm:flex-row gap-3 sm:gap-6 justify-center">

                        {/* Login Navigate */}
                        <button
                            onClick={() => navigate("/login")}
                            className="w-full sm:w-auto px-4 py-2 rounded-md bg-green-400 text-white font-medium hover:bg-green-600 active:scale-95 transition"
                        >
                            Login
                        </button>

                        {/* Signup Navigate */}
                        <button
                            onClick={() => navigate("/register")}
                            className="w-full sm:w-auto px-4 py-2 rounded-md border border-green-300 text-emerald-800 font-medium hover:bg-gray-50 active:scale-95 transition"
                        >
                            Sign up
                        </button>

                    </div>
                </div>
            </main>

        </div>
    );
}
