import axios from "axios";

export const axiosInstance = axios.create({
  baseURL:
    import.meta.env.MODE === "development"
      ? "http://localhost:5000/api"
      : import.meta.env.VITE_API_URL || "https://spotify-clone-backend-delta.vercel.app/api",
});

// Log API traffic while developing only
if (import.meta.env.DEV) {
  axiosInstance.interceptors.request.use((config) => {
    console.log(`API Request to: ${config.baseURL}${config.url}`);
    return config;
  });
  axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
      console.error("API Response Error:", error.response || error.message || error);
      return Promise.reject(error);
    }
  );
}
