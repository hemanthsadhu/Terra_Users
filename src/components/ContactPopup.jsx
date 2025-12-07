import React, { useState, useEffect } from "react";
import { FaPlus, FaRegSmile, FaTelegramPlane } from "react-icons/fa";

const ContactPopup = ({ open = true, onClose }) => {
  const [showChat, setShowChat] = useState(false);

  // Reset chat screen every time popup opens
  useEffect(() => {
    if (open) {
      setShowChat(false);
    }
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-[9999]">

      {/* POPUP CARD */}
      <div className="w-[90%] max-w-[450px] bg-[#FFF6ED] rounded-2xl shadow-xl overflow-hidden animate-scaleUp">

        {/* ---------------- CONTACT SCREEN (DEFAULT) ---------------- */}
        {!showChat && (
          <div className="p-6 text-center space-y-5">

            <h2 className="text-2xl font-bold">Contact us</h2>

            <p className="text-gray-600 text-sm">
              Take a minute to see the FAQ section below, we hope it will answer
              some of your common queries. In case you still haven't found your answer,
              here's how you can contact us:
            </p>

            <div className="text-left space-y-2">
              <p className="font-semibold">Call to us:</p>
              <p className="text-gray-700">+91 9656083530</p>
              <p className="text-gray-600 text-sm">
                We are open Monday–Saturday, 9am to 9pm.
              </p>

              <p className="font-semibold pt-3">For Support and Queries:</p>
              <p className="text-gray-700">Terra@helpcenter.com</p>
            </div>

            {/* CHAT BUTTON */}
            <button
              onClick={() => setShowChat(true)}
              className="bg-[#3ACB3A] text-white px-8 py-3 rounded-full text-lg shadow hover:bg-green-600 transition"
            >
              Chat with us
            </button>

            <button
              onClick={onClose}
              className="block mx-auto text-gray-500 mt-2"
            >
              Close
            </button>
          </div>
        )}

        {/* ---------------- CHAT SCREEN ---------------- */}
        {showChat && (
          <div className="flex flex-col h-[600px]">

            {/* HEADER */}
            <div className="bg-[#B6F7A8] p-4 text-center text-xl font-semibold relative">
              Chat with us
              <button
                onClick={onClose}
                className="absolute right-4 top-3 text-black text-xl"
              >
                ✕
              </button>
            </div>

            {/* CHAT BODY */}
            <div className="p-4 flex-1 overflow-y-auto space-y-4">

              <div className="flex justify-center">
                <div className="bg-[#F7D8CC] text-sm px-4 py-1 rounded-full text-[#7B4B43]">
                  12 August 2022
                </div>
              </div>

              <div>
                <div className="bg-[#B6F7A8] w-fit px-4 py-2 rounded-xl text-sm">
                  Welcome to terra family! How can I help you today?
                </div>
                <div className="text-xs text-gray-500 mt-1">12:54 am</div>
              </div>

              <div className="text-right">
                <div className="bg-[#B6F7A8] w-fit ml-auto px-4 py-2 rounded-xl text-sm">
                  Hello, I want to make enquiries about your product
                </div>
                <div className="text-xs text-gray-500 mt-1 flex justify-end gap-1">
                  12:55 am <span className="text-yellow-500">✓</span>
                </div>
              </div>

              <div>
                <div className="bg-[#B6F7A8] w-fit px-4 py-2 rounded-xl text-sm">
                  Hello Janet, thank you for reaching out
                </div>
                <div className="text-xs text-gray-500 mt-1">12:57 am</div>
              </div>

              <div>
                <div className="bg-[#B6F7A8] w-fit px-4 py-2 rounded-xl text-sm">
                  What do you need to know?
                </div>
                <div className="text-xs text-gray-500 mt-1">12:57 am</div>
              </div>

              <div className="flex justify-center">
                <div className="bg-[#F7D8CC] text-sm px-4 py-1 rounded-full text-[#7B4B43]">
                  Today
                </div>
              </div>

              <div className="text-right">
                <div className="bg-[#B6F7A8] w-fit ml-auto px-4 py-2 rounded-xl text-sm">
                  I want to know if the price is negotiable, I need about 2 Units
                </div>
                <div className="text-xs text-gray-500 mt-1 flex justify-end gap-1">
                  12:55 am <span className="text-yellow-500">✓</span>
                </div>
              </div>
            </div>

            {/* INPUT AREA */}
            <div className="border-t p-3 flex items-center gap-3 bg-white">
              <button className="text-green-600 text-lg">
                <FaPlus />
              </button>
              <input
                type="text"
                placeholder="Your message"
                className="flex-1 bg-white px-3 py-2 rounded-lg text-sm outline-none"
              />
              <button className="text-green-600 text-xl">
                <FaRegSmile />
              </button>
              <button className="bg-[#B6F7A8] px-4 py-2 rounded-xl flex items-center gap-1">
                Send <FaTelegramPlane />
              </button>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};

export default ContactPopup;
