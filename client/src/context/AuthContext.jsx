/**
 * =====================================================
 * AUTH CONTEXT — src/context/AuthContext.jsx
 * =====================================================
 * JWT-based auth. No Firebase dependency.
 * Token stored in localStorage.
 * =====================================================
 */

import { createContext, useContext, useState, useEffect } from 'react';
import api from '../config/api';
import toast from 'react-hot-toast';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // On mount, check if token exists and fetch profile
  useEffect(() => {
    const token = localStorage.getItem('foodie-token');
    if (token) {
      fetchProfile();
    } else {
      setLoading(false);
    }
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await api.get('/auth/me');
      setUser(res.data.data);
    } catch (error) {
      localStorage.removeItem('foodie-token');
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const register = async (name, email, password, role = 'customer') => {
    try {
      const res = await api.post('/auth/register', { name, email, password, role });
      localStorage.setItem('foodie-token', res.data.token);
      setUser(res.data.data);
      toast.success('Account created! 🎉');
      return res.data.data;
    } catch (error) {
      const msg = error.response?.data?.message || 'Registration failed';
      toast.error(msg);
      throw error;
    }
  };

  const login = async (email, password) => {
    try {
      const res = await api.post('/auth/login', { email, password });
      localStorage.setItem('foodie-token', res.data.token);
      setUser(res.data.data);
      toast.success('Welcome back! 👋');
      return res.data.data;
    } catch (error) {
      const msg = error.response?.data?.message || 'Login failed';
      toast.error(msg);
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('foodie-token');
    setUser(null);
    toast.success('Logged out');
  };

  const value = {
    user,
    loading,
    register,
    login,
    logout,
    isAuthenticated: !!user,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
