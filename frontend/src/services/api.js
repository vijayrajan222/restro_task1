import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const serverMessage = error.response?.data?.message;
    const validationErrors = error.response?.data?.errors;

    const formattedError = new Error(
      serverMessage ||
        (error.code === 'ECONNABORTED'
          ? 'Request timed out. Please check if the server is running.'
          : 'Unable to reach the server. Please try again.')
    );
    formattedError.status = error.response?.status;
    formattedError.fieldErrors = Array.isArray(validationErrors) ? validationErrors : [];
    return Promise.reject(formattedError);
  }
);

export default api;
