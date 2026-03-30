import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

API.interceptors.request.use(config => {
  const token = localStorage.getItem('lumiere_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const getProducts = () => API.get('/products');
export const getProduct = (id) => API.get(`/products/${id}`);
export const createOrder = (data) => API.post('/orders', data);

export default API;
