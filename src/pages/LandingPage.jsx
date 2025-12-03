import React from 'react';
import landing_bg from '../assets/Langing_Bg_img.jpg';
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
import { useNavigate } from 'react-router-dom';

import FeaturedProducts from '../components/FeaturedProducts';

const LandingPage = () => {
    const navigate = useNavigate();

    const handlePetClick = (category) => {
        navigate(`/products?category=${category}`);
    };

    return (
        <>
            <section className="w-full min-h-screen">

                {/* Navbarrr */}
                {/* <div className="sticky top-0 z-50 bg-white bg-opacity-80 backdrop-blur-md shadow-sm">
                    <UserNavbar />
                </div> */}

                {/* White gap after navbar */}
                <div className="mt-24"></div>

                {/* Carousel Section */}
                <section
                    className="w-[95%] px-4 py-5 transition-all mx-auto"
                    style={{ backgroundImage: `url(${landing_bg})` }}
                >
                    <div
                        className="
                            w-full 
                            max-w-[1200px] 
                            mx-auto 
                            h-[55vh] 
                            md:h-[65vh] 
                            lg:h-[70vh]
                            px-2
                        "
                    >
                        <Carousel />
                    </div>
                </section>

                {/* Explore by Pets */}
                <section className="px-6 py-5">
                    <h1 className="text-3xl font-bold mb-7 pl-5 sm:pl-20">Explore by Pets</h1>

                    <div className="flex justify-evenly flex-wrap gap-6">
                        <div className="text-center cursor-pointer hover:text-green-500 " onClick={() => handlePetClick('PETS')}>
                            <img className="w-28 sm:w-36" src={r_dog} alt="dog" />
                            <h1 className="text-[18px] font-bold">Dog</h1>
                        </div>

                        <div className="text-center cursor-pointer hover:text-green-500" onClick={() => handlePetClick('PETS')}>
                            <img className="w-28 sm:w-36" src={r_cat} alt="cat" />
                            <h1 className="text-[18px] font-bold">Cat</h1>
                        </div>

                        <div className="text-center cursor-pointer hover:text-green-500" onClick={() => handlePetClick('PETS')}>
                            <img className="w-28 sm:w-36" src={r_pet} alt="small pet" />
                            <h1 className="text-[18px] font-bold">Small pet</h1>
                        </div>

                        <div className="text-center cursor-pointer hover:text-green-500" onClick={() => handlePetClick('AQUATIC')}>
                            <img className="w-28 sm:w-36" src={r_fish} alt="fish" />
                            <h1 className="text-[18px] font-bold">Fish</h1>
                        </div>

                        <div className="text-center cursor-pointer hover:text-green-500" onClick={() => handlePetClick('PETS')}>
                            <img className="w-28 sm:w-36" src={r_bird} alt="bird" />
                            <h1 className="text-[18px] font-bold">Bird</h1>
                        </div>

                        <div className="text-center cursor-pointer hover:text-green-500" onClick={() => handlePetClick('PETS')}>
                            <img className="w-28 sm:w-36" src={r_accessories} alt="accessories" />
                            <h1 className="text-[18px] font-bold">Accessories</h1>
                        </div>

                        {/* <div className="text-center cursor-pointer hover:text-green-500">
                            <img className="w-28 sm:w-36" src={r_retile} alt="reptile" />
                            <h1 className="text-[18px] font-bold">Reptile</h1>
                        </div> */}
                    </div>
                </section>

                {/* Popular Products */}
                <section className="px-6 py-5">
                    <h1 className="text-3xl font-bold mb-7 pl-5 sm:pl-20">Popular Products</h1>
                    <FeaturedProducts/>
                </section>

                <br /><br /><br /><br /><br />
            </section>
        </>
    );
};

export default LandingPage;
