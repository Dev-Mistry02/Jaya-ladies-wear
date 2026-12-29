import axios from 'axios';
const configuredApiUrl=import.meta.env.VITE_API_URL||'https://jaya-backend-fofo.onrender.com';
const apiHost=configuredApiUrl.replace(/\/+$/,'').endsWith('/api')
 ? configuredApiUrl.replace(/\/+$/,'')
 : `${configuredApiUrl.replace(/\/+$/,'')}/api`;
const api=axios.create({baseURL:apiHost});
export default api;
