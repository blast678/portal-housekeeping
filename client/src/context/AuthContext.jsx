// src/context/AuthContext.jsx
import React, { createContext, useState, useEffect } from 'react';
import api from '../api/api';
import { jwtDecode } from 'jwt-decode';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // load token on mount
useEffect(() => {
  const token = localStorage.getItem('token');
  if (token) {
    try {
      const decoded = jwtDecode(token);
      console.log('🔍 Full decoded JWT:', decoded); // DEBUG: See full JWT content
      console.log('🔍 Role from JWT:', decoded.role); // DEBUG: See role specifically
      setUser(decoded);
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } catch (e) {
      console.warn('Invalid token in storage', e);
    }
  }
}, []);

  const signup = async ({ name, email, password, dob,role }) => {
    const res = await api.post('/auth/signup', { name, email, dob, password,role });
    const token = res.data.token;
    localStorage.setItem('token', token);
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    const decoded = jwtDecode(token);
    setUser(decoded);
    return res;
  };

  const login = async ({ email, password }) => {
    const res = await api.post('/auth/login', { email, password });
    const token = res.data.token;
    localStorage.setItem('token', token);
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    const decoded = jwtDecode(token);
    setUser(decoded);
    return res;
  };

  const logout = () => {
    localStorage.removeItem('token');
    delete api.defaults.headers.common['Authorization'];
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
