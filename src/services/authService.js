const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

const authService = {
  // Send OTP to phone number for registration
  async sendRegistrationOtp(phoneNumber) {
    const res = await fetch(`${BASE_URL}/api/auth/send-otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phoneNumber })
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.message || 'Failed to send OTP');
    }
    return data;
  },

  // Register user with OTP + full details
  async registerUser({ fullName, email, password, phoneNumber, otp }) {
    const res = await fetch(`${BASE_URL}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName,
        email,
        password,
        phoneNumber,
        otp
      })
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.message || 'Registration failed');
    }
    return data; // ApiResponse<AuthResponse>
  }
};

export default authService;
