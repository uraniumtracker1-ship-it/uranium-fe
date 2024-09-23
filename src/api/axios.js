import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://web-production-d96b.up.railway.app", // Set the base URL
  headers: {
    "Content-Type": "application/json",
  },
});

export default axiosInstance;
