import React from "react";

const AddAddress = () => {
  return (
    <div className="h-screen w-full bg-gradient-to-br from-green-50 via-green-100 to-green-200 flex items-center justify-center px-4">

      {/* CENTER FORM */}
      <div
        className="
          w-full
          max-w-[550px]
          border-2 border-green-700
          rounded-xl
          p-4 sm:p-6
          shadow-md
          bg-white/80
          backdrop-blur-md
        "
      >
        <h1 className="font-black text-2xl sm:text-3xl text-green-700 text-center mb-6">
          Add New Address
        </h1>

        <form className="flex flex-col gap-4 sm:gap-5">

          {/* Full Name */}
          <div>
            <label className="block text-green-800 font-semibold mb-1">Full Name</label>
            <input
              type="text"
              placeholder="Enter full name"
              className="w-full border border-green-600 rounded-lg p-2 outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          {/* Phone Number */}
          <div>
            <label className="block text-green-800 font-semibold mb-1">Phone Number</label>
            <input
              type="text"
              placeholder="Enter phone number"
              className="w-full border border-green-600 rounded-lg p-2 outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          {/* Address */}
          <div>
            <label className="block text-green-800 font-semibold mb-1">Address</label>
            <textarea
              rows="3"
              placeholder="Enter address"
              className="w-full border border-green-600 rounded-lg p-2 outline-none focus:ring-2 focus:ring-green-500"
            ></textarea>
          </div>

          {/* City + State */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-green-800 font-semibold mb-1">City</label>
              <input
                type="text"
                placeholder="City"
                className="w-full border border-green-600 rounded-lg p-2 outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div className="flex-1">
              <label className="block text-green-800 font-semibold mb-1">State</label>
              <input
                type="text"
                placeholder="State"
                className="w-full border border-green-600 rounded-lg p-2 outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
          </div>

          {/* Pincode */}
          <div>
            <label className="block text-green-800 font-semibold mb-1">Pincode</label>
            <input
              type="text"
              placeholder="Enter pincode"
              className="w-full border border-green-600 rounded-lg p-2 outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-2 sm:gap-3 mt-4">
            <button
              type="button"
              className="bg-gray-400 text-white px-4 py-2 rounded-lg hover:bg-gray-500 text-sm sm:text-base"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-green-700 text-white px-5 py-2 rounded-lg hover:bg-green-800 text-sm sm:text-base"
            >
              Save
            </button>
          </div>

        </form>
      </div>

    </div>
  );
};

export default AddAddress;
