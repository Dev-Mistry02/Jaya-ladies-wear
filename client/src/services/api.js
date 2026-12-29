import axios from 'axios';
const apiHost=import.meta.env.VITE_API_URL||'https://jaya-backend-fofo.onrender.com/api';
const api=axios.create({baseURL:apiHost});
export default api;
