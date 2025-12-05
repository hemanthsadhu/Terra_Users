import React, { useState } from "react";
import { FiPlus, FiMinus } from "react-icons/fi";

const Faq = () => {
  const [activeCircle, setActiveCircle] = useState(0);
  const [expandedIndex, setExpandedIndex] = useState(null); // Track clicked question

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
      { q: "What size would fit my pet?", a: "Please refer to the size chart provided on the product details page for product specific sizing.For further queries, please contact Customer Service." },
      { q: "Do we customise?", a: "Yes, we do customise according to your pet’s needs. We can have beds, collars, leashes, name tags, bowls, toys, and almost anything else specially designed to suit your pet." },
    ],
    [
      { q: "What size would fit my pet?", a: "Please refer to the size chart provided on the product details page for product specific sizing.For further queries, please contact Customer Service." },
    ],
    [
      { q: "How long does an order made online take to reach me?", a: "Orders are normally dispatched within 24 hours and usually take 1-3 working days to be delivered based on your location. Orders placed for NCR location are delivered in 1 Business Day (subject to availability of products in our Gurgaon warehouse) Custom-made products will take longer to ship than others. You will receive an approximate timeline when you place your order. Generally, custom-made products could take between 7-10 days to reach you.Orders can be tracked through our whatsapp chatbot as well." },
    ],
    [
      { q: "How many days after I buy something can I return it?", a: "Please make sure that you raise an exchange request within 5 days of the product delivery." },
      { q: "How long is store credit valid for?", a: "You can get store credit when you want to exchange an item. We prefer immediate exchanges but in special circumstances, we can extend store credit for the span of one month." },
      { q: "How do I raise an exchange request?", a: "Contact our support team with your order ID." },
      { q: "Can I cancel my online order?", a: "Orders can be cancelled within 24 hours." },
      { q: "What all products are eligible for exchange and returns?", a: "All products except customised items are eligible." },
      { q: "What if I receive damaged goods / expired products?", a: "We will replace them free of charge." },
    ],
    [
      { q: "What modes of payment are accepted?", a: "Credit card, debit card, UPI, net banking." },
    ],
    [
      { q: "How to redeem gift cards and coupons?", a: "Apply the gift card or coupon code at checkout." },
    ],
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
            <div className="px-4 py-3 border-t text-gray-700">
              {item.a}
            </div>
          )}
        </div>
      ))}
    </div>
  );

  return (
    <div>
      <section className="py-12">
        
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
          <h2 className="text-3xl font-semibold">
            {circles[activeCircle].label}
          </h2>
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
