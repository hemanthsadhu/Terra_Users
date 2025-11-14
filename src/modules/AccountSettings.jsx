import React, { useState } from "react";

const AccountSettings = () => {
    const [data, setData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        country: "",
        state: "",
        city: "",
    });
    const [photo, setPhoto] = useState(null);
    const [showPopup, setShowPopup] = useState(false);
    const [popupType, setPopupType] = useState(""); // "save" | "saved" | "deactivate" | "deactivated"

    const update = (e) => setData({ ...data, [e.target.name]: e.target.value });
    const uploadPhoto = (e) => {
        const file = e.target.files[0];
        if (file) setPhoto(URL.createObjectURL(file));
    };

    // ----- Save handler -----
    const handleSave = () => {
        setPopupType("save");
        setShowPopup(true);
    };

    // ----- Deactivate handler -----
    const handleDeactivate = () => {
        setPopupType("deactivate");
        setShowPopup(true);
    };

    // ----- Confirm actions -----
    const confirmAction = (confirm) => {
        if (!confirm) {
            setShowPopup(false);
            return;
        }

        if (popupType === "save") {
            // Clear all inputs after saving
            setData({
                firstName: "",
                lastName: "",
                email: "",
                phone: "",
                country: "",
                state: "",
                city: "",
            });
            setPopupType("saved");
            setTimeout(() => setShowPopup(false), 1500);
        }

        if (popupType === "deactivate") {
            setPopupType("deactivated");
            setTimeout(() => setShowPopup(false), 1500);
        }
    };

    return (
        <div className="flex min-h-screen bg-gray-100">
            {/* Sidebar */}
            <aside className="w-64 bg-[#2E7D32] text-white p-6 hidden md:block">
                <nav className="space-y-2">
                    {[
                        "Dashboard",
                        "My Orders",
                        "My Plans",
                        "My Bookings",
                        "Address Book",
                        "Account Settings",
                    ].map((item) => (
                        <a
                            key={item}
                            href="#"
                            className={`block px-3 py-2 rounded-md hover:bg-green-700 ${item === "Account Settings" && "bg-green-700 font-semibold"
                                }`}
                        >
                            {item}
                        </a>
                    ))}
                </nav>
            </aside>

            {/* Main Section */}
            <main className="flex-1 p-6">
                <div className="bg-white rounded-xl shadow-md p-6">
                    <h1 className="text-2xl font-bold mb-4">Account Settings</h1>
                    <hr className="mb-6" />

                    {/* Profile */}
                    <div className="flex items-center gap-6 mb-6">
                        <div className="w-20 h-20 rounded-full bg-gray-200 overflow-hidden flex items-center justify-center">
                            {photo ? (
                                <img
                                    src={photo}
                                    alt="Profile"
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <span>img</span>
                            )}
                        </div>
                        <div>
                            <p className="text-xl mb-3">Profile photo</p>
                            <input
                                type="file"
                                onChange={uploadPhoto}
                                className="text-sm border p-1 rounded"
                            />
                        </div>
                    </div>

                    {/* Input Fields */}
                    <div className="grid md:grid-cols-2 gap-4">
                        {[
                            { name: "firstName", label: "First Name" },
                            { name: "lastName", label: "Last Name" },
                            { name: "email", label: "Email" },
                            { name: "phone", label: "Phone" },
                        ].map((field) => (
                            <div key={field.name} className="flex flex-col">
                                <label
                                    htmlFor={field.name}
                                    className="text-sm font-medium mb-1 text-gray-700"
                                >
                                    {field.label}
                                </label>
                                <input
                                    id={field.name}
                                    name={field.name}
                                    placeholder={`Enter ${field.label}`}
                                    value={data[field.name]}
                                    onChange={update}
                                    className="border border-green-500 focus:ring-2 focus:ring-green-600 bg-green-100 rounded-lg p-2 w-full"
                                />
                            </div>
                        ))}

                        {[
                            {
                                name: "country",
                                label: "Country",
                                options: ["India", "USA", "UK"],
                            },
                            {
                                name: "state",
                                label: "State",
                                options: ["Telangana", "Tamil Nadu", "Karnataka"],
                            },
                            {
                                name: "city",
                                label: "City",
                                options: ["Hyderabad", "Chennai", "Bangalore"],
                            },
                        ].map((select) => (
                            <div key={select.name} className="flex flex-col">
                                <label
                                    htmlFor={select.name}
                                    className="text-sm font-medium mb-1 text-gray-700"
                                >
                                    {select.label}
                                </label>
                                <select
                                    id={select.name}
                                    name={select.name}
                                    value={data[select.name]}
                                    onChange={update}
                                    className="border border-green-500 focus:ring-2 focus:ring-green-600 bg-green-100 rounded-lg p-2 w-full"
                                >
                                    <option value="">Select {select.label}</option>
                                    {select.options.map((opt) => (
                                        <option key={opt}>{opt}</option>
                                    ))}
                                </select>
                            </div>
                        ))}
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-4 mt-6">
                        <button
                            onClick={handleSave}
                            className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                        >
                            Save
                        </button>
                        <button
                            onClick={() =>
                                setData({
                                    firstName: "",
                                    lastName: "",
                                    email: "",
                                    phone: "",
                                    country: "",
                                    state: "",
                                    city: "",
                                })
                            }
                            className="bg-gray-300 px-4 py-2 rounded-lg"
                        >
                            Cancel
                        </button>
                    </div>

                    {/* Deactivate */}
                    <div className="mt-10 border-t pt-6">
                        <h2 className="text-lg font-semibold text-red-600 mb-2">
                            Deactivate Your Account
                        </h2>
                        <p className="text-sm text-gray-600 mb-4">
                            Once deactivated, your data will be removed.
                        </p>
                        <button
                            onClick={handleDeactivate}
                            className="bg-red-600 text-white px-4 py-2 rounded-lg"
                        >
                            Deactivate
                        </button>
                    </div>
                </div>
            </main>

            {/* Popup */}
            {showPopup && (
                <div className="fixed inset-0 bg-opacity-30 backdrop-blur-sm flex items-center justify-center">
                    <div className="bg-white p-6 rounded-xl text-center shadow-xl w-80">
                        {popupType === "save" && (
                            <>
                                <h3 className="font-semibold mb-4">
                                    Do you want to save your changes?
                                </h3>
                                <div className="flex justify-center gap-4">
                                    <button
                                        onClick={() => confirmAction(true)}
                                        className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                                    >
                                        Yes
                                    </button>
                                    <button
                                        onClick={() => confirmAction(false)}
                                        className="bg-gray-300 px-4 py-2 rounded-lg"
                                    >
                                        No
                                    </button>
                                </div>
                            </>
                        )}

                        {popupType === "deactivate" && (
                            <>
                                <h3 className="font-semibold mb-4 text-red-600">
                                    Are you sure you want to deactivate?
                                </h3>
                                <div className="flex justify-center gap-4">
                                    <button
                                        onClick={() => confirmAction(true)}
                                        className="bg-red-600 text-white px-4 py-2 rounded-lg"
                                    >
                                        Yes
                                    </button>
                                    <button
                                        onClick={() => confirmAction(false)}
                                        className="bg-gray-300 px-4 py-2 rounded-lg"
                                    >
                                        No
                                    </button>
                                </div>
                            </>
                        )}

                        {popupType === "saved" && (
                            <h3 className="text-green-600 font-semibold">
                                ✅ Changes saved successfully!
                            </h3>
                        )}
                        {popupType === "deactivated" && (
                            <h3 className="text-red-600 font-semibold">
                                ⚠️ Account deactivated!
                            </h3>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default AccountSettings;
