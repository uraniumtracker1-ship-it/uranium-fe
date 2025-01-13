import axios from "axios";

import { BASEURL } from "./uraniumAPI";

const axiosInstance = axios.create({
  baseURL: BASEURL, // Set the base URL
  headers: {
    "Content-Type": "application/json",
  },
});

export const axiosPrivate = axios.create({
  baseURL: BASEURL, // Set the base URL
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

export default axiosInstance;
