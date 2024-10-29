// import { useState } from "react";
// import { FaUser, FaLock } from "react-icons/fa";
// import { NavLink, useNavigate, useLocation } from "react-router-dom";
// import { toast } from "react-toastify"; // Import toast functions
// import "react-toastify/dist/ReactToastify.css"; // Import toast CSS
// import { useAuth } from "../hooks/useAuth"; // Import AuthContext
// import axiosInstance from "../api/axios";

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

//         console.log("login-response", response.data);

//         const accessToken = response.data.access;
//         const user = response.data.user;

//         // Store user and access token in localStorage
//         localStorage.setItem("auth", JSON.stringify({ accessToken, user }));

//         setAuth({ accessToken, user });

//         // Show success toast
//         toast.success("Login successful!", {
//           position: "top-right",
//           autoClose: 3000,
//         });

//         navigate(from, { replace: true });
//       } catch (error) {
//         console.log("login-error", error);
//         setErrors({
//           ...errors,
//           apiError: error.response?.data?.detail || "Failed to log in",
//         });
//       }
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center px-4">
//       <div className="bg-zinc-800/20 w-full max-w-[90%] md:max-w-[60%] rounded-lg shadow-lg p-8 md:flex">
//         {/* Left Side */}
//         <div className="hidden md:flex flex-col justify-center w-full md:w-1/2 bg-lime2 rounded-l-lg p-8 text-white">
//           <h2 className="text-[24px] md:text-[28px] font-bold">
//             Welcome Back!
//           </h2>
//           <p className="mt-2">
//             To keep connected with us, please log in with your personal info.
//           </p>
//           <p className="mt-1">Don&apos;t have an account?</p>
//           <NavLink
//             to="/signup"
//             className="mt-2 w-fit bg-white text-lime2 py-2 px-6 rounded font-semibold hover:bg-gray-200"
//           >
//             Sign Up
//           </NavLink>
//         </div>
//         {/* Right Side (Form) */}
//         <div className="w-full md:w-1/2 p-8">
//           <h2 className="text-2xl font-semibold text-center mb-6">Log In</h2>

//           <form onSubmit={handleSubmit}>
//             {/* email Field */}
//             <div className="mb-6">
//               <label className="text-zinc-300 flex items-center mb-1 text-[15px]">
//                 <FaUser className="mr-2 mt-[2px]" /> Email
//               </label>
//               <input
//                 type="text"
//                 className={`w-full px-4 py-2 text-white bg-zinc-800/50 placeholder ${
//                   errors.email ? "border-red-500" : "border-gray-300"
//                 } rounded focus:outline-none focus:ring-1 focus:ring-lime2`}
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
//               <label className="text-zinc-300 flex items-center mb-1 text-[15px]">
//                 <FaLock className="mr-2" /> Password
//               </label>
//               <input
//                 type="password"
//                 className={`w-full px-4 py-2 text-white bg-zinc-800/50 placeholder ${
//                   errors.password ? "border-red-500" : "border-gray-300"
//                 } rounded focus:outline-none focus:ring-1 focus:ring-lime2`}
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
//                 className="text-sm text-lime2 hover:underline"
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
//               className="w-full bg-lime2 text-white py-2 rounded hover:bg-green-600 focus:outline-none"
//             >
//               Log In
//             </button>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;

import { useState } from "react";
import { FaUser, FaLock } from "react-icons/fa";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify"; // Import toast functions
import "react-toastify/dist/ReactToastify.css"; // Import toast CSS
import { useAuth } from "../hooks/useAuth"; // Import AuthContext
import axiosInstance from "../api/axios";
import Button from "../components/Button";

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

  const { setAuth } = useAuth(); // Use login function from AuthContext

  // to redirect user back to the page they were trying to access before being redirected to login
  const from = location.state?.from?.pathname || "/";

  // Validation function
  const validate = () => {
    let valid = true;
    let emailError = "";
    let passwordError = "";

    if (!email) {
      emailError = "email is required";
      valid = false;
    }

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
          style: {
            top: "80px", // Adjust this value to move it further down from the top
            zIndex: 10000000, // Set your desired z-index value
          },
        });

        navigate(from, { replace: true });
      } catch (error) {
        console.log("login-error", error);
        if (error.message === "Session expired. Please login again.") {
          toast.error("Your session has expired. Please login again.");
        } else {
          setErrors({
            ...errors,
            apiError: error.response?.data?.detail || "Failed to log in",
          });
        }
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="bg-zinc-800/20 w-full max-w-[90%] md:max-w-[60%] rounded-lg shadow-lg p-8 md:flex">
        {/* Left Side */}
        <div className="hidden md:flex flex-col justify-center w-full md:w-1/2 bg-lime2 rounded-l-lg p-8 text-white">
          <h2 className="text-[24px] md:text-[28px] font-bold">
            Welcome Back!
          </h2>
          <p className="mt-2">
            To keep connected with us, please log in with your personal info.
          </p>
          <p className="mt-1">Don&apos;t have an account?</p>
          <NavLink
            to="/signup"
            className="mt-2 w-fit bg-white text-lime2 py-2 px-6 rounded font-semibold hover:bg-gray-200"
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
              <label className="text-zinc-300 flex items-center mb-1 text-[15px]">
                <FaUser className="mr-2 mt-[2px]" /> Email
              </label>
              <input
                type="text"
                className={`w-full px-4 py-2 text-white bg-zinc-800/50 placeholder ${
                  errors.email ? "border-red-500" : "border-gray-300"
                } rounded focus:outline-none focus:ring-1 focus:ring-lime2`}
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
              <label className="text-zinc-300 flex items-center mb-1 text-[15px]">
                <FaLock className="mr-2" /> Password
              </label>
              <input
                type="password"
                className={`w-full px-4 py-2 text-white bg-zinc-800/50 placeholder ${
                  errors.password ? "border-red-500" : "border-gray-300"
                } rounded focus:outline-none focus:ring-1 focus:ring-lime2`}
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
                className="text-sm text-lime2 hover:underline"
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
              className="w-full bg-lime2 text-black1 py-2 rounded hover:bg-white transition-all duration-200 focus:outline-none"
            >
              Log In
            </button>
            {/* <Button text="Log In" type="submit" className="w-full" /> */}
          </form>
          <div className="flex md:hidden mt-2 mx-auto justify-center gap-x-2 items-center">
            <span>Don&apos;t have an account?</span>
            <NavLink
              to="/signup"
              className="-ml-1 w-fit mx-auto text-lime2 rounded font-normal hover:bg-gray-200"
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
