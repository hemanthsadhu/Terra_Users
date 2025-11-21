import React from 'react'
import TerraNavbar from '../modules/UserNavbar'
import pleaseLoginImage from '/pleaseLoginImage.png'
import { FaArrowLeftLong } from "react-icons/fa6";
import { Link } from 'react-router-dom';

// Responsive WishlistNoLogin component
// - Uses Tailwind CSS responsive utility classes (sm:, md:, lg:)
// - Improves layout, spacing, accessibility, and button behavior on mobile
// - Includes notes & step-by-step checklist below the component

export default function WishlistNoLogin() {
    return (
        <div className="min-h-screen bg-white">
            {/* <TerraNavbar /> */}

            {/* Back button row: adjust padding for small screens */}
            <div className="px-4 pt-6 sm:px-6 md:px-8">
                <button
                    aria-label="Go back"
                    className="inline-flex items-center gap-2 text-2xl p-2 rounded-md hover:bg-gray-100 active:scale-95 transition"
                >
                    <FaArrowLeftLong />
                    <span className="sr-only">Back</span>
                </button>
            </div>

            {/* Main content container: center, controlled max width, responsive padding */}
            <main className="flex flex-col items-center gap-4 px-6 py-8 sm:py-10 lg:py-12 max-w-3xl mx-auto text-center">
                <h1 className="text-2xl sm:text-3xl font-bold mt-2">Please login to view your wishlist</h1>

                {/* Responsive image: small screens use smaller width, bigger on tablets/desktops */}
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

                {/* Buttons: stack vertically on very small screens, horizontal on sm+ */}
                <div className="w-full max-w-xs sm:max-w-md">
                    <div className="mt-4 flex flex-col sm:flex-row gap-3 sm:gap-6 justify-center">
                        <Link to ="/" 
                        className="w-full sm:w-auto px-4 py-2 rounded-md bg-green-400 text-white font-medium hover:bg-green-600 active:scale-95 transition"
                            aria-label="Login">
                            Login
                        </Link>

                        <button
                            className="w-full sm:w-auto px-4 py-2 rounded-md border border-green-300 text-emerald-800 font-medium hover:bg-gray-50 active:scale-95 transition"
                            aria-label="Sign up"
                        >
                            Sign up
                        </button>
                    </div>
                </div>
            </main>
        </div>
    )
}