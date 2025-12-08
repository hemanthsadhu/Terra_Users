import React from "react";

const Popup = ({ show, onClose, message, type, onConfirm }) => {
    if (!show) return null;

    const isSuccess = type === "success";
    const isError = type === "error";
    const isConfirm = type === "confirm";

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl p-6 shadow-xl w-80 text-center border border-green-600">

                {/* Icon */}
                <div className="flex justify-center mb-3">
                    {isSuccess && (
                        <div className="w-12 h-12 flex items-center justify-center rounded-full bg-green-600 text-white text-2xl">
                            ✓
                        </div>
                    )}

                    {isError && (
                        <div className="w-12 h-12 flex items-center justify-center rounded-full bg-red-600 text-white text-2xl">
                            !
                        </div>
                    )}

                    {isConfirm && (
                        <div className="w-12 h-12 flex items-center justify-center rounded-full bg-green-600 text-white text-2xl">
                            ?
                        </div>
                    )}
                </div>

                {/* Message */}
                <h2 className="text-green-600 text-lg font-semibold mb-4">
                    {message}
                </h2>

                {/* Buttons */}
                {isConfirm ? (
                    <div className="flex gap-3 justify-center">
                        <button
                            onClick={onConfirm}
                            className="px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 w-full transition"
                        >
                            Yes
                        </button>

                        <button
                            onClick={onClose}
                            className="px-4 py-2 bg-gray-300 text-black rounded-xl hover:bg-gray-400 w-full transition"
                        >
                            No
                        </button>
                    </div>
                ) : (
                    <button
                        onClick={onClose}
                        className="px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 w-full transition"
                    >
                        OK
                    </button>
                )}
            </div>
        </div>
    );
};

export default Popup;
