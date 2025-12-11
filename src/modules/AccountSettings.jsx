// src/modules/AccountSettings.jsx
import React, { useEffect, useState } from "react";
import profileService from "../services/profileService";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const AccountSettings = () => {
  const { isAuthenticated, loading: authLoading, logout } = useAuth();
  const navigate = useNavigate();

  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    country: "",
    state: "",
    city: "",
    profileImageUrl: "",
  });
  const [showPopup, setShowPopup] = useState(false);
  const [popupType, setPopupType] = useState(""); // "save" | "saved" | "deactivate" | "deactivated"
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate("/login");
    }
  }, [authLoading, isAuthenticated, navigate]);

  useEffect(() => {
    if (isAuthenticated) {
      loadProfile();
    }
  }, [isAuthenticated]);

  const loadProfile = async () => {
    try {
      setLoading(true);
      setError("");
      const profile = await profileService.getProfile();
      setData({
        firstName: profile.firstName || "",
        lastName: profile.lastName || "",
        email: profile.email || "",
        phone: profile.phone || "",
        country: profile.country || "",
        state: profile.state || "",
        city: profile.city || "",
        profileImageUrl: profile.profileImageUrl || "",
      });
    } catch (err) {
      console.error("Profile load error:", err);
      setError(err.message || "Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  const update = (e) =>
    setData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSave = () => {
    setPopupType("save");
    setShowPopup(true);
  };

  const handleDeactivate = () => {
    setPopupType("deactivate");
    setShowPopup(true);
  };

  const confirmAction = async (confirm) => {
    if (!confirm) {
      setShowPopup(false);
      return;
    }

    if (popupType === "save") {
      try {
        setSaving(true);
        setError("");
        const payload = {
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          phone: data.phone,
          country: data.country,
          state: data.state,
          city: data.city,
          profileImageUrl: data.profileImageUrl,
        };
        const updated = await profileService.updateProfile(payload);
        setData({
          firstName: updated.firstName || "",
          lastName: updated.lastName || "",
          email: updated.email || "",
          phone: updated.phone || "",
          country: updated.country || "",
          state: updated.state || "",
          city: updated.city || "",
          profileImageUrl: updated.profileImageUrl || "",
        });
        setPopupType("saved");
        setTimeout(() => setShowPopup(false), 1500);
      } catch (err) {
        console.error("Save error:", err);
        setError(err.message || "Failed to save changes");
        setShowPopup(false);
      } finally {
        setSaving(false);
      }
    }

    if (popupType === "deactivate") {
      try {
        await profileService.deactivate();
        setPopupType("deactivated");
        setTimeout(() => {
          setShowPopup(false);
          logout();
          navigate("/login");
        }, 1500);
      } catch (err) {
        console.error("Deactivate error:", err);
        setError(err.message || "Failed to deactivate account");
        setShowPopup(false);
      }
    }
  };

  const handleCancel = () => {
    loadProfile(); // reset to backend values
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      <main className="flex-1 p-6">
        <div className="bg-white rounded-xl shadow-md p-6">
          <h1 className="text-2xl font-bold mb-4">Account Settings</h1>
          <hr className="mb-6" />

          {error && (
            <p className="text-sm text-red-600 mb-4">
              {error}
            </p>
          )}

          {/* Profile image URL + preview */}
          <div className="flex items-center gap-6 mb-6">
            <div className="w-20 h-20 rounded-full bg-gray-200 overflow-hidden flex items-center justify-center">
              {data.profileImageUrl ? (
                <img
                  src={data.profileImageUrl}
                  alt="Profile"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = "/default-avatar.png";
                  }}
                />
              ) : (
                <span className="text-xs text-gray-500">No image</span>
              )}
            </div>
            <div className="flex-1">
              <p className="text-xl mb-3">Profile photo URL</p>
              <input
                type="text"
                name="profileImageUrl"
                value={data.profileImageUrl}
                onChange={update}
                placeholder="https://example.com/my-avatar.png"
                className="w-full border border-green-500 bg-green-100 rounded-lg p-2 text-sm focus:ring-2 focus:ring-green-600"
              />
              <p className="text-xs text-gray-500 mt-1">
                Paste a direct image URL. The image will be loaded from this URL.
              </p>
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
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex gap-4 mt-6">
            <button
              onClick={handleSave}
              disabled={saving}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg disabled:opacity-50"
            >
              {saving ? "Saving..." : "Save"}
            </button>
            <button
              onClick={handleCancel}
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
              Once deactivated, you may lose access to your data and orders.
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
                  Once you deactivate your account, <br /> it cannot be recovered.
                </h3>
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
