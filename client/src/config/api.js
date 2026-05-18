/**
 * =====================================================
 * API CLIENT — src/config/api.js
 * =====================================================
 * Axios instance. Auto-attaches JWT token from localStorage.
 * No Firebase dependency.
 * =====================================================
 */

import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor — attach JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('foodie-token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor — handle 401
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('foodie-token');
    }
    return Promise.reject(error);
  }
);

export default api;
