// // auth.js
// import axios from "axios";

// const API = axios.create({
//   baseURL: "https://web-production-d96b.up.railway.app", // Django backend URL
// });

// // Attach token to each request if it exists
// API.interceptors.request.use((req) => {
//   const token = localStorage.getItem("token");
//   if (token) {
//     req.headers.Authorization = `Bearer ${token}`;
//   }
//   return req;
// });

// export default API;

// auth.js
import axios from "axios";
import { toast } from "react-toastify";

const API = axios.create({
  baseURL: "https://web-production-d96b.up.railway.app", // Django backend URL
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      toast.info("Session expired. Please log in again.");
      window.location.href = "/login"; // Redirect to login page
      localStorage.removeItem("token"); // Clear token
    }
    return Promise.reject(error);
  }
);

export default API;
