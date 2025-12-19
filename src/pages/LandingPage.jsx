import React from 'react';
import landing_bg from '../assets/Langing_Bg_img.jpg';
import UserNavbar from '../modules/UserNavbar';
import CatGenImg from '../assets/CatGenImg.png';
import DogGenImg from '../assets/DogGenImg.png';
import Carousel from './Carousel';

import r_dog from '../assets/R_Dog.png';
import r_accessories from '../assets/R_accessories.jpg';
import r_bird from '../assets/R_bird.png';
import r_cat from '../assets/R_Cat.png';
import r_fish from '../assets/R_Fish.png';
// import r_pet from '../assets/R_plant.png';
import r_plant from '../assets/R_plantc.png';

// blogs
import blog1 from '../assets/blogplant.png';
import blog2 from '../assets/blogpet.png';
import blog3 from '../assets/blogAquatic.png';



import { useNavigate } from 'react-router-dom';
import {
  FaTruck,
  FaAward,
  FaSyncAlt,
  FaHeadset,
} from "react-icons/fa";

import FeaturedProducts from '../components/FeaturedProducts';

const blogs = [
  {
    id: 1,
    image: blog1,
    title: "20 Best Indoor Plants for Indian Homes in 2026",
    description:
      "Indoor plants are essential for modern homes. They help purify air, boost oxygen, enhance décor, and improve well-being.",
  },
  {
    id: 2,
    image: blog2,
    title: "Tips for Taking Holiday Photos with Your Pets",
    description:
      "he holiday season is the perfect time to create lasting memories with your furry friends. Whether you’re snapping pictures for a festive greeting card or capturing candid moments, taking holiday photos with your pets can be a fun and rewarding experience. Here are some essential tips to help you get the perfect shot.",
  },
  {
    id: 3,
    image: blog3,
    title: "Welcome to TERRA AQUA Store",
    description:
      "Whether you're a seasoned aquarist or just starting your underwater journey, AQUA Store is your go-to destination for everything aquarium-related. From vibrant exotic fishes like Arowanas and Discus to lush live plants, premium fish food, and stylish tanks — we’ve got it all.",
  },
//   {
//     id: 4,
//     image: blog4,
//     title: "Best Indoor Plants for Winter 2025–2026",
//     description:
//       "Explore hardy, low-maintenance indoor plants that survive cold weather and low light during winter seasons.",
//   },
];

