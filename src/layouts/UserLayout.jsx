import React from 'react'
import {
  FaHome,
  FaShoppingCart,
  FaLeaf,
  FaCalendarAlt,
  FaAddressBook,
  FaCog,
  FaQuestionCircle,
} from "react-icons/fa";
import UserNavbar from '../modules/UserNavbar.jsx';
import { Link, Outlet } from "react-router-dom";

const UserLayout = () => {
    return (
        <div>
            <UserNavbar/>
            <main className='flex'>
                <aside className="bg-green-700 text-white min-w-[220px] p-4 flex flex-col min-h-[700px]">
                    <Link to='/usersdashboard'>
                        <div className="py-3 cursor-pointer rounded-md mb-2 bg-green-800 font-bold w-full text-center flex items-center justify-center gap-2">
                            <FaHome /> Dashboard
                        </div>
                    </Link>
                    <Link to='/usersdashboard/myorders'>
                        <div className="py-3 cursor-pointer rounded-md mb-2 hover:bg-green-800 transition w-full text-center flex items-center gap-2 justify-center">
                            <FaShoppingCart /> My Orders
                        </div>
                    </Link>
                    <Link to='/usersdashboard/myplants'>
                        <div className="py-3 cursor-pointer rounded-md mb-2 hover:bg-green-800 transition w-full text-center flex items-center gap-2 justify-center">
                            <FaLeaf /> My Plants
                        </div>
                    </Link>
                    <Link to='/usersdashboard/mybookings'>
                        <div className="py-3 cursor-pointer rounded-md mb-2 hover:bg-green-800 transition w-full text-center flex items-center gap-2 justify-center">
                            <FaCalendarAlt /> My Bookings
                        </div>
                    </Link>
                    <Link to='/usersdashboard/address'>
                        <div className="py-3 cursor-pointer rounded-md mb-2 hover:bg-green-800 transition w-full text-center flex items-center gap-2 justify-center">
                            <FaAddressBook /> Address Book
                        </div>
                    </Link>
                    <Link to='/usersdashboard/accountsettings'>
                        <div className="py-3 cursor-pointer rounded-md mb-2 hover:bg-green-800 transition w-full text-center flex items-center gap-2 justify-center">
                            <FaCog /> Account Settings
                        </div>
                    </Link>
                </aside>
                <Outlet/>
            </main>
        </div>
    )
}

export default UserLayout
