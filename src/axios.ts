import axios from "axios";

const instance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

instance.interceptors.request.use((config) => {
  config.headers.Accept = "application/json";
  return config;
});

export default instance;