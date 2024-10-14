// import { useEffect, useState } from "react";
// import useRefreshToken from "../hooks/useRefreshToken";
// import { useAuth } from "../hooks/useAuth";
// import { Outlet } from "react-router-dom";
// import Loader from "./Loader";

// function PersistLogin() {
//   const [isLoading, setIsLoading] = useState(true);
//   const refresh = useRefreshToken();
//   const { auth } = useAuth();

//   useEffect(() => {

//     const verifyRefreshToken = async () => {
//       try {
//         await refresh();
//       } catch (err) {
//         console.error(err);
//       } finally {
//        setIsLoading(false);
//       }
//     };

//     // if user is not logged in, verify refresh token
//     if (!auth?.accessToken) {
//       verifyRefreshToken();
//     } else {
//       setIsLoading(false);
//     }

//   }, []);

//   return <>{isLoading ? <Loader /> : <Outlet />}</>;
// }

// export default PersistLogin;

import { useEffect, useState } from "react";
import useRefreshToken from "../hooks/useRefreshToken";
import { useAuth } from "../hooks/useAuth";
import { Outlet } from "react-router-dom";
import Loader from "./Loader";

function PersistLogin() {
  const [isLoading, setIsLoading] = useState(true);
  const refresh = useRefreshToken();
  const { auth } = useAuth();

  useEffect(() => {
    let isMounted = true; // For cleanup

    const verifyRefreshToken = async () => {
      try {
        await refresh();
      } catch (err) {
        console.error(err);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    if (!auth?.accessToken) {
      verifyRefreshToken();
    } else {
      setIsLoading(false);
    }

    return () => {
      isMounted = false; // Cleanup
    };
  }, [auth?.accessToken, refresh]);

  return <>{isLoading ? <Loader /> : <Outlet />}</>;
}

export default PersistLogin;
