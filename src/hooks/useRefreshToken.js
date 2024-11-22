// import axiosInstance from "../api/axios";
// import { useAuth } from "./useAuth";

// const useRefreshToken = () => {
//   const { setAuth } = useAuth();

//   // function to refresh the access token
//   const refresh = async () => {
//     // `send a get request to the refresh endpoint with the
//     //  refresh token stored in httpOnly cookie`
//     const response = await axiosInstance.post(
//       "auth/token/refresh/",
//       {},
//       {
//         withCredentials: true,
//       }
//     );

//     // update the auth context with the new access token
//     setAuth((prev) => {
//       console.log("prev auth state: ", JSON.stringify(prev));
//       console.log("new access token: ", response.data.access);
//       return { ...prev, accessToken: response.data.access };
//     });
//     return response.data.access;
//   };

//   return refresh;
// };

// export default useRefreshToken;

import axiosInstance from "../api/axios";
import { useAuth } from "./useAuth";

const useRefreshToken = () => {
  const { setAuth } = useAuth();

  const refresh = async () => {
    try {
      const response = await axiosInstance.post(
        "auth/token/refresh/",
        {},
        {
          withCredentials: true,
        }
      );

      setAuth((prev) => {
        const newAuthState = {
          ...prev,
          accessToken: response.data.access,
        };

        // Update localStorage to match the new auth state
        localStorage.setItem("auth", JSON.stringify(newAuthState));

        console.log("Previous auth state:", JSON.stringify(prev));
        console.log("New access token:", response.data.access);

        return newAuthState;
      });

      return response.data.access;
    } catch (error) {
      console.error("Refresh token failed:", error);
      // Clear auth state if refresh fails
      setAuth({});
      localStorage.removeItem("auth");
      throw error;
    }
  };

  return refresh;
};

export default useRefreshToken;
