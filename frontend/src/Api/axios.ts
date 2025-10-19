import axios from 'axios';

const api = axios.create({
  baseURL: 'backend_url_here',
  headers: {
    'Content-Type': 'application/json',
  },
//   withCredentials:true,
});

export default api;
