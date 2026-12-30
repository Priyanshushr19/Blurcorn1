import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 20000,
});

api.interceptors.response.use(
  (response) => {
    const contentType = String(response.headers?.['content-type'] || '');
    if (contentType.includes('text/html') || (typeof response.data === 'string' && response.data.trim().startsWith('<!'))) {
      return Promise.reject(
        new Error(
          'API misconfiguration: received HTML instead of JSON. Ensure VITE_API_URL is set to your backend URL ending in /api.'
        )
      );
    }
    return response;
  },
  (error) => {
    const message =
      error.response?.data?.message || error.message || 'Something went wrong. Please try again.';
    return Promise.reject(Object.assign(new Error(message), { status: error.response?.status }));
  }
);

export default api;
