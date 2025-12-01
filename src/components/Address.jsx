import React, { useState, useEffect } from "react";
import { FaPlus, FaEdit, FaTrash, FaStar, FaRegStar } from "react-icons/fa";
import { getAuthHeaders } from "../utils/authUtils";

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

const Address = () => {
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState(null);
  const [editData, setEditData] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    pincode: '',
    country: 'India',
    label: 'HOME',
    isDefault: false
  });

  useEffect(() => {
    fetchAddresses();
  }, []);

  const fetchAddresses = async () => {
    try {
      setLoading(true);
      console.log('📍 Fetching addresses...');
      
      const response = await fetch(`${BASE_URL}/api/addresses`, {
        method: 'GET',
        headers: getAuthHeaders()
      });

      console.log('📍 Response status:', response.status);

      if (response.ok) {
        const result = await response.json();
        console.log('✅ Addresses fetched:', result);
        if (result.success) {
          setAddresses(result.data || []);
        }
      } else {
        console.error('❌ Failed to fetch addresses:', response.status);
        if (response.status === 401) {
          alert('Session expired. Please login again.');
          window.location.href = '/login';
        }
      }
    } catch (error) {
      console.error('❌ Error fetching addresses:', error);
      alert('Failed to load addresses. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddAddress = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${BASE_URL}/api/addresses`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        const result = await response.json();
        if (result.success) {
          setAddresses([...addresses, result.data]);
          setShowAddForm(false);
          resetForm();
          alert('Address added successfully!');
        }
      } else {
        const errorData = await response.json();
        alert(errorData.message || 'Failed to add address');
      }
    } catch (error) {
      console.error('Error adding address:', error);
      alert('Error adding address');
    }
  };

  const handleUpdateAddress = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${BASE_URL}/api/addresses/${editData.id}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify(editData)
      });

      if (response.ok) {
        const result = await response.json();
        if (result.success) {
          setAddresses(addresses.map(addr => 
            addr.id === editData.id ? result.data : addr
          ));
          setEditData(null);
          alert('Address updated successfully!');
        }
      } else {
        const errorData = await response.json();
        alert(errorData.message || 'Failed to update address');
      }
    } catch (error) {
      console.error('Error updating address:', error);
      alert('Error updating address');
    }
  };

  const handleDeleteAddress = async () => {
    try {
      const response = await fetch(`${BASE_URL}/api/addresses/${deleteId}`, {
        method: 'DELETE',
        headers: getAuthHeaders()
      });

      if (response.ok) {
        setAddresses(addresses.filter(addr => addr.id !== deleteId));
        setDeleteId(null);
        alert('Address deleted successfully!');
      } else {
        alert('Failed to delete address');
      }
    } catch (error) {
      console.error('Error deleting address:', error);
      alert('Error deleting address');
    }
  };

  const handleSetDefault = async (addressId) => {
    try {
      const response = await fetch(`${BASE_URL}/api/addresses/${addressId}/set-default`, {
        method: 'PUT',
        headers: getAuthHeaders()
      });

      if (response.ok) {
        fetchAddresses();
      }
    } catch (error) {
      console.error('Error setting default:', error);
    }
  };

  const resetForm = () => {
    setFormData({
      fullName: '',
      phoneNumber: '',
      addressLine1: '',
      addressLine2: '',
      city: '',
      state: '',
      pincode: '',
      country: 'India',
      label: 'HOME',
      isDefault: false
    });
  };

  const handleFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleEditChange = (e) => {
    const { name, value, type, checked } = e.target;
    setEditData({
      ...editData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="h-screen w-full bg-gradient-to-br from-green-50 via-green-100 to-green-200 overflow-y-auto p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <h1 className="text-4xl font-extrabold text-green-900 drop-shadow-lg tracking-wide">
            Saved Addresses
          </h1>
          <button
            onClick={() => setShowAddForm(true)}
            className="flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 shadow-lg transition-all"
          >
            <FaPlus />
            Add New Address
          </button>
        </div>

        {/* Address Cards */}
        {addresses.length === 0 ? (
          <div className="text-center py-20 bg-white/50 rounded-xl">
            <p className="text-gray-600 text-lg mb-4">No addresses saved yet</p>
            <button
              onClick={() => setShowAddForm(true)}
              className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700"
            >
              Add Your First Address
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {addresses.map((item) => (
              <div
                key={item.id}
                className="bg-white/70 backdrop-blur-xl border border-green-300/40 shadow-[0_8px_30px_rgb(0,0,0,0.12)] rounded-3xl p-6 transition-all duration-300 hover:shadow-[0_15px_35px_rgb(0,0,0,0.18)] hover:scale-[1.01] hover:bg-white/80"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h2 className="font-bold text-green-900 text-2xl">
                        {item.fullName}
                      </h2>
                      {item.label && (
                        <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full font-semibold">
                          {item.label}
                        </span>
                      )}
                      {item.isDefault && (
                        <span className="text-xs bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full font-semibold flex items-center gap-1">
                          <FaStar className="text-xs" />
                          Default
                        </span>
                      )}
                    </div>
                    <p className="text-gray-700 text-lg mb-1">{item.phoneNumber}</p>
                    <p className="text-gray-700 leading-relaxed">
                      {item.addressLine1}
                      {item.addressLine2 && `, ${item.addressLine2}`}
                    </p>
                    <p className="text-gray-700">
                      {item.city}, {item.state} - {item.pincode}
                    </p>
                    <p className="text-gray-600 text-sm">{item.country}</p>
                  </div>

                  <button
                    onClick={() => handleSetDefault(item.id)}
                    className={`p-3 rounded-full transition-all ${
                      item.isDefault
                        ? 'text-yellow-500 bg-yellow-100'
                        : 'text-gray-400 hover:text-yellow-500 hover:bg-yellow-50'
                    }`}
                    title={item.isDefault ? 'Default Address' : 'Set as Default'}
                  >
                    {item.isDefault ? <FaStar size={20} /> : <FaRegStar size={20} />}
                  </button>
                </div>

                {/* Actions */}
                <div className="flex gap-4 mt-6 pt-4 border-t border-green-200">
                  <button
                    onClick={() => setEditData(item)}
                    className="flex items-center gap-2 px-4 py-2 font-semibold text-green-800 rounded-lg hover:bg-green-100 hover:shadow-md transition-all"
                  >
                    <FaEdit />
                    Edit
                  </button>

                  <button
                    onClick={() => setDeleteId(item.id)}
                    className="flex items-center gap-2 px-4 py-2 font-semibold text-red-600 rounded-lg hover:bg-red-100 hover:shadow-md transition-all"
                  >
                    <FaTrash />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ADD ADDRESS MODAL */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white/95 backdrop-blur-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 rounded-xl shadow-2xl border border-green-200">
            <h2 className="text-2xl font-bold text-green-700 mb-6">Add New Address</h2>

            <form onSubmit={handleAddAddress} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleFormChange}
                  placeholder="Full Name *"
                  required
                  className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
                />
                <input
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleFormChange}
                  placeholder="Phone Number (10 digits) *"
                  pattern="[0-9]{10}"
                  required
                  className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
                />
              </div>

              <textarea
                name="addressLine1"
                value={formData.addressLine1}
                onChange={handleFormChange}
                placeholder="Address Line 1 (House No, Building) *"
                required
                rows="2"
                className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
              />

              <textarea
                name="addressLine2"
                value={formData.addressLine2}
                onChange={handleFormChange}
                placeholder="Address Line 2 (Street, Area)"
                rows="2"
                className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                  name="city"
                  value={formData.city}
                  onChange={handleFormChange}
                  placeholder="City *"
                  required
                  className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
                />
                <input
                  name="state"
                  value={formData.state}
                  onChange={handleFormChange}
                  placeholder="State *"
                  required
                  className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
                />
                <input
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleFormChange}
                  placeholder="Pincode *"
                  pattern="[0-9]{6}"
                  required
                  className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <select
                  name="label"
                  value={formData.label}
                  onChange={handleFormChange}
                  className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
                >
                  <option value="HOME">Home</option>
                  <option value="WORK">Work</option>
                  <option value="OTHER">Other</option>
                </select>

                <input
                  name="country"
                  value={formData.country}
                  onChange={handleFormChange}
                  placeholder="Country"
                  readOnly
                  className="border border-gray-300 p-3 rounded-lg bg-gray-50"
                />
              </div>

              <label className="flex items-center gap-2 text-gray-700">
                <input
                  type="checkbox"
                  name="isDefault"
                  checked={formData.isDefault}
                  onChange={handleFormChange}
                  className="w-4 h-4 text-green-600"
                />
                Set as default address
              </label>

              <div className="flex justify-end gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddForm(false);
                    resetForm();
                  }}
                  className="bg-gray-400 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-500"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="bg-green-700 text-white px-6 py-3 rounded-lg font-semibold shadow-md hover:bg-green-800"
                >
                  Add Address
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT ADDRESS MODAL */}
      {editData && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white/95 backdrop-blur-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 rounded-xl shadow-2xl border border-green-200">
            <h2 className="text-2xl font-bold text-green-700 mb-6">Edit Address</h2>

            <form onSubmit={handleUpdateAddress} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  name="fullName"
                  value={editData.fullName}
                  onChange={handleEditChange}
                  placeholder="Full Name *"
                  required
                  className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
                />
                <input
                  name="phoneNumber"
                  value={editData.phoneNumber}
                  onChange={handleEditChange}
                  placeholder="Phone Number *"
                  pattern="[0-9]{10}"
                  required
                  className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
                />
              </div>

              <textarea
                name="addressLine1"
                value={editData.addressLine1}
                onChange={handleEditChange}
                placeholder="Address Line 1 *"
                required
                rows="2"
                className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
              />

              <textarea
                name="addressLine2"
                value={editData.addressLine2 || ''}
                onChange={handleEditChange}
                placeholder="Address Line 2"
                rows="2"
                className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                  name="city"
                  value={editData.city}
                  onChange={handleEditChange}
                  placeholder="City *"
                  required
                  className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
                />
                <input
                  name="state"
                  value={editData.state}
                  onChange={handleEditChange}
                  placeholder="State *"
                  required
                  className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
                />
                <input
                  name="pincode"
                  value={editData.pincode}
                  onChange={handleEditChange}
                  placeholder="Pincode *"
                  pattern="[0-9]{6}"
                  required
                  className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <select
                  name="label"
                  value={editData.label || 'HOME'}
                  onChange={handleEditChange}
                  className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
                >
                  <option value="HOME">Home</option>
                  <option value="WORK">Work</option>
                  <option value="OTHER">Other</option>
                </select>

                <input
                  name="country"
                  value={editData.country}
                  onChange={handleEditChange}
                  placeholder="Country"
                  readOnly
                  className="border border-gray-300 p-3 rounded-lg bg-gray-50"
                />
              </div>

              <label className="flex items-center gap-2 text-gray-700">
                <input
                  type="checkbox"
                  name="isDefault"
                  checked={editData.isDefault || false}
                  onChange={handleEditChange}
                  className="w-4 h-4 text-green-600"
                />
                Set as default address
              </label>

              <div className="flex justify-end gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setEditData(null)}
                  className="bg-gray-400 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-500"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="bg-green-700 text-white px-6 py-3 rounded-lg font-semibold shadow-md hover:bg-green-800"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {deleteId && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white/90 backdrop-blur-xl p-6 rounded-xl w-96 shadow-2xl border border-red-300">
            <h2 className="text-xl font-bold text-red-700 mb-3">
              Delete Address?
            </h2>
            <p className="text-gray-700 mb-6">
              Are you sure you want to delete this address? This action cannot be undone.
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeleteId(null)}
                className="bg-gray-400 text-white px-6 py-2 rounded-lg font-semibold hover:bg-gray-500"
              >
                Cancel
              </button>

              <button
                onClick={handleDeleteAddress}
                className="bg-red-600 text-white px-6 py-2 rounded-lg font-semibold shadow-md hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Address;
