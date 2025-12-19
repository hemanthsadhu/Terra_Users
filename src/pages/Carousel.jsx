import React, { useState, useEffect } from "react";
import plants from '../assets/plants.jpg';
import pet from '../assets/pets.png';
import dogPet_1 from '../assets/dogPet_1.jpg';
import aquatic from '../assets/aquatic_img.jpg';
import growon from '../assets/Grow-on-Your-Windowsill.webp';
import { RiLogoutCircleLine } from "react-icons/ri";

const Carousel = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [progress, setProgress] = useState([0, 0, 0, 0, 0]);

    const images = [
        {
            src: pet,
            content: "Puppy Paradise: Find the Perfect Companion for Your Home",
            subcontent: "Shop now for adorable puppies and everything they need to thrive!"
        },
        {
            src: dogPet_1,
            content: "Kitten Kingdom: Bring Home a Bundle of Joy",
            subcontent: "Shop now for playful kittens and all their essentials!"
        },
        {
            src: aquatic,
            content: "Dive Into Tranquility: Create Your Dream Aquarium",
            subcontent: "Shop now for aquariums and everything you need to set the scene."
        },
        {
            src: plants,
            content: "Blooming Beauties: A Garden of Colorful Flowers Awaits",
            subcontent: "Explore a vibrant selection of flowers and garden accessories to brighten up your outdoor space."
        },
        {
            src: growon,
            content: "Greens That Grow: Transform Your Space with Plants",
            subcontent: "Shop now for a wide variety of plants to freshen up your home and improve your air quality."
        }
    ];

    useEffect(() => {
        // Track progress for each bar (filling one at a time)
        const progressInterval = setInterval(() => {
            setProgress((prevProgress) => {
                const updatedProgress = [...prevProgress];
                updatedProgress[currentIndex] = Math.min(updatedProgress[currentIndex] + 1, 100);
                return updatedProgress;
            });
        }, 50);

        // Change the index every 5 seconds
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
        }, 5000);

        return () => {
            clearInterval(progressInterval);
            clearInterval(interval);
        };
    }, [currentIndex]);

    return (
       <div className="relative w-full h-full z-10">
      <div className="w-full h-full overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-in-out h-full"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {images.map((image, index) => (
            <div
              key={index}
              className="
                w-full flex-shrink-0
                flex flex-col lg:flex-row
                lg:gap-10
                h-full
              "
            >
              {/* IMAGE — mobile fixed height, desktop original */}
              <div className="order-1 lg:order-2 w-full lg:w-1/2 h-[260px] sm:h-[320px] lg:h-full overflow-hidden rounded-xl">
                <img
                  src={image.src}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>

              {/* CONTENT — mobile centered, desktop original */}
              <div className="order-2 lg:order-1 flex lg:w-1/2 flex-col justify-center text-white p-5 lg:p-4 text-center lg:text-left">
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold">
                  {image.content}
                </h2>

                <p className="flex justify-center lg:justify-start items-center gap-2 py-4 text-sm sm:text-base">
                  <RiLogoutCircleLine className="text-2xl" />
                  {image.subcontent}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Progress bars unchanged */}
      <div className="absolute -bottom-5 left-0 right-0 flex justify-center space-x-2">
        {progress.map((_, index) => (
          <div
            key={index}
            className="h-1 w-15 transition-all duration-500 ease-in-out"
            style={{
              backgroundColor: currentIndex === index ? "white" : "gray",
            }}
          />
        ))}
      </div>
    </div>
    );
};

export default Carousel;

