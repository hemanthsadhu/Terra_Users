import React from "react";

const MyPlant = () => {
  const plants = [
    {
      id: 1,
      title: "Indoor Plant – Money Tree",
      date: "Oct 10, 2025",
      category: "Indoor",
      status: "Healthy",
      image: "/tree.jpg", // public/tree.jpg
    },
    {
      id: 2,
      title: "Fiddle Leaf Fig",
      date: "Oct 12, 2025",
      category: "Indoor",
      status: "Healthy",
      image: "/tree.jpg", // public/tree.jpg
    },
    {
      id: 3,
      title: "Snake Plant",
      date: "Oct 15, 2025",
      category: "Indoor",
      status: "Healthy",
      image: "/tree.jpg", // public/tree.jpg
    },
  ];

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#F1FFF1] via-[#E8FFE8] to-white p-4">
      {/* Page Title */}
      <h1 className="text-center mb-8 text-3xl sm:text-4xl font-extrabold uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-green-600 via-green-500 to-green-700">
        My Plants
      </h1>

      {/* Plant Cards */}
      <div className="flex flex-wrap justify-center gap-5">
        {plants.map((plant) => (
          <div
            key={plant.id}
            className="h-[300px] sm:h-80 w-[200px] sm:w-72 shadow-lg p-4 flex flex-col items-center rounded-xl bg-white transition-all hover:shadow-xl"
          >
            <img
              src={plant.image}
              alt={plant.title}
              className="h-32 sm:h-48 w-32 sm:w-48 object-cover mb-4 rounded-md"
            />

            <h1 className="text-green-700 text-sm sm:text-base font-semibold mb-2 text-center">
              {plant.title}
            </h1>

            <div className="flex flex-col gap-1 items-start text-green-400 text-xs sm:text-sm w-full">
              <h6>Added on: {plant.date}</h6>
              <h6>Category: {plant.category}</h6>
              <h6>Status: {plant.status}</h6>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyPlant;
