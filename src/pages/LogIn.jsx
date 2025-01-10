// import { useState } from "react";
// import { FaUser, FaLock } from "react-icons/fa";
// import { NavLink, useNavigate, useLocation } from "react-router-dom";
// import { toast } from "react-toastify"; // Import toast functions
// import "react-toastify/dist/ReactToastify.css"; // Import toast CSS
// import { useAuth } from "../hooks/useAuth"; // Import AuthContext
// import axiosInstance from "../api/axios";
// import Button from "../components/Button";

// const Login = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [errors, setErrors] = useState({
//     email: "",
//     password: "",
//     apiError: "",
//   });
//   const navigate = useNavigate();
//   const location = useLocation();

//   const { setAuth } = useAuth(); // Use login function from AuthContext

//   // to redirect user back to the page they were trying to access before being redirected to login
//   const from = location.state?.from?.pathname || "/";

//   // Validation function
//   const validate = () => {
//     let valid = true;
//     let emailError = "";
//     let passwordError = "";

//     if (!email) {
//       emailError = "email is required";
//       valid = false;
//     }

//     if (!password) {
//       passwordError = "Password is required";
//       valid = false;
//     } else if (password.length < 6) {
//       passwordError = "Password must be at least 6 characters";
//       valid = false;
//     }

//     setErrors({ email: emailError, password: passwordError });
//     return valid;
//   };

//   // const handleSubmit = async (e) => {
//   //   e.preventDefault();
//   //   if (validate()) {
//   //     try {
//   //       const response = await axiosInstance.post(
//   //         "auth/login/",
//   //         {
//   //           email,
//   //           password,
//   //         },
//   //         {
//   //           headers: {
//   //             "Content-Type": "application/json",
//   //           },
//   //           withCredentials: true,
//   //         }
//   //       );

//   //       const accessToken = response.data.access;
//   //       const user = response.data.user;

//   //       localStorage.setItem("auth", JSON.stringify({ accessToken, user }));
//   //       setAuth({ accessToken, user });

//   //       toast.success("Login successful!", {
//   //         position: "top-right",
//   //         autoClose: 3000,
//   //         style: {
//   //           top: "80px", // Adjust this value to move it further down from the top
//   //           zIndex: 10000000, // Set your desired z-index value
//   //         },
//   //       });

