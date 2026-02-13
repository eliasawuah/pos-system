// src/api/api.js
import axios from "axios";
import { toast } from "react-toastify";

const API_BASE = "http://localhost:8000/api";

// Create axios instance
const api = axios.create({
  baseURL: API_BASE,
});

// ============================
// REQUEST INTERCEPTOR
// Attach Access Token
// ============================
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("authToken");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// ============================
// RESPONSE INTERCEPTOR
// Handle Token Expiration
// ============================
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // If 401 and not already retried
    if (
      error.response?.status === 401 &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;

      const refreshToken = localStorage.getItem("refreshToken");

      if (!refreshToken) {
        handleLogout();
        return Promise.reject(error);
      }

      try {
        const response = await axios.post(
          `${API_BASE}/auth/token/refresh/`,
          {
            refresh: refreshToken,
          }
        );

        const newAccess = response.data.access;

        localStorage.setItem("authToken", newAccess);

        // Update header and retry original request
        originalRequest.headers.Authorization = `Bearer ${newAccess}`;
        return api(originalRequest);
      } catch (refreshError) {
        handleLogout();
        return Promise.reject(refreshError);
      }
    }

    toast.error(
      error.response?.data?.detail ||
      error.response?.data?.error ||
      "Something went wrong"
    );

    return Promise.reject(error);
  }
);

// ============================
// Logout Helper
// ============================
const handleLogout = () => {
  toast.error("Session expired. Please login again.");

  localStorage.removeItem("authToken");
  localStorage.removeItem("refreshToken");
  localStorage.removeItem("currentUser");

  window.location.href = "/login";
};

// ============================
// General API Request Function
// ============================
export const apiRequest = async (
  endpoint,
  method = "GET",
  data = null
) => {
  const response = await api({
    url: endpoint,
    method,
    data,
  });

  return response.data;
};
