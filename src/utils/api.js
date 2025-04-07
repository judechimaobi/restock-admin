import axios from "axios";
import { getBaseURL } from "../utils/apiConfig";

const BASE_URL = getBaseURL();
const SERVER_URL = `${BASE_URL}/auth`;

// Set the JWT token for authenticated requests
const setAuthToken = (token) => {
  if (token) {
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    localStorage.setItem("token", token);
  } else {
    delete axios.defaults.headers.common["Authorization"];
    localStorage.removeItem("token");
  }
};

// Sign Up
export const signUp = async (userData) => {
  const response = await axios.post(`${SERVER_URL}/signup`, userData);
  if (response.data.token) {
    setAuthToken(response.data.token);
    localStorage.setItem("user", JSON.stringify(response.data.user));
  }
  return response.data;
};

// Login
export const login = async (credentials) => {
  try {
    const response = await axios.post(`${SERVER_URL}/login`, credentials);
    if (response.data.token) {
      setAuthToken(response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));
    }
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Login failed");
  }
};

// Recover Password
export const recoverPassword = async (email) => {
  const response = await axios.post(`${SERVER_URL}/recover-password`, { email });
  return response.data;
};

// Verify Reset Password Token
export const verifyResetPasswordToken = async (credentials) => {
  try {
    const response = await axios.post(`${SERVER_URL}/verify-reset-password-token`, credentials);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "An error occurred during verification.");
  }
};

// Reset Password
export const resetPassword = async (credentials) => {
  try {
    const response = await axios.post(`${SERVER_URL}/reset-password`, credentials);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "An error occurred.");
  }
};

// Get User Details
export const getUserDetails = async () => {
  const token = localStorage.getItem("token");
  if (token) {
    setAuthToken(token);
    const response = await axios.get(`${SERVER_URL}/me`);
    return response.data;
  }
  return null;
};

// Get User Billing Info
export const getUserBillingInfo = async () => {
  try {
    const response = await axios.get(`${SERVER_URL}/billing-info`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "An error occurred");
  }
};

// Logout
export const logout = () => {
  setAuthToken(null);
  localStorage.removeItem("user");
};

// Update Personal Info
export const updatePersonalInfo = async (credentials) => {
  try {
    const response = await axios.post(`${SERVER_URL}/update-personal-info`, credentials);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "An error saving details.");
  }
};

// Update Billing Info
export const updateBillingInfo = async (credentials) => {
  try {
    const response = await axios.post(`${SERVER_URL}/update-billing-info`, credentials);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "An error adding card.");
  }
};

// Get Stored User ID
export const getStoredUserId = () => {
  try {
    const user = JSON.parse(localStorage.getItem("user") || "null");
    return user?.id || null;
  } catch (error) {
    console.error("Error retrieving user ID:", error);
    return null;
  }
};
