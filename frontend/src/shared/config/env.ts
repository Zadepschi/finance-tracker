const DEFAULT_API_URL =
  'https://transaction-backend-hgo9.onrender.com/api';

const apiUrl = import.meta.env.VITE_API_URL;

export const env = {
  apiUrl: apiUrl || DEFAULT_API_URL,
};