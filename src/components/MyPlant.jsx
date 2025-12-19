import React from "react";

const MyPlant = () => {
  const plants = [
    {
      id: 1,
      title: "Indoor Plant – Money Tree",
      date: "Oct 10, 2025",
      category: "Indoor",
      status: "Healthy",
      image: "/R_plant.png",
    },
    {
      id: 2,
      title: "Fiddle Leaf Fig",
      date: "nov 12, 2025",
      category: "Indoor",
      status: "Healthy",
      image: "/tree.jpg",
    },
    {
      id: 3,
      title: "Snake Plant",
      date: "dec 15, 2025",
      category: "Indoor",
      status: "Healthy",
      image: "/R_snake.webp",
    },
  ];

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-green-50 via-green-100 to-green-200 p-4">
      {/* Page Title */}
      <h1 className="text-center mb-8 text-3xl sm:text-4xl font-extrabold uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-green-600 via-green-500 to-green-700">
        My Plants
      </h1>

      {/* Cards Container */}
      <div className="flex flex-wrap justify-center gap-6">
        {plants.map((plant) => (
          <div
            key={plant.id}
            className="h-[320px] sm:h-[360px] w-[220px] sm:w-72 bg-[#fffdf7] rounded-xl shadow-lg p-4 flex flex-col transition-all hover:shadow-xl"
          >
            {/* Fixed Image Box */}
            <div className="h-36 sm:h-48 w-full mb-4 overflow-hidden rounded-lg bg-green-50 flex items-center justify-center">
              <img
                src={plant.image}
                alt={plant.title}
                className="h-full w-full object-contain"
              />
            </div>

            {/* Content */}
            <h2 className="text-green-700 text-sm sm:text-base font-semibold mb-2 text-center">
              {plant.title}
            </h2>

            <div className="mt-auto flex flex-col gap-1 text-green-500 text-xs sm:text-sm">
              <p>Added on: {plant.date}</p>
              <p>Category: {plant.category}</p>
              <p>Status: {plant.status}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyPlant;
