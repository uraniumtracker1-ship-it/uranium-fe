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



// PersistLogin.jsx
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
    let isMounted = true;

    const verifyRefreshToken = async () => {
      try {
        await refresh();
      } catch (err) {
        console.error(err);
      } finally {
        isMounted && setIsLoading(false);
      }
    };

    // Verify token only if we don't have an access token
    !auth?.accessToken ? verifyRefreshToken() : setIsLoading(false);

    return () => {
      isMounted = false;
    };
  }, [auth, refresh]);

  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        <Outlet />
      )}
    </>
  );
}

export default PersistLogin;