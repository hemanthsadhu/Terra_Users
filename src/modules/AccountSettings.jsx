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
  const [popupType, setPopupType] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const cityOptions = {
    Telangana: ["Hyderabad"],
    "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai"],
    Karnataka: ["Bangalore", "Mysore", "Mangalore"],
  };

  const cities = cityOptions[(data.state || "").trim()] || [];

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate("/login");
    }
  }, [authLoading, isAuthenticated, navigate]);

  useEffect(() => {
    if (isAuthenticated) loadProfile();
  }, [isAuthenticated]);

  // Load profile data on page load
  const loadProfile = async () => {
    try {
      setLoading(true);
      setError("");

      const profile = await profileService.getProfile();

      const stateVal = (profile.state || "").trim();
      const cityVal = (profile.city || "").trim();

      const validCity =
        cityOptions[stateVal] && cityOptions[stateVal].includes(cityVal)
          ? cityVal
          : "";

      setData({
        firstName: profile.firstName || "",
        lastName: profile.lastName || "",
        email: profile.email || "",
        phone: profile.phone || "",
        country: profile.country || "",
        state: stateVal,
        city: validCity,
        profileImageUrl: profile.profileImageUrl || "",
      });
    } catch (err) {
      console.error("Profile load error:", err);
      setError(err.message || "Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  // Generic update handler
  const update = (e) => {
    const { name } = e.target;
    let value = e.target.value;

    if (typeof value === "string") value = value.trim();

    setData((prev) => {
      if (name === "state") {
        return { ...prev, [name]: value, city: "" };
      }
      return { ...prev, [name]: value };
    });
  };

  // Reset city if state changed
  useEffect(() => {
    const currentState = (data.state || "").trim();
    const currentCity = (data.city || "").trim();

    if (!currentState) {
      if (currentCity !== "") {
        setData((prev) => ({ ...prev, city: "" }));
      }
      return;
    }

    if (!cityOptions[currentState]?.includes(currentCity) && currentCity !== "") {
      setData((prev) => ({ ...prev, city: "" }));
    }
  }, [data.state]);

  // Save button clicked
  const handleSave = () => {
    setPopupType("save");
    setShowPopup(true);
  };

  // Deactivate button clicked
  const handleDeactivate = () => {
    setPopupType("deactivate");
    setShowPopup(true);
  };

  // Confirm popup actions
  const confirmAction = async (confirm) => {
    if (!confirm) {
      setShowPopup(false);
      return;
    }

    // SAVE PROFILE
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

        // Show success popup
        setPopupType("saved");

        // ❗ FIX: Stay on same page (no navigation)
        setTimeout(() => {
          setShowPopup(false);
        }, 1200);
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
    loadProfile();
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

          {error && <p className="text-sm text-red-600 mb-4">{error}</p>}

          {/* Profile Image */}
          <div className="flex items-center gap-6 mb-6">
            <div className="w-20 h-20 rounded-full bg-gray-200 overflow-hidden flex items-center justify-center">
              {data.profileImageUrl ? (
                <img
                  src={data.profileImageUrl}
                  alt="Profile"
                  className="w-full h-full object-cover"
                  onError={(e) => (e.target.src = "/default-avatar.png")}
                />
              ) : (
                <span className="text-xs text-gray-500">No image</span>
              )}
            </div>

            <div className="flex-1">
              <p className="text-xl mb-2">Profile photo URL</p>
              <input
                type="text"
                name="profileImageUrl"
                value={data.profileImageUrl}
                onChange={(e) =>
                  setData((prev) => ({ ...prev, profileImageUrl: e.target.value }))
                }
                placeholder="https://example.com/image.png"
                className="w-full border border-green-500 bg-green-100 rounded-lg p-2 text-sm focus:ring-2 focus:ring-green-600"
              />
              <p className="text-xs text-gray-500 mt-1">Paste a direct image URL.</p>
            </div>
          </div>

          {/* Form Fields */}
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { name: "firstName", label: "First Name" },
              { name: "lastName", label: "Last Name" },
              { name: "email", label: "Email" },
              { name: "phone", label: "Phone" },
            ].map((field) => (
              <div key={field.name} className="flex flex-col">
                <label className="text-sm font-medium mb-1 text-gray-700">
                  {field.label}
                </label>
                <input
                  name={field.name}
                  value={data[field.name]}
                  onChange={update}
                  placeholder={`Enter ${field.label}`}
                  className="border border-green-500 bg-green-100 rounded-lg p-2 focus:ring-2 focus:ring-green-600"
                />
              </div>
            ))}

            {/* Country */}
            <div className="flex flex-col">
              <label className="text-sm font-medium mb-1 text-gray-700">Country</label>
              <select
                name="country"
                value={data.country}
                onChange={update}
                className="border border-green-500 bg-green-100 rounded-lg p-2 focus:ring-2 focus:ring-green-600"
              >
                <option value="">Select Country</option>
                <option value="India">India</option>
                <option value="USA"></option>
                <option value="UK"></option>
              </select>
            </div>

            {/* State */}
            <div className="flex flex-col">
              <label className="text-sm font-medium mb-1 text-gray-700">State</label>
              <select
                name="state"
                value={data.state}
                onChange={update}
                className="border border-green-500 bg-green-100 rounded-lg p-2 focus:ring-2 focus:ring-green-600"
              >
                <option value="">Select State</option>
                <option value="Telangana">Telangana</option>
                <option value="Tamil Nadu"> </option>
                <option value="Karnataka"></option>
              </select>
            </div>

            {/* City */}
            <div className="flex flex-col">
              <label className="text-sm font-medium mb-1 text-gray-700">City</label>
              <select
                name="city"
                value={data.city}
                onChange={update}
                className="border border-green-500 bg-green-100 rounded-lg p-2 focus:ring-2 focus:ring-green-600"
              >
                <option value="">Select City</option>
                {cities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Action Buttons */}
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

      {/* Popups */}
      {showPopup && (
        <div className="fixed inset-0 bg-opacity-30 backdrop-blur-sm flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl text-center shadow-xl w-80">
            {popupType === "save" && (
              <>
                <h3 className="font-semibold mb-4">Do you want to save your changes?</h3>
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
