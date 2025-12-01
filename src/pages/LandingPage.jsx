// import React from 'react';
// import landing_bg from '../assets/Langing_Bg_img.jpg';
// // ❌ REMOVE: import NavBar from './NavBar';

// import CatGenImg from '../assets/CatGenImg.png';
// import DogGenImg from '../assets/DogGenImg.png';
// import FeaturedProducts from '../components/FeaturedProducts'; // ✅ NEW
// import Carousel from './Carousel';

// import r_dog from '../assets/R_Dog.png';
// import r_accessories from '../assets/R_accessories.jpg';
// import r_bird from '../assets/R_bird.png';
// import r_cat from '../assets/R_Cat.png';
// import r_fish from '../assets/R_Fish.png';
// import r_retile from '../assets/R_retile.png';
// import r_pet from '../assets/R_pet.png';
// import { useNavigate } from 'react-router-dom';

// const LandingPage = () => {
//     const navigate = useNavigate();

//     const handlePetClick = (category) => {
//         navigate(`/products?category=${category}`);
//     };

//     return (
//         <>
//             <section className='w-full h-screen'>
//                 <div style={{ backgroundImage: `url(${landing_bg})` }}>
//                     <div className='flex h-25 lg:justify-evenly justify-between'>
//                         <img className='h-30 relative z-10 -bottom-1' src={DogGenImg} alt="dog" />
//                         <img className='h-30 relative z-10 bottom-0.5 lg:-right-70' src={CatGenImg} alt="cat" />
//                     </div>
//                     {/* ❌ REMOVED: <NavBar /> - Already in MainLayout */}
//                 </div>

//                 <section className='w-full h-screen px-4 py-5 overflow-hidden transition-all' 
//                          style={{ backgroundImage: `url(${landing_bg})` }}>
//                     <Carousel />
//                 </section>

//                 {/* Explore by Pets */}
//                 <section className='px-6 py-5'>
//                     <h1 className='text-3xl font-bold mb-7 pl-20'>Explore by Pets</h1>
//                     <div className='flex justify-evenly flex-wrap'>
//                         <div className='text-center cursor-pointer hover:text-green-500' 
//                              onClick={() => handlePetClick('PETS')}>
//                             <img className='w-35' src={r_dog} alt="dog" />
//                             <h1 className='text-[19px] font-bold'>Dog</h1>
//                         </div>
//                         <div className='text-center cursor-pointer hover:text-green-500'
//                              onClick={() => handlePetClick('PETS')}>
//                             <img className='w-35' src={r_cat} alt="cat" />
//                             <h1 className='text-[19px] font-bold'>Cat</h1>
//                         </div>
//                         <div className='text-center cursor-pointer hover:text-green-500'
//                              onClick={() => handlePetClick('PETS')}>
//                             <img className='w-35' src={r_pet} alt="small pet" />
//                             <h1 className='text-[19px] font-bold'>Small pet</h1>
//                         </div>
//                         <div className='text-center cursor-pointer hover:text-green-500'
//                              onClick={() => handlePetClick('AQUATIC')}>
//                             <img className='w-35' src={r_fish} alt="fish" />
//                             <h1 className='text-[19px] font-bold'>Fish</h1>
//                         </div>
//                         <div className='text-center cursor-pointer hover:text-green-500'
//                              onClick={() => handlePetClick('PETS')}>
//                             <img className='w-35' src={r_bird} alt="bird" />
//                             <h1 className='text-[19px] font-bold'>Bird</h1>
//                         </div>
//                         <div className='text-center cursor-pointer hover:text-green-500'
//                              onClick={() => handlePetClick('PETS')}>
//                             <img className='w-35' src={r_accessories} alt="accessories" />
//                             <h1 className='text-[19px] font-bold'>Accessories</h1>
//                         </div>
//                         <div className='text-center cursor-pointer hover:text-green-500'
//                              onClick={() => handlePetClick('PETS')}>
//                             <img className='w-35' src={r_retile} alt="reptile" />
//                             <h1 className='text-[19px] font-bold'>Reptile</h1>
//                         </div>
//                     </div>
//                 </section>

//                 {/* Popular Products */}
//                 <section className='px-6 py-5'>
//                     <h1 className='text-3xl font-bold mb-7 pl-20'>Popular Products</h1>
//                     <FeaturedProducts /> {/* ✅ CHANGED: Use FeaturedProducts */}
//                 </section>
//                 <br /><br /><br /><br /><br />
//             </section>
//         </>
//     );
// };

