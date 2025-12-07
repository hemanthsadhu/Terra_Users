import React, { useState } from "react";
import { FiPlus, FiMinus } from "react-icons/fi";
import { IoArrowBack } from "react-icons/io5"; // Import back arrow icon
import { useNavigate } from "react-router-dom"; // Import useNavigate
import UserNavbar from "../modules/UserNavbar";

const Faq = () => {
  const navigate = useNavigate(); // Initialize navigate
  const [activeCircle, setActiveCircle] = useState(0);
  const [expandedIndex, setExpandedIndex] = useState(null);

  const circles = [
    { label: "COMMONLY ASKED QUESTIONS", icon: "?" },
    { label: "SIZE CHART INSTRUCTIONS", icon: "🦮" },
    { label: "SHIPPING AND ORDER TRACKING", icon: "🚚" },
    { label: "RETURN, EXCHANGES & CANCELLATIONS", icon: "📦" },
    { label: "MODES OF PAYMENTS ACCEPTED", icon: "💳" },
    { label: "GIFT CARDS AND COUPONS", icon: "🎁" },
  ];

  const faqData = [
    [
      { q: "Do we sell pets?", a: "No, we do not sell pets, we only sell products that pets need." },
      { q: "What are the modes of payment we accept?", a: "We accept credit cards, debit cards, UPI, and net banking." },
      { q: "What size would fit my pet?", a: "Please refer to the size chart provided on the product details page." },
      { q: "Do we customise?", a: "Yes, we do customise according to your pet’s needs." },
    ],
    // ... rest of your faqData
  ];

  const questionBg = "bg-red-50 hover:bg-red-100";

  const renderQuestions = (list) => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-10 max-w-5xl mx-auto">
      {list.map((item, index) => (
        <div
          key={index}
          className={`flex flex-col border-b rounded-lg cursor-pointer transition-colors ${questionBg} shadow-sm`}
        >
          <div
            className="flex justify-between items-center px-4 py-3"
            onClick={() =>
              setExpandedIndex(expandedIndex === index ? null : index)
            }
          >
            <p className="text-lg font-medium text-gray-800">{item.q}</p>
            {expandedIndex === index ? (
              <FiMinus className="text-xl text-gray-600" />
            ) : (
              <FiPlus className="text-xl text-gray-600" />
            )}
          </div>
          {expandedIndex === index && (
            <div className="px-4 py-3 border-t text-gray-700">{item.a}</div>
          )}
        </div>
      ))}
    </div>
  );

  return (
    <div>
      <UserNavbar />

      <section className="py-12 relative">
        {/* Back Arrow */}
        <button
          onClick={() => navigate("/")}
          className="absolute top-4 left-4 flex items-center gap-2 text-gray-700 hover:text-green-500"
        >
          <IoArrowBack className="text-2xl" />
          
        </button>

        <h1 className="text-3xl font-semibold text-center mb-8">
          Frequently Asked Questions
        </h1>

        <div className="flex items-center justify-center gap-3 my-3">
          <hr className="w-40 border" />
          <img
            className="h-5 -mt-1"
            src="https://static.vecteezy.com/system/resources/previews/021/976/226/original/dog-bone-icon-in-flat-style-free-png.png"
            alt="bone"
          />
          <hr className="w-40 border" />
        </div>

        <div className="flex justify-center gap-6 mt-8 flex-wrap">
          {circles.map((item, index) => (
            <button
              key={index}
              onClick={() => {
                setActiveCircle(index);
                setExpandedIndex(null);
              }}
              className={`flex flex-col items-center gap-2 px-3 py-3 rounded-xl transition 
                ${activeCircle === index ? "border-2 border-green-500" : ""}`}
            >
              <div className="w-24 h-24 rounded-full bg-green-500 flex items-center justify-center shadow-lg">
                <span className="text-white text-4xl">{item.icon}</span>
              </div>
              <p className="text-center text-sm font-medium text-gray-700 max-w-[150px]">
                {item.label}
              </p>
            </button>
          ))}
        </div>

        <div className="mt-16 text-center">
          <h2 className="text-3xl font-semibold">{circles[activeCircle].label}</h2>
          <div className="flex items-center justify-center gap-3 my-3">
            <hr className="w-40 border" />
            <img
              className="h-5 -mt-1"
              src="https://static.vecteezy.com/system/resources/previews/021/976/226/original/dog-bone-icon-in-flat-style-free-png.png"
              alt="bone"
            />
            <hr className="w-40 border" />
          </div>
        </div>

        {renderQuestions(faqData[activeCircle])}
      </section>
    </div>
  );
};

export default Faq;
