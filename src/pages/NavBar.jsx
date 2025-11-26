import React, { useState } from 'react';
import Terra_logo from '../assets/Terra_Logo.png';
import { HiOutlineSearch } from "react-icons/hi";
import { MdFavoriteBorder } from "react-icons/md";
import { FiUsers } from "react-icons/fi";
import { SlHandbag } from "react-icons/sl";
import { IoIosMenu } from "react-icons/io";
import { FaAngleDown } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';

const NavBar = () => {
    let [menu, setMenu] = useState(false);
    let navigate = useNavigate();
    let [user,setUser] = useState();
    let handleMenu = () => {
        menu ? setMenu(false) : setMenu(true);
    }

    let handleUserIcon = ()=>{
        user!=null?navigate('/usersdashboard'):navigate("/login")
    }


    return (
        <>
            <section onClick={() => { menu == true ? setMenu(false) : "" }}>
                <nav className='bg-white h-20 flex items-center justify-between px-10'>
                    {/* Logo */}
                    <Link to='/' className='flex gap-2 items-center'>
                        <img src={Terra_logo} className='h-12 z-20' alt="" />
                        <h1 className='text-2xl font-bold z-20'>TERRA</h1>
                    </Link>
                    {/* Navigation Links */}
                    <div>
                        <ul className='hidden z-20 md:hidden lg:flex gap-10'>
                            <li className='cursor-pointer hover:underline transition-all flex items-center gap-1'>Pets <FaAngleDown /></li>
                            <li className='cursor-pointer hover:underline transition-all flex items-center gap-1'>Plants <FaAngleDown /></li>
                            <li className='cursor-pointer hover:underline transition-all flex items-center gap-1'>Aquatic <FaAngleDown /></li>
                            <li className='cursor-pointer hover:underline transition-all flex items-center gap-1'>Service <FaAngleDown /></li>
                        </ul>
                    </div>
                    {/* Search Input */}
                    <div className='relative z-20 hidden sm:block'>
                        <input className='w-90 rounded-full px-5 focus:outline-0 focus:ring-1 py-2 bg-[#C7D1C7] text-green-500 ' type="text" name='search' placeholder='Search.' />
                        <HiOutlineSearch className='text-[#34C759] absolute right-6 top-3.5 ' />
                    </div>

                    {/* Profile, cart favourite icons */}
                    <div className='hidden md:hidden lg:flex gap-7'>
                        <MdFavoriteBorder className='text-2xl text-[#34C759] cursor-pointer' />
                        <FiUsers className='text-2xl text-[#34C759] cursor-pointer' onClick={handleUserIcon} />
                        <SlHandbag className='text-2xl text-[#34C759] cursor-pointer' />
                    </div>
                    <div className='lg:hidden sm:hidden md:flex'>
                        <IoIosMenu className='text-2xl text-[#34C759] cursor-pointer ' onClick={handleMenu} />
                    </div>
                </nav>
                <div className='relative z-50'>
                    {
                        menu ? <><div className='absolute z-30 bg-white top-0 right-0 w-[50%] '>
                            <div>
                                <div className='relative md:hidden'>
                                    <input className='rounded-full px-5 focus:outline-0 focus:ring-1 py-2 bg-[#C7D1C7] text-green-500 ' type="text" name='search' placeholder='Search.' />
                                    <HiOutlineSearch className='text-[#34C759] absolute right-6 top-3.5 ' />
                                </div>
                                <ul className=''>
                                    <li className='cursor-pointer transition-all px-3 py-3 m-2 hover:bg-[#C7D1C7] rounded '>Pets</li>
                                    <li className='cursor-pointer transition-all px-3 py-3 m-2 hover:bg-[#C7D1C7] rounded '>Plants</li>
                                    <li className='cursor-pointer transition-all px-3 py-3 m-2 hover:bg-[#C7D1C7] rounded '>Aquatic</li>
                                    <li className='cursor-pointer transition-all px-3 py-3 m-2 hover:bg-[#C7D1C7] rounded '>Service</li>
                                    <li className='px-3 py-3 m-2 flex gap-5 hover:bg-[#C7D1C7] rounded text-[#34C759] '><MdFavoriteBorder className='text-2xl text-[#34C759] cursor-pointer' /> Favourite</li>
                                    <li className='px-3 py-3 m-2 flex gap-5 hover:bg-[#C7D1C7] rounded text-[#34C759] '><FiUsers className='text-2xl text-[#34C759] cursor-pointer' /> Users</li>
                                    <li className='px-3 py-3 m-2 flex gap-5 hover:bg-[#C7D1C7] rounded text-[#34C759] '><SlHandbag className='text-2xl text-[#34C759] cursor-pointer' /> Cart</li>
                                </ul    >
                            </div>
                        </div></> : <></>
                    }
                </div>
            </section>
        </>
    )
}

export default NavBar
