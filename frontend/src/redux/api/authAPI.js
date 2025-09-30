import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';


const authAPI = {
  login: async (credentials) => {
    return await axios.post(`${API_URL}/users/login`, credentials);
  },

  getUser: async() => {
    const token = localStorage.getItem('token');
    return await axios.get(`${API_URL}/users/me`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {}
    });
  },
  
  register: async (userData) => {
    return await axios.post(`${API_URL}/users/register`, userData);
  },
  
  logout: async () => {
    return await axios.post(`${API_URL}/users/logout`);
  },
};

export { authAPI };