// import { useAuth } from "../hooks/useAuth";
// import { Navigate, useLocation, Outlet } from "react-router-dom";

// const RequireAuth = () => {
//   const { auth } = useAuth();
//   const location = useLocation();

//   // Check if user is authenticated by verifying if auth object has required data
//   const isAuthenticated = auth?.accessToken;

//   if (!isAuthenticated) {
//     // Redirect to login page while saving the attempted URL
//     return <Navigate to="/login" state={{ from: location }} replace />;
//   }

//   // If authenticated, render the child routes
//   return <Outlet />;
// };

// export default RequireAuth;

// RequireAuth.jsx
import { useAuth } from "../hooks/useAuth";
import { Navigate, useLocation, Outlet } from "react-router-dom";
import { useEffect } from "react";

const RequireAuth = () => {
  const { auth } = useAuth();
  const location = useLocation();

  useEffect(() => {
    // Log auth state for debugging
    console.log("Current auth state:", auth);
  }, [auth]);

  if (!auth?.accessToken) {
    // Redirect to login page while saving the attempted URL
    console.log("No auth token found, redirecting to login");
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
};

export default RequireAuth;