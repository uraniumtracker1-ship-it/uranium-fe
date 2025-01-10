// import { createContext, useState, useEffect, useCallback } from "react";
// import { useNavigate } from "react-router-dom";
// import { toast } from "react-toastify";

// const AuthContext = createContext({});

// export const AuthProvider = ({ children }) => {
//   const [auth, setAuth] = useState({});
//   const navigate = useNavigate();

//   const handleLogout = useCallback(() => {
//     setAuth({});
//     localStorage.removeItem("auth");
//     navigate("/login");
//     toast.info("Your session has expired. Please login again.");
//   }, [navigate]);

//   useEffect(() => {
//     const savedAuth = localStorage.getItem("auth");
//     if (savedAuth) {
//       setAuth(JSON.parse(savedAuth));
//     }

//     window.addEventListener("logout", handleLogout);

//     return () => {
//       window.removeEventListener("logout", handleLogout);
//     };
//   }, [handleLogout]);

//   return (
//     <AuthContext.Provider value={{ auth, setAuth }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export default AuthContext;

import { createContext, useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState({});
  const navigate = useNavigate();

  const handleLogout = useCallback(() => {
    setAuth({});
    localStorage.removeItem("auth");
    navigate("/login");
    toast.info("Your session has expired. Please login again.");
  }, [navigate]);

  useEffect(() => {
    const savedAuth = localStorage.getItem("auth");
    if (savedAuth) {
      const parsedAuth = JSON.parse(savedAuth);
      setAuth(parsedAuth);
      console.log("User Details Loaded:", parsedAuth); // Log user details
    }

    window.addEventListener("logout", handleLogout);

    return () => {
      window.removeEventListener("logout", handleLogout);
    };
  }, [handleLogout]);

  return (
    <AuthContext.Provider value={{ auth, setAuth }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
