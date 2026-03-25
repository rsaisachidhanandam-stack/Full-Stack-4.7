import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_URL,
});

// Request Interceptor to attach JWT
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    // IMPORTANT: Do NOT set Content-Type: application/json here!
    // The browser automatically sets the correct header for FormData.
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default apiClient;
