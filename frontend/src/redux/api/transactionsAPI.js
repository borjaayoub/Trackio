import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

// Create axios instance with auth header
const createAuthAxios = () => {
  const token = localStorage.getItem('token');
  return axios.create({
    baseURL: API_URL,
    headers: token ? { Authorization: `Bearer ${token}` } : {}
  });
};

const transactionAPI = {
  getAll: async () => {
    const axiosInstance = createAuthAxios();
    return await axiosInstance.get('/transactions');
  },
  
  create: async (transactionData) => {
    const axiosInstance = createAuthAxios();
    return await axiosInstance.post('/transactions', transactionData);
  },
  
  delete: async (id) => {
    const axiosInstance = createAuthAxios();
    return await axiosInstance.delete(`/transactions/${id}`);
  },
  
  update: async (id, transactionData) => {
    const axiosInstance = createAuthAxios();
    return await axiosInstance.put(`/transactions/${id}`, transactionData);
  }
};

export { transactionAPI };