import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_URL,
  withCredentials: true, // Crucial for sending cookies
});

// Request Interceptor (Optional: Logging or other headers)
apiClient.interceptors.request.use(
  (config) => {
    // We no longer manually attach the Authorization header.
    // The browser handles the 'token' cookie automatically.
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default apiClient;
