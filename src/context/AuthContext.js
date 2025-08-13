// src/context/AuthContext.js
import React, { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getBaseURL } from "../utils/apiConfig";
import admin_axi from "src/utils/axiosInstance";

export const AuthContext = createContext();

const BASE_URL = getBaseURL();
const SERVER_URL = `${BASE_URL}/admin-auth`;

// Helper to set/remove JWT in axios + storage
const setAuthToken = (token) => {
  if (token) {
    admin_axi.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    sessionStorage.setItem("token", token);
  } else {
    delete admin_axi.defaults.headers.common["Authorization"];
    sessionStorage.removeItem("token");
  }
};

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [admin, setAdmin] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Load from sessionStorage on first mount
  useEffect(() => {
    const savedToken = sessionStorage.getItem("token");
    const savedAdmin = sessionStorage.getItem("admin");
    const savedAuth = sessionStorage.getItem("isAuthenticated") === "true";

    if (savedToken) {
      setAuthToken(savedToken);
      setToken(savedToken);
    }
    if (savedAdmin) {
      setAdmin(JSON.parse(savedAdmin));
    }
    setIsAuthenticated(savedAuth);
    setLoading(false);
  }, []);

  // Login function
  const login = async (payload) => {
    try {
      const response = await admin_axi.post(`${SERVER_URL}/admin-login`, payload);
      if (response.data.token) {
        setAuthToken(response.data.token);
        setToken(response.data.token);
        setAdmin(response.data.admin);
        setIsAuthenticated(true);
        sessionStorage.setItem("admin", JSON.stringify(response.data.admin));
        sessionStorage.setItem("isAuthenticated", "true");
        navigate("/");
      }
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Error logging in"
      );
    }
  };

  // Logout function
  const logout = () => {
    setAuthToken(null);
    setToken(null);
    setAdmin(null);
    setIsAuthenticated(false);
    sessionStorage.removeItem("admin");
    sessionStorage.removeItem("isAuthenticated");
    navigate("/login");
  };

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      navigate("/login");
    }
  }, [loading, isAuthenticated, navigate]);

  return (
    <AuthContext.Provider
      value={{
        token,
        admin,
        isAuthenticated,
        loading,
        login,
        logout,
      }}
    >
      {!loading && children}
    </AuthContext.Provider>
  );
};











// import React, { createContext, useEffect, useState } from 'react';
// import { useNavigate } from "react-router-dom";


// export const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [token, setToken] = useState(null);
//   const [loading, setLoading] = useState(true);
//     const navigate = useNavigate();

//   // Load token from sessionStorage on first load
//   useEffect(() => {
//     const savedToken = sessionStorage.getItem('token');
//     if (savedToken) setToken(savedToken);
//     setLoading(false);
//   }, []);

//   // Save token to sessionStorage when it changes
//   useEffect(() => {
//     if (token) {
//       sessionStorage.setItem('token', token);
//       navigate("/");
//     } else {
//       sessionStorage.removeItem('token');
//     }
//   }, [token]);

//   return (
//     <AuthContext.Provider value={{ token, setToken, loading }}>
//       {!loading && children}
//     </AuthContext.Provider>
//   );
// };
