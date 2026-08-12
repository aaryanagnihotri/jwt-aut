// src/api/axios.js
//
// Shared axios instance for any real backend calls the app makes later.
// It automatically attaches the JWT from localStorage as a Bearer token
// and clears the session on a 401 response.

import axios from "axios";

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:5000/api",
  timeout: 10000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("jwt_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem("jwt_token");
      localStorage.removeItem("jwt_user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default api;
