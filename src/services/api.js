import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5001/api',
  timeout: 10000,           // Optional: Prevents hanging requests
});

// Request Interceptor - Attach Token
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('aquasafe_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor - Global Error Handling
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('aquasafe_token');
      localStorage.removeItem('aquasafe_user');
      
      // Optional: Show message before redirect
      console.warn("Session expired. Redirecting to login...");
      window.location.href = '/login';
    }
    
    return Promise.reject(error);
  }
);

export default API;