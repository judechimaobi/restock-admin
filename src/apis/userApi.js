import { getBaseURL } from "../utils/apiConfig";
import admin_axi from "src/utils/axiosInstance";

const BASE_URL = getBaseURL();
const SERVER_URL = `${BASE_URL}/admin-user`;

// Set the JWT token for authenticated requests
const setAuthToken = (token) => {
  if (token) {
    admin_axi.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    sessionStorage.setItem("token", token);
  } else {
    delete admin_axi.defaults.headers.common["Authorization"];
    sessionStorage.removeItem("token");
  }
};

// Get User Details
export const getUserDetails = async () => {
  const token = sessionStorage.getItem("token");
  if (token) {
    setAuthToken(token);
    const response = await admin_axi.get(`${SERVER_URL}/me`);
    return response.data;
  }
  return null;
};

// Get User Billing Info
export const getUserBillingInfo = async () => {
  try {
    const response = await admin_axi.get(`${SERVER_URL}/billing-info`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "An error occurred");
  }
};

// Update Personal Info
export const updatePersonalInfo = async (credentials) => {
  try {
    const response = await admin_axi.post(`${SERVER_URL}/update-personal-info`, credentials);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "An error saving details.");
  }
};

// Update Billing Info
export const updateBillingInfo = async (credentials) => {
  try {
    const response = await admin_axi.post(`${SERVER_URL}/update-billing-info`, credentials);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "An error adding card.");
  }
};

export const getBillingAddressById = async (userId) => {
  try {
    const response = await admin_axi.get(`${SERVER_URL}/billingaddress/${userId}`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error fetching address.");
  }
};

// Get Stored User ID
export const getStoredUserId = () => {
  try {
    const user = JSON.parse(sessionStorage.getItem("user") || "null");
    return user?.id || null;
  } catch (error) {
    console.error("Error retrieving user ID:", error);
    return null;
  }
};

export const updateProfile = async (values) => {
  try {
    const formData = new FormData();

    formData.append("profileImage", values.profileImage);
    formData.append("first_name", values.firstName);
    formData.append("last_name", values.lastName);
    formData.append("admin_id", values.adminId);
    // console.log("values: ", values);
    const response = await admin_axi.post(`${SERVER_URL}/update-admin-profile`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error saving details.");
  }
};

// USER STATS

export const getUserStats = async () => {
  try {
    const response = await admin_axi.get(`${SERVER_URL}/user-stats`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error fetching user stats.");
  }
};
export const getUserAcquisitionLast30Days = async () => {
  try {
    const response = await admin_axi.get(`${SERVER_URL}/user-acquisition`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error fetching user acquisition stats.");
  }
};
export const getAllUsers = async () => {
  try {
    const response = await admin_axi.get(`${SERVER_URL}/all-users`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error fetching all users.");
  }
};

export const getAdminDetails = async (id) => {
  // console.log(id);
  try {
    const response = await admin_axi.get(`${SERVER_URL}/admin-details/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error fetching admin.");
  }
};

