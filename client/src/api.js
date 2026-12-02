import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000", // Update if your NestJS port differs
});

// Automatically attach JWT to future requests if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;