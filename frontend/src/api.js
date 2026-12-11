import axios from "axios";

const defaultApiUrl = import.meta.env.DEV ? "http://localhost:8000" : "";

export const API_BASE_URL = (import.meta.env.VITE_API_URL || defaultApiUrl).replace(/\/$/, "");

const api = axios.create({
  baseURL: API_BASE_URL,
});

export default api;
