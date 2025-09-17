import axios from "axios";
import { getToken } from "../utilities/token";

// Fetch base URL from environment variable or default to '/api' for development
const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api";  // Default to local backend

const instance = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// Adding the Authorization token to the headers if present
instance.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default instance;
export const axiosInstance = instance;