const LandingPage = () => {
    const navigate = useNavigate();

    const handlePetClick = (category) => {
        navigate(`/products?category=${category}`);
    };

    return (
        <>
            <section className="w-full min-h-screen">
                {/* Navbar */}
                {/* <UserNavbar /> */}

                <div className="mt-24"></div>

                {/* Carousel */}
                <section
                    className="w-[95%] px-4 py-5 transition-all mx-auto"
                    style={{ backgroundImage: `url(${landing_bg})` }}
                >
                    <div className=" w-full max-w-[1200px] mx-auto px-2 h-[420px] sm:h-[480px]  md:h-[460px] lg:h-[70vh]">
                        <Carousel />
                    </div>
                </section>

                {/* Explore by Pets */}
                <section className="px-6 py-5">
                    <h1 className="text-3xl font-bold mb-7 pl-5 sm:pl-20">Explore by categories</h1>

                    <div className="flex justify-evenly flex-wrap gap-6">
                        <div className="text-center cursor-pointer hover:text-green-500" onClick={() => handlePetClick('PETS')}>
                            <img className="w-28 sm:w-36" src={r_dog} alt="dog" />
                            <h1 className="text-[18px] font-bold">Dog</h1>
                        </div>
                        <div className="text-center cursor-pointer hover:text-green-500" onClick={() => handlePetClick('PETS')}>
                            <img className="w-28 sm:w-36" src={r_cat} alt="cat" />
                            <h1 className="text-[18px] font-bold">Cat</h1>
                        </div>
                        <div className="text-center cursor-pointer hover:text-green-500" onClick={() => handlePetClick('PLANTS')}>
                            <img className="w-28 sm:w-36 rounded-4xl" src={r_plant} alt="small pet" />
                            <h1 className="text-[18px] font-bold">Plants</h1>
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
                    </div>
                </section>

                {/* Featured Products with Pagination */}
                <section className="px-6 py-5">
                    <h1 className="text-3xl font-bold mb-7 pl-5 sm:pl-20">Products</h1>
                    <FeaturedProducts productsPerPage={8} />
                </section>



                {/* Blog Posts (INLINE) */}
      <section className="bg-[#f7f6ee] px-6 py-5 ">
        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-3xl md:text-4xl font-semibold text-center mb-14">
            Learn & Grow With Terra
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {blogs.map((blog) => (
              <div
                key={blog.id}
                className="bg-[#fdf9f6] rounded-2xl overflow-hidden shadow-sm flex flex-col hover:-translate-y-2 transition"
              >
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="h-52 w-full object-cover"
                  loading="lazy"
                />

                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-medium mb-4">
                    {blog.title}
                  </h3>
                  <p className="text-gray-700 text-sm flex-grow">
                    {blog.description}
                  </p>
                  <span className="mt-4 text-green-600 font-medium text-sm">
                    Read More →
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

                {/* what makes us different cards */}
               <section className="px-6 py-5">
                    <div className="max-w-7xl mx-auto px-6">
        
                {/* Heading */}
                   <h2 className="text-3xl md:text-4xl font-semibold text-center mb-12">
                            What Makes Us Different?
                      </h2>

                {/* Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          
                 {/* Card 1 */}
                <div className="bg-[#fdf9f6] rounded-2xl p-8 text-center shadow-sm">
                    <FaTruck className="text-4xl mx-auto mb-6" />
                <h3 className="text-xl font-medium mb-3">
                 Secure Shipping
                </h3>
                    <p className="text-gray-700 leading-relaxed">
                        Diligent care taken to deliver healthy plants
                    </p>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-[#fdf9f6] rounded-2xl p-8 text-center shadow-sm">
                        <FaAward className="text-4xl mx-auto mb-6" />
                        <h3 className="text-xl font-medium mb-3">
                            Quality Products
                        </h3>
                        <p className="text-gray-700 leading-relaxed">
                        We ensure the product quality that is our main goal
                        </p>
                    </div>

                    {/* Card 3 */}
                    <div className="bg-[#fdf9f6] rounded-2xl p-8 text-center shadow-sm">
                        <FaSyncAlt className="text-4xl mx-auto mb-6" />
                        <h3 className="text-xl font-medium mb-3">
                        All in one
                        </h3>
                    <p className="text-gray-700 leading-relaxed">
                    All gardening products in a single place
                    </p>
                </div>

                {/* Card 4 */}
                    <div className="bg-[#fdf9f6] rounded-2xl p-8 text-center shadow-sm">
                        <FaHeadset className="text-4xl mx-auto mb-6" />
                        <h3 className="text-xl font-medium mb-3">
                        Online Support
                        </h3>
                        <p className="text-gray-700 leading-relaxed">
                        We ensure the product quality that you can trust easily
                        </p>
                    </div>

                    </div>
                </div>
                </section>

                     {/* About us */}
                 <section className="bg-[#fffdf7] px-6 py-5">
                    <div className="max-w-5xl mx-auto px-6 text-center">
                        
                        {/* Heading */}
                        <h2 className="text-3xl md:text-4xl font-semibold text-[#0b4f3f] mb-8">
                        About Terra
                        </h2>

                        {/* Description */}
                        <p className="text-gray-800 text-lg leading-relaxed">
                        Terra is your trusted all-in-one destination for{" "}
                        <span className="text-[#0b4f3f] font-medium">
                            pets, plants, and lifestyle essentials
                        </span>
                        , designed to bring nature and companionship closer to your home.
                        From healthy pets and vibrant plants to aquatic life and premium
                        accessories, Terra offers a carefully curated range of products
                        delivered safely to your doorstep.
                        <br />
                        <br />
                        We believe every home deserves life, warmth, and care. That’s why we
                        focus on{" "}
                        <span className="text-[#0b4f3f] font-medium">
                            quality products, secure shipping, and reliable customer support
                        </span>{" "}
                        to ensure a smooth and joyful experience for every customer. Whether
                        you’re nurturing your first plant, caring for a beloved pet, or
                        setting up a thriving aquarium, Terra provides everything you need
                        under one roof.
                        <br />
                        <br />
                        With a commitment to{" "}
                        <span className="text-[#0b4f3f] font-medium">
                            quality, convenience, and customer trust
                        </span>
                        , Terra makes it easy for beginners and experienced enthusiasts alike
                        to explore, grow, and care with confidence. Start your journey with
                        Terra — where nature, care, and companionship come together.
                        </p>

                    </div>
                    </section>


                <br />
            </section>
        </>
    );
};

export default LandingPage;
