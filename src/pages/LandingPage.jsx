import React, { useState } from 'react';
import landing_bg from '../assets/Langing_Bg_img.jpg';
import NavBar from './NavBar';

import UserNavbar from '../modules/UserNavbar';
import CatGenImg from '../assets/CatGenImg.png';
import DogGenImg from '../assets/DogGenImg.png';
import ProductList from './ProductList';
import Carousel from './Carousel';

import r_dog from '../assets/R_Dog.png';
import r_accessories from '../assets/R_accessories.jpg';
import r_bird from '../assets/R_bird.png';
import r_cat from '../assets/R_Cat.png';
import r_fish from '../assets/R_Fish.png';
import r_retile from '../assets/R_retile.png';
import r_pet from '../assets/R_pet.png';


const LandingPage = () => {


    return (
        <>
            <section className='w-full h-screen ' >
                <div className='' style={{ backgroundImage: `url(${landing_bg})` }}>
                    <div className='flex h-25 lg:justify-evenly justify-between'>
                        <img className='h-30 relative z-10 -bottom-1 ' src={DogGenImg} alt="dog" />
                        <img className='h-30 relative z-10 bottom-0.5 lg:-right-70 ' src={CatGenImg} alt="cat" />
                    </div>
                    <div className='sticky top-1'>
                        <NavBar />
                        {/* <UserNavbar/> */}
                    </div>
                </div>

                <section className='w-full h-screen px-4 py-5 overflow-hidden transition-all' style={{ backgroundImage: `url(${landing_bg})` }} onClick={() => { menu == true ? setMenu(false) : "" }}>
                    <Carousel />
                </section>
                {/* Explore by Pets */}
                <section className='px-6 py-5'>
                    <h1 className='text-3xl font-bold mb-7 pl-20'>Explore by Pets</h1>
                    <div className='flex justify-evenly flex-wrap'>
                        <div className='text-center cursor-pointer hover:text-green-500'>
                            <img className='w-35' src={r_dog} alt="dog" />
                            <h1 className='text-[19px] font-bold'>Dog</h1>
                        </div>
                        <div className='text-center cursor-pointer hover:text-green-500'>
                            <img className='w-35' src={r_cat} alt="cat" />
                            <h1 className='text-[19px] font-bold'>Cat</h1>
                        </div>
                        <div className='text-center cursor-pointer hover:text-green-500'>
                            <img className='w-35' src={r_pet} alt="small pet" />
                            <h1 className='text-[19px] font-bold'>Small pet</h1>
                        </div>
                        <div className='text-center cursor-pointer hover:text-green-500'>
                            <img className='w-35' src={r_fish} alt="fish" />
                            <h1 className='text-[19px] font-bold'>Fish</h1>
                        </div>
                        <div className='text-center cursor-pointer hover:text-green-500'>
                            <img className='w-35' src={r_bird} alt="bird" />
                            <h1 className='text-[19px] font-bold'>Bird</h1>
                        </div>
                        <div className='text-center cursor-pointer hover:text-green-500'>
                            <img className='w-35' src={r_accessories} alt="accessories" />
                            <h1 className='text-[19px] font-bold'>Accessories</h1>
                        </div>
                        <div className='text-center cursor-pointer hover:text-green-500'>
                            <img className='w-35' src={r_retile} alt="reptile" />
                            <h1 className='text-[19px] font-bold'>Reptile</h1>
                        </div>
                    </div>
                </section>
                {/* Papular cards */}
                <section className='px-6 py-5'>
                    <h1 className='text-3xl font-bold mb-7 pl-20'>Popular Products</h1>
                    <ProductList />
                </section>
                <br /><br /><br /><br /><br />
            </section>
        </>
    )
}

export default LandingPage
