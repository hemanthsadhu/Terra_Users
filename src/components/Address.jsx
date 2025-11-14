import React, { useState } from "react";

const Address = () => {
  const [addresses, setAddresses] = useState([
    {
      id: 1,
      name: "Priti Sahu",
      phone: "9876543210",
      address: "Green Street, Raipur",
      city: "Raipur",
      state: "Chhattisgarh",
      pincode: "492001",
    },
  ]);

  const [deleteId, setDeleteId] = useState(null);
  const [editData, setEditData] = useState(null);

  const confirmDelete = () => {
    setAddresses(addresses.filter((a) => a.id !== deleteId));
    setDeleteId(null);
  };

  const handleEditChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  const saveEdit = () => {
    setAddresses(addresses.map((a) => (a.id === editData.id ? editData : a)));
    setEditData(null);
  };

  return (
    <div className="h-screen w-full bg-gradient-to-br from-green-50 via-green-100 to-green-200 overflow-y-auto p-8">

      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-extrabold text-green-900 mb-10 text-center drop-shadow-lg tracking-wide">
          Saved Addresses
        </h1>

        {/* Address Cards */}
        <div className="space-y-8">
          {addresses.map((item) => (
            <div
              key={item.id}
              className="
                bg-white/70 backdrop-blur-xl 
                border border-green-300/40 
                shadow-[0_8px_30px_rgb(0,0,0,0.12)] 
                rounded-3xl p-6 transition-all duration-300
                hover:shadow-[0_15px_35px_rgb(0,0,0,0.18)]
                hover:scale-[1.02] hover:bg-white/80
              "
            >
              <h2 className="font-bold text-green-900 text-2xl mb-1">
                {item.name}
              </h2>
              <p className="text-gray-700 text-lg">{item.phone}</p>
              <p className="text-gray-700 mt-1 leading-relaxed">
                {item.address}, {item.city}, {item.state} - {item.pincode}
              </p>

              {/* EDIT + DELETE */}
              <div className="flex gap-8 mt-6">
                <button
                  onClick={() => setEditData(item)}
                  className="px-4 py-2 font-semibold text-green-800 rounded-lg 
                  hover:bg-green-100 hover:shadow-md transition-all"
                >
                  ✏ Edit
                </button>

                <button
                  onClick={() => setDeleteId(item.id)}
                  className="px-4 py-2 font-semibold text-red-600 rounded-lg
                  hover:bg-red-100 hover:shadow-md transition-all"
                >
                  🗑 Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* DELETE POPUP */}
      {deleteId && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white/90 backdrop-blur-xl p-6 rounded-xl w-80 shadow-2xl border border-red-300">
            <h2 className="text-xl font-bold text-red-700 mb-3">
              Delete Address?
            </h2>
            <p className="text-gray-700">Are you sure you want to delete this address?</p>

            <div className="flex justify-center gap-4 mt-5">
              <button
                onClick={() => setDeleteId(null)}
                className="bg-gray-400 text-white px-4 py-2 rounded-lg"
              >
                Cancel
              </button>

              <button
                onClick={confirmDelete}
                className="bg-red-600 text-white px-4 py-2 rounded-lg shadow-md"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* EDIT POPUP */}
      {editData && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white/90 backdrop-blur-xl w-[400px] p-6 rounded-xl shadow-2xl border border-green-200">
            <h2 className="text-xl font-bold text-green-700 mb-4">Edit Address</h2>

            <div className="flex flex-col gap-3">
              <input name="name" value={editData.name} onChange={handleEditChange} className="border p-2 rounded-lg" />
              <input name="phone" value={editData.phone} onChange={handleEditChange} className="border p-2 rounded-lg" />
              <textarea name="address" value={editData.address} onChange={handleEditChange} className="border p-2 rounded-lg" />
              <input name="city" value={editData.city} onChange={handleEditChange} className="border p-2 rounded-lg" />
              <input name="state" value={editData.state} onChange={handleEditChange} className="border p-2 rounded-lg" />
              <input name="pincode" value={editData.pincode} onChange={handleEditChange} className="border p-2 rounded-lg" />
            </div>

            <div className="flex justify-end gap-3 mt-5">
              <button
                onClick={() => setEditData(null)}
                className="bg-gray-400 text-white px-4 py-2 rounded-lg"
              >
                Cancel
              </button>

              <button
                onClick={saveEdit}
                className="bg-green-700 text-white px-4 py-2 rounded-lg shadow-md"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Address;
