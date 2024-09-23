import axiosInstance from "../api/axios";
import { useAuth } from "./useAuth";

const useRefreshToken = () => {
  const { setAuth } = useAuth();

  // function to refresh the access token
  const refresh = async () => {
    // `send a get request to the refresh endpoint with the
    //  refresh token stored in httpOnly cookie`
    const response = await axiosInstance.post(
      "/auth/token/refresh",
      {},
      {
        withCredentials: true,
      }
    );


    console.log("useRefreshResponse response: ", response);

    // update the auth context with the new access token
    setAuth((prev) => {
      console.log("prev auth state: ", JSON.stringify(prev));
      console.log("new access token: ", response.data.access);
      return { ...prev, accessToken: response.data.access };
    });
    return response.data.access;
  };

  return refresh;
};

export default useRefreshToken;
