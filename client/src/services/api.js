import axios from 'axios';
const apiHost=import.meta.env.VITE_API_URL||`${window.location.protocol}//${window.location.hostname}:5000/api`;
const api=axios.create({baseURL:apiHost});
export default api;
