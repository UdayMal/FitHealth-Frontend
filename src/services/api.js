import { BACKEND_URL } from '../config';

// USER REGISTER
export const registerUser = async (userData) => {
  return fetch(`${BACKEND_URL}/api/users/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });
};

// LOGIN USER
export const loginUser = async (loginData) => {
  return fetch(`${BACKEND_URL}/api/users/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(loginData),
  });
};

// VERIFY OTP
export const verifyOtp = async (otpData) => {
  return fetch(`${BACKEND_URL}/api/users/verify-otp`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(otpData),
  });
};

// UPDATE HEALTH PROFILE
export const updateHealthProfile = async (healthData, token) => {
  return fetch(`${BACKEND_URL}/api/users/health`, {
    method: "PUT",
    headers: { 
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(healthData),
  });
};

// GENERATE PLAN
export const generatePlan = async (data, token) => {
  return fetch(`${BACKEND_URL}/api/plans/generate`, {
    method: "POST",
    headers: { 
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(data),
  });
};
