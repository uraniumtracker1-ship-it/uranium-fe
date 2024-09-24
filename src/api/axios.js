import axios from "axios";



export const BASE_URL = "https://web-production-d96b.up.railway.app/";



const axiosInstance = axios.create({
  baseURL: BASE_URL, // Set the base URL
  headers: {
    "Content-Type": "application/json",
  },
});

export const axiosPrivate = axios.create({
  baseURL: BASE_URL, // Set the base URL
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});


export default axiosInstance;
