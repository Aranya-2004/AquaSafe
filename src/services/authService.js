import API from './api';

export const register = async (userData) => {
  try {
    const { data } = await API.post('/auth/register', userData);

    if (data.token && data.user) {
      localStorage.setItem('aquasafe_token', data.token);
      localStorage.setItem('aquasafe_user', JSON.stringify(data.user));
    }

    return data;
  } catch (error) {
    console.error("Registration error:", error.response?.data || error.message);
    throw error; // Let AuthContext handle the error message
  }
};

export const login = async (email, password) => {
  try {
    const { data } = await API.post('/auth/login', { email, password });

    if (data.token && data.user) {
      localStorage.setItem('aquasafe_token', data.token);
      localStorage.setItem('aquasafe_user', JSON.stringify(data.user));
    }

    return data;
  } catch (error) {
    console.error("Login error:", error.response?.data || error.message);
    throw error;
  }
};

export const logout = () => {
  localStorage.removeItem('aquasafe_token');
  localStorage.removeItem('aquasafe_user');
  window.location.href = '/login';
};

export const getCurrentUser = () => {
  try {
    const userStr = localStorage.getItem('aquasafe_user');
    return userStr ? JSON.parse(userStr) : null;
  } catch (error) {
    console.error("Error parsing user from localStorage:", error);
    localStorage.removeItem('aquasafe_user'); // Clear corrupted data
    return null;
  }
};

export const getProfile = async () => {
  try {
    const { data } = await API.get('/auth/me');
    // Optional: Update localStorage with latest user data
    if (data.user) {
      localStorage.setItem('aquasafe_user', JSON.stringify(data.user));
    }
    return data.user || data;
  } catch (error) {
    console.error("Error fetching profile:", error);
    throw error;
  }
};