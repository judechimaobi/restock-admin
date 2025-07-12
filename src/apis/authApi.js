import { getBaseURL } from "../utils/apiConfig";
import admin_axi from "src/utils/axiosInstance";


const BASE_URL = getBaseURL();
const SERVER_URL = `${BASE_URL}/admin-auth`;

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




export const adminLogin = async (payload) => {
  try {
    const response = await admin_axi.post(`${SERVER_URL}/admin-login`, payload);
    if (response.data.token) {
      setAuthToken(response.data.token);
      // console.log(response.data.token);
      sessionStorage.setItem('admin', JSON.stringify(response.data.admin));
      sessionStorage.setItem('token', response.data.token);
      sessionStorage.setItem('isAuthenticated', 'true');
    }
    return response.data;
  } catch (error) {
    if (error.response && error.response.data) {
      throw new Error(error.response.data.message || 'Error logging in');
    } else {
      throw new Error('Error logging in');
    }
  }
};


export const adminLogout = () => {
  sessionStorage.removeItem('isAuthenticated');
  sessionStorage.removeItem('authToken');
  window.location.reload();
};










// 
// 
// // Sign Up
// export const signUp = async (userData) => {
//   const response = await admin_axi.post(`${SERVER_URL}/signup`, userData);
//   if (response.data.token) {
//     setAuthToken(response.data.token);
//     sessionStorage.setItem("user", JSON.stringify(response.data.user));
//   }
//   return response.data;
// };

// // Login
// export const login = async (credentials) => {
//   try {
//     const response = await admin_axi.post(`${SERVER_URL}/login`, credentials);
//     if (response.data.token) {
//       setAuthToken(response.data.token);
//       sessionStorage.setItem("user", JSON.stringify(response.data.user));
//       sessionStorage.setItem("isAuthenticated", JSON.stringify(true));
//     }
//     return response.data;
//   } catch (error) {
//     throw new Error(error.response?.data?.message || "Login failed");
//   }
// };

// // Recover Password
// export const recoverPassword = async (email) => {
//   const response = await admin_axi.post(`${SERVER_URL}/recover-password`, { email });
//   return response.data;
// };

// // Verify Reset Password Token
// export const verifyResetPasswordToken = async (credentials) => {
//   try {
//     const response = await admin_axi.post(`${SERVER_URL}/verify-reset-password-token`, credentials);
//     return response.data;
//   } catch (error) {
//     throw new Error(error.response?.data?.message || "An error occurred during verification.");
//   }
// };

// // Reset Password
// export const resetPassword = async (credentials) => {
//   try {
//     const response = await admin_axi.post(`${SERVER_URL}/reset-password`, credentials);
//     return response.data;
//   } catch (error) {
//     throw new Error(error.response?.data?.message || "An error occurred.");
//   }
// };

// // Logout
// export const logout = () => {
//   setAuthToken(null);
//   sessionStorage.removeItem("user");
//   sessionStorage.setItem("isAuthenticated", JSON.stringify(false));
// };