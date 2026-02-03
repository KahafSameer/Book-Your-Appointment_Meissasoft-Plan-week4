import axios from "axios";

// Backend API base URL must end with /api (e.g. http://localhost:5000/api)
// If you set only origin (e.g. http://localhost:5000), /api is appended
const rawUrl = process.env.REACT_APP_API_URL || "http://localhost:5000/api";
const baseURL = rawUrl.endsWith("/api") ? rawUrl : rawUrl.replace(/\/?$/, "") + "/api";

const api = axios.create({
  baseURL,
});

// Attach JWT to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// On 401 (invalid/expired token), clear auth and redirect to login
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("slot_booking_user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default api;