//   //       navigate(from, { replace: true });
//   //     } catch (error) {
//   //       console.log("login-error", error);
//   //       if (error.message === "Session expired. Please login again.") {
//   //         toast.error("Your session has expired. Please login again.");
//   //       } else {
//   //         setErrors({
//   //           ...errors,
//   //           apiError: error.response?.data?.detail || "Failed to log in",
//   //         });
//   //       }
//   //     }
//   //   }
//   // };
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (validate()) {
//       try {
//         const response = await axiosInstance.post(
//           "auth/login/",
//           {
//             email,
//             password,
//           },
//           {
//             headers: {
//               "Content-Type": "application/json",
//             },
//             withCredentials: true,
//           }
//         );

//         const accessToken = response.data.access;
//         const user = response.data.user;

//         localStorage.setItem("auth", JSON.stringify({ accessToken, user }));
//         setAuth({ accessToken, user });

//         // Log the stored details to check what is being saved
//         console.log("Stored in localStorage:", {
//           accessToken,
//           user,
//         });

//         toast.success("Login successful!", {
//           position: "top-right",
//           autoClose: 3000,
//         });

//         navigate(from, { replace: true });
//       } catch (error) {
//         console.log("login-error", error);
//         if (error.message === "Session expired. Please login again.") {
//           toast.error("Your session has expired. Please login again.");
//         } else {
//           setErrors({
//             ...errors,
//             apiError: error.response?.data?.detail || "Failed to log in",
//           });
//         }
//       }
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center px-4 bg-green/20">
//       <div className="bg-white border border-date/10 w-full max-w-[90%] md:max-w-[60%] rounded-lg p-8 md:flex">
//         {/* Left Side */}
//         <div className="hidden md:flex flex-col justify-center w-full md:w-1/2 bg-green rounded-l-lg p-8 text-black1/90">
//           <h2 className="text-[24px] md:text-[28px] font-bold text-white">
//             Welcome Back!
//           </h2>
//           <p className="mt-2 text-white/60">
//             To keep connected with us, please log in with your personal info.
//           </p>
//           <p className="mt- text-white/60">Don&apos;t have an account?</p>
//           <NavLink
//             to="/signup"
//             className="mt-4 w-fit bg-white text-green py-2 px-6 rounded font-semibold hover:bg-white/80"
//           >
//             Sign Up
//           </NavLink>
//         </div>
//         {/* Right Side (Form) */}
//         <div className="w-full md:w-1/2 p-0 md:p-8">
//           <h2 className="text-2xl font-semibold text-center mb-6">Log In</h2>

//           <form onSubmit={handleSubmit}>
//             {/* email Field */}
//             <div className="mb-6">
//               <label className="text-lightgray flex items-center mb-1 text-[15px]">
//                 <FaUser className="mr-2 mt-[2px]" /> Email
//               </label>
//               <input
//                 type="text"
//                 className={`w-full px-4 py-2 text-lightgray bg-green/10 border border-date/5 placeholder ${
//                   errors.email ? "border-red-500" : "border-gray-300"
//                 } rounded focus:outline-none focus:ring-1 focus:ring-green`}
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 placeholder="Enter your email"
//               />
//               {errors.email && (
//                 <small className="text-red-500">{errors.email}</small>
//               )}
//             </div>

//             {/* Password Field */}
//             <div className="mb-6">
//               <label className="text-lightgray flex items-center mb-1 text-[15px]">
//                 <FaLock className="mr-2" /> Password
//               </label>
//               <input
//                 type="password"
//                 className={`w-full px-4 py-2 text-lightgray bg-green/10 border border-date/5 placeholder ${
//                   errors.password ? "border-red-500" : "border-gray-300"
//                 } rounded focus:outline-none focus:ring-1 focus:ring-green`}
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 placeholder="Enter your password"
//               />
//               {errors.password && (
//                 <small className="text-red-500">{errors.password}</small>
//               )}
//             </div>

//             {/* Forgot Password */}
//             <div className="flex justify-between items-center mb-6">
//               <a
//                 href="/forgetpassword"
//                 className="text-sm text-green hover:underline"
//               >
//                 Forgot Password?
//               </a>
//             </div>

//             {/* API Error */}
//             {errors.apiError && (
//               <div className="text-red-500 text-sm mb-4">{errors.apiError}</div>
//             )}

//             {/* Submit Button */}
//             <button
//               type="submit"
//               className="w-full bg-green text-white py-2 rounded hover:bg-green2 transition-all duration-200 focus:outline-none"
//             >
//               Log In
//             </button>
//             {/* <Button text="Log In" type="submit" className="w-full" /> */}
//           </form>
//           <div className="flex md:hidden mt-2 mx-auto justify-center gap-x-2 items-center">
//             <span>Don&apos;t have an account?</span>
//             <NavLink
//               to="/signup"
//               className="-ml-1 w-fit mx-auto text-green rounded font-normal hover:bg-green2"
//             >
//               Sign Up
//             </NavLink>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;

import { useState } from "react";
import { FaUser, FaLock } from "react-icons/fa";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useAuth } from "../hooks/useAuth";
import axiosInstance from "../api/axios";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({
    email: "",
    password: "",
    apiError: "",
  });
  const navigate = useNavigate();
  const location = useLocation();
  const { setAuth } = useAuth();

  const from = location.state?.from?.pathname || "/";

  const validate = () => {
    let valid = true;
    let emailError = "";
    let passwordError = "";

    // Email validation
    if (!email) {
      emailError = "Email is required";
      valid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      emailError = "Email address is invalid";
      valid = false;
    }

    // Password validation
    if (!password) {
      passwordError = "Password is required";
      valid = false;
    } else if (password.length < 6) {
      passwordError = "Password must be at least 6 characters";
      valid = false;
    }

    setErrors({ email: emailError, password: passwordError });
    return valid;
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   if (validate()) {
  //     try {
  //       const response = await axiosInstance.post(
  //         "auth/login/",
  //         {
  //           email,
  //           password,
  //         },
  //         {
  //           headers: {
  //             "Content-Type": "application/json",
  //           },
  //           withCredentials: true,
  //         }
  //       );

  //       const accessToken = response.data.access;
  //       const user = response.data.user;

  //       localStorage.setItem("auth", JSON.stringify({ accessToken, user }));
  //       setAuth({ accessToken, user });

  //       toast.success("Login successful!", {
  //         position: "top-right",
  //         autoClose: 3000,
  //       });

  //       navigate(from, { replace: true });
  //     } catch (error) {
  //       console.log("login-error", error);
  //       if (error.message === "Session expired. Please login again.") {
  //         toast.error("Your session has expired. Please login again.");
  //       } else {
  //         setErrors({
  //           ...errors,
  //           apiError: error.response?.data?.detail || "Failed to log in",
  //         });
  //       }
  //     }
  //   }
  // };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validate()) {
      try {
        const response = await axiosInstance.post(
          "auth/login/",
          {
            email,
            password,
          },
          {
            headers: {
              "Content-Type": "application/json",
            },
            withCredentials: true,
          }
        );

        const accessToken = response.data.access;
        const user = response.data.user;

        localStorage.setItem("auth", JSON.stringify({ accessToken, user }));
        setAuth({ accessToken, user });

        toast.success("Login successful!", {
          position: "top-right",
          autoClose: 3000,
        });

        navigate(from, { replace: true });
      } catch (error) {
        console.log("login-error", error);

        let errorMessage = "Failed to log in";

        if (error.response) {
          // Server responded with an error
          if (error.response.status === 400) {
            // Check for common error response statuses
            if (error.response.data.detail) {
              errorMessage = error.response.data.detail; // Display the error message sent by the server
            } else if (error.response.data.non_field_errors) {
              errorMessage =
                "Invalid credentials. Please check your email and password."; // Common issue
            }
          } else if (error.response.status === 401) {
            errorMessage = "Unauthorized access. Please login again.";
          } else if (error.response.status === 404) {
            errorMessage = "User not found. Please check your email.";
          }
        } else if (error.request) {
          // No response was received
          errorMessage = "Network error. Please try again later.";
        } else {
          // Something else went wrong
          errorMessage = "An unexpected error occurred. Please try again.";
        }

        setErrors({
          ...errors,
          apiError: errorMessage,
        });
        toast.error(errorMessage, {
          position: "top-right",
          autoClose: 3000,
        });
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-green/20">
      <div className="bg-white border border-date/10 w-full max-w-[90%] md:max-w-[60%] rounded-lg p-8 md:flex">
        {/* Left Side */}
        <div className="hidden md:flex flex-col justify-center w-full md:w-1/2 bg-green rounded-l-lg p-8 text-black1/90">
          <h2 className="text-[24px] md:text-[28px] font-bold text-white">
            Welcome Back!
          </h2>
          <p className="mt-2 text-white/60">
            To keep connected with us, please log in with your personal info.
          </p>
          <p className="mt- text-white/60">Don&apos;t have an account?</p>
          <NavLink
            to="/signup"
            className="mt-4 w-fit bg-white text-green py-2 px-6 rounded font-semibold hover:bg-white/80"
          >
            Sign Up
          </NavLink>
        </div>
        {/* Right Side (Form) */}
        <div className="w-full md:w-1/2 p-0 md:p-8">
          <h2 className="text-2xl font-semibold text-center mb-6">Log In</h2>

          <form onSubmit={handleSubmit}>
            {/* email Field */}
            <div className="mb-6">
              <label className="text-lightgray flex items-center mb-1 text-[15px]">
                <FaUser className="mr-2 mt-[2px]" /> Email
              </label>
              <input
                type="text"
                className={`w-full px-4 py-2 text-lightgray bg-green/10 border border-date/5 placeholder ${
                  errors.email ? "border-red-500" : "border-gray-300"
                } rounded focus:outline-none focus:ring-1 focus:ring-green`}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
              />
              {errors.email && (
                <small className="text-red-500">{errors.email}</small>
              )}
            </div>

            {/* Password Field */}
            <div className="mb-6">
              <label className="text-lightgray flex items-center mb-1 text-[15px]">
                <FaLock className="mr-2" /> Password
              </label>
              <input
                type="password"
                className={`w-full px-4 py-2 text-lightgray bg-green/10 border border-date/5 placeholder ${
                  errors.password ? "border-red-500" : "border-gray-300"
                } rounded focus:outline-none focus:ring-1 focus:ring-green`}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
              />
              {errors.password && (
                <small className="text-red-500">{errors.password}</small>
              )}
            </div>

            {/* Forgot Password */}
            <div className="flex justify-between items-center mb-6">
              <a
                href="/forgetpassword"
                className="text-sm text-green hover:underline"
              >
                Forgot Password?
              </a>
            </div>

            {/* API Error */}
            {errors.apiError && (
              <div className="text-red-500 text-sm mb-4">{errors.apiError}</div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-green text-white py-2 rounded hover:bg-green2 transition-all duration-200 focus:outline-none"
            >
              Log In
            </button>
          </form>

          <div className="flex md:hidden mt-2 mx-auto justify-center gap-x-2 items-center">
            <span>Don&apos;t have an account?</span>
            <NavLink
              to="/signup"
              className="-ml-1 w-fit mx-auto text-green rounded font-normal hover:bg-green2"
            >
              Sign Up
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
