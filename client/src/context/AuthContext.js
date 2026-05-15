import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  getCurrentUser, 
  login as apiLogin, 
  register as apiRegister, 
  logout as apiLogout 
} from '../services/authService';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load user from localStorage on initial mount
  useEffect(() => {
    const initializeAuth = () => {
      try {
        const storedUser = getCurrentUser();
        if (storedUser) {
          setUser(storedUser);
        }
      } catch (err) {
        console.error("Failed to load user from storage:", err);
        localStorage.removeItem('aquasafe_user');
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const login = async (email, password) => {
    setError(null);
    try {
      const data = await apiLogin(email, password);
      setUser(data.user || data);
      return data;
    } catch (err) {
      const message = err.response?.data?.message || err.message || "Login failed";
      setError(message);
      throw err;
    }
  };

  const register = async (userData) => {
    setError(null);
    try {
      const data = await apiRegister(userData);
      setUser(data.user || data);
      return data;
    } catch (err) {
      const message = err.response?.data?.message || err.message || "Registration failed";
      setError(message);
      throw err;
    }
  };

  const logout = () => {
    apiLogout();
    setUser(null);
    setError(null);
  };

  const clearError = () => setError(null);

  const value = {
    user,
    loading,
    error,
    isAuthenticated: !!user,
    role: user?.role || null,
    login,
    register,
    logout,
    clearError,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};