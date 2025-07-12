import React, { createContext, useEffect, useState } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load token from sessionStorage on first load
  useEffect(() => {
    const savedToken = sessionStorage.getItem('token');
    if (savedToken) setToken(savedToken);
    setLoading(false);
  }, []);

  // Save token to sessionStorage when it changes
  useEffect(() => {
    if (token) {
      sessionStorage.setItem('token', token);
    } else {
      sessionStorage.removeItem('token');
    }
  }, [token]);

  return (
    <AuthContext.Provider value={{ token, setToken, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
