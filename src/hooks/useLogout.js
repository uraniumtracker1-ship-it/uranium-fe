import axiosInstance from "../api/axios";
import { useAuth } from "./useAuth";

const useLogout = () => {
  const { setAuth } = useAuth();

  // const logout = async () => {
  //   setAuth({});
  //   try {
  //       // clear httpOnly cookie
  //     await axiosInstance.post("auth/logout");
  //   } catch (err) {
  //     //console.log("Failed to clear refresh token");
  //     console.error(err);
  //   }
  // };
  const logout = async () => {
    setAuth({});
    localStorage.removeItem("auth"); // Clear localStorage

    try {
      await axiosInstance.post("auth/logout");
    } catch (err) {
      console.error(err);
    }
  };

  return logout;
};

export default useLogout;
