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



import axios from 'axios';
import { jwtDecode } from 'jwt-decode';

const axiosInstance = axios.create({
  baseURL: "https://web-production-d96b.up.railway.app",
});

let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach(prom => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

axiosInstance.interceptors.request.use(async (config) => {
  let auth = JSON.parse(localStorage.getItem('auth'));
  
  if (auth?.accessToken) {
    const user = jwtDecode(auth.accessToken);
    const isExpired = user.exp * 1000 < Date.now();

    if (!isExpired) {
      config.headers.Authorization = `Bearer ${auth.accessToken}`;
    } else if (!isRefreshing) {
      isRefreshing = true;
      try {
        const response = await axios.post(
          "https://web-production-d96b.up.railway.app/auth/token/refresh/",
          {},
          { withCredentials: true }
        );
        auth.accessToken = response.data.access;
        localStorage.setItem('auth', JSON.stringify(auth));
        config.headers.Authorization = `Bearer ${response.data.access}`;
        processQueue(null, response.data.access);
      } catch (error) {
        processQueue(error, null);
        localStorage.removeItem('auth');
        window.dispatchEvent(new CustomEvent('logout'));
        return Promise.reject(error);
      } finally {
        isRefreshing = false;
      }
    } else {
      return new Promise((resolve, reject) => {
        failedQueue.push({ resolve, reject });
      }).then(token => {
        config.headers.Authorization = `Bearer ${token}`;
        return config;
      }).catch(error => {
        return Promise.reject(error);
      });
    }
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      localStorage.removeItem('auth');
      window.dispatchEvent(new CustomEvent('logout'));
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;

