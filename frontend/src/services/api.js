import axios from 'axios';

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1' });
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('casebook-token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
api.interceptors.response.use((response) => response, (error) => {
  if (error.response?.status === 401) {
    localStorage.removeItem('casebook-token');
    localStorage.removeItem('casebook-user');
    if (window.location.pathname !== '/login') window.location.href = '/login';
  }
  return Promise.reject(error);
});

export const getErrorMessage = (error) => error.response?.data?.message || error.message || 'Something went wrong. Please try again.';
export default api;