// export default LandingPage;
import React from 'react';
import landing_bg from '../assets/Langing_Bg_img.jpg';
import CatGenImg from '../assets/CatGenImg.png';
import DogGenImg from '../assets/DogGenImg.png';
import FeaturedProducts from '../components/FeaturedProducts'; 
import Carousel from './Carousel';

import r_dog from '../assets/R_Dog.png';
import r_accessories from '../assets/R_accessories.jpg';
import r_bird from '../assets/R_bird.png';
import r_cat from '../assets/R_Cat.png';
import r_fish from '../assets/R_Fish.png';
import r_retile from '../assets/R_retile.png';
import r_pet from '../assets/R_pet.png';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
    const navigate = useNavigate();

    const handlePetClick = (category) => {
        navigate(`/products?category=${category}`);
    };

    return (
        // 1. CHANGED: Removed 'h-screen', added 'flex flex-col' so it grows with content
        <div className='w-full flex flex-col'>
            
            {/* Hero Section */}
            <div style={{ backgroundImage: `url(${landing_bg})`, backgroundSize: 'cover' }}>
                <div className='flex h-25 lg:justify-evenly justify-between'>
                    <img className='h-30 relative z-10 -bottom-1' src={DogGenImg} alt="dog" />
                    <img className='h-30 relative z-10 bottom-0.5 lg:-right-70' src={CatGenImg} alt="cat" />
                </div>
            </div>

            {/* Carousel Section */}
            {/* 2. CHANGED: Removed 'h-screen', changed to 'h-auto' or specific height */}
            <section className='w-full h-auto min-h-[500px] px-4 py-5 overflow-hidden transition-all' 
                     style={{ backgroundImage: `url(${landing_bg})`, backgroundSize: 'cover' }}>
                <Carousel />
            </section>

            {/* Explore by Pets */}
            <section className='px-6 py-12'> {/* Increased py for spacing */}
                <h1 className='text-3xl font-bold mb-7 pl-4 lg:pl-20'>Explore by Pets</h1>
                <div className='flex justify-evenly flex-wrap gap-8'> {/* Added gap */}
                    <div className='text-center cursor-pointer hover:text-green-500' onClick={() => handlePetClick('PETS')}>
                        <img className='w-35' src={r_dog} alt="dog" />
                        <h1 className='text-[19px] font-bold'>Dog</h1>
                    </div>
                    <div className='text-center cursor-pointer hover:text-green-500' onClick={() => handlePetClick('PETS')}>
                        <img className='w-35' src={r_cat} alt="cat" />
                        <h1 className='text-[19px] font-bold'>Cat</h1>
                    </div>
                    <div className='text-center cursor-pointer hover:text-green-500' onClick={() => handlePetClick('PETS')}>
                        <img className='w-35' src={r_pet} alt="small pet" />
                        <h1 className='text-[19px] font-bold'>Small pet</h1>
                    </div>
                    <div className='text-center cursor-pointer hover:text-green-500' onClick={() => handlePetClick('AQUATIC')}>
                        <img className='w-35' src={r_fish} alt="fish" />
                        <h1 className='text-[19px] font-bold'>Fish</h1>
                    </div>
                    <div className='text-center cursor-pointer hover:text-green-500' onClick={() => handlePetClick('PETS')}>
                        <img className='w-35' src={r_bird} alt="bird" />
                        <h1 className='text-[19px] font-bold'>Bird</h1>
                    </div>
                    <div className='text-center cursor-pointer hover:text-green-500' onClick={() => handlePetClick('PETS')}>
                        <img className='w-35' src={r_accessories} alt="accessories" />
                        <h1 className='text-[19px] font-bold'>Accessories</h1>
                    </div>
                    <div className='text-center cursor-pointer hover:text-green-500' onClick={() => handlePetClick('PETS')}>
                        <img className='w-35' src={r_retile} alt="reptile" />
                        <h1 className='text-[19px] font-bold'>Reptile</h1>
                    </div>
                </div>
            </section>

            {/* Popular Products */}
            <section className='px-6 py-12 mb-10'> {/* Added margin bottom */}
                <h1 className='text-3xl font-bold mb-7 pl-4 lg:pl-20'>Popular Products</h1>
                <FeaturedProducts />
            </section>

            {/* 3. CHANGED: Removed manual <br> tags. Margin bottom on section handles spacing. */}
        </div>
    );
};

export default LandingPage;