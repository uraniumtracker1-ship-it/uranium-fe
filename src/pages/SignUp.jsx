// import { useState } from "react";
// import { FaEnvelope, FaLock, FaUser } from "react-icons/fa";
// import { NavLink, useNavigate } from "react-router-dom";
// import API from "../api/auth"; // Axios instance
// import { useAuth } from "../hooks/useAuth";
// import axiosInstance from "../api/axios";
// import { toast } from "react-toastify";
// import Button from "../components/Button";

// const SignUp = () => {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [errors, setErrors] = useState({});
//   const navigate = useNavigate();
//   const { auth, setAuth } = useAuth(); // Use AuthContext

//   const validate = () => {
//     let valid = true;
//     let newErrors = {};

//     if (!name) {
//       newErrors.name = "Name is required";
//       valid = false;
//     }

//     if (!email) {
//       newErrors.email = "Email is required";
//       valid = false;
//     } else if (!/\S+@\S+\.\S+/.test(email)) {
//       newErrors.email = "Email address is invalid";
//       valid = false;
//     }

//     if (!password) {
//       newErrors.password = "Password is required";
//       valid = false;
//     } else if (password.length < 6) {
//       newErrors.password = "Password must be at least 6 characters";
//       valid = false;
//     }

//     if (password !== confirmPassword) {
//       newErrors.confirmPassword = "Passwords do not match";
//       valid = false;
//     }

//     setErrors(newErrors);
//     return valid;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (validate()) {
//       try {
//         const response = await axiosInstance.post("/auth/signup/", {
//           email,
//           name,
//           password,
//         });

//         // Show success toast
//         // toast.success(
//         //   "Signup successful! Please verify your email address to complete the registration.",
//         //   {
//         //     position: "top-right",
//         //     autoClose: 3000,
//         //   }
//         // );

//         navigate("/emailsent");
//       } catch (error) {
//         console.error("Error signing up:", error);
//         setErrors({
//           form:
//             error?.response?.data?.email[0] ??
//             "Failed to sign up. Please try again.",
//         });
//       }
//     }
//   };

//   return (
//     <div className="flex justify-center items-center min-h-screen bg-green/20">
//       <div className="bg-white border border-date/10 w-full max-w-[90%] md:max-w-[60%] rounded-lg p-8 md:flex">
//         {/* Left Side */}
//         <div className="hidden md:flex flex-col justify-center w-full md:w-1/2 bg-green rounded-l-lg p-8 text-black1/90">
//           <h2 className="text-[24px] md:text-[28px] font-bold text-white">
//             Join Us Today!
//           </h2>
//           <p className="mt-2 text-white/60">
//             Create an account and start your journey with us. It’s quick and
//             easy!
//           </p>
//           <p className="mt- text-white/60">Already have an account?</p>
//           <NavLink
//             to="/login"
//             className="mt-4 w-fit bg-white text-green py-2 px-6 rounded font-semibold hover:bg-white/80"
//           >
//             Login
//           </NavLink>
//         </div>
//         {/* Right Side (Form) */}
//         <form
//           onSubmit={handleSubmit}
//           className="bg-black2 sm:p-6 rounded-lg  w-full max-w-md"
//         >
//           <h2 className="text-2xl font-semibold text-center mb-6">Sign Up</h2>
//           {errors.form && <p className="text-red-500 mb-4">{errors.form}</p>}
//           <div className="mb-4">
//             <label
//               htmlFor="name"
//               className="text-lightgray flex items-center mb-1 text-[15px]"
//             >
//               <FaUser className="mr-2 mt-[2px]" /> Name
//             </label>

//             <input
//               type="text"
//               id="name"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               className="w-full px-4 py-2 text-lightgray bg-green/10 border border-date/5 placeholder rounded focus:outline-none focus:ring-1 focus:ring-green border-gray-300"
//               placeholder="Enter name"
//             />
//             {errors.name && <p className="text-red-500 mt-1">{errors.name}</p>}
//           </div>
//           <div className="mb-4">
//             <label
//               htmlFor="email"
//               className="text-lightgray flex items-center mb-1 text-[15px]"
//             >
//               <FaEnvelope className="mr-2 mt-[2px]" /> Email
//             </label>

//             <input
//               type="email"
//               id="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               className="w-full px-4 py-2 text-lightgray bg-green/10 border border-date/5 placeholder rounded focus:outline-none focus:ring-1 focus:ring-green border-gray-300"
//               placeholder="Enter email"
//             />

//             {errors.email && (
//               <p className="text-red-500 mt-1">{errors.email}</p>
//             )}
//           </div>
//           <div className="mb-4">
//             <label
//               htmlFor="password"
//               className="text-lightgray flex items-center mb-1 text-[15px]"
//             >
//               <FaLock className="mr-2 mt-[2px]" /> Password
//             </label>

//             <input
//               type="password"
//               id="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               className="w-full px-4 py-2 text-lightgray bg-green/10 border border-date/5 placeholder rounded focus:outline-none focus:ring-1 focus:ring-green border-gray-300"
//               placeholder="Enter password"
//             />
//             {errors.password && (
//               <p className="text-red-500 mt-1">{errors.password}</p>
//             )}
//           </div>
//           <div className="mb-4">
//             <label
//               htmlFor="confirmPassword"
//               className="text-lightgray flex items-center mb-1 text-[15px]"
//             >
//               <FaLock className="mr-2 mt-[2px]" /> Confirm Password
//             </label>

//             <input
//               type="password"
//               id="confirmPassword"
//               value={confirmPassword}
//               onChange={(e) => setConfirmPassword(e.target.value)}
//               className="w-full px-4 py-2 text-lightgray bg-green/10 border border-date/5 placeholder rounded focus:outline-none focus:ring-1 focus:ring-green border-gray-300"
//               placeholder="Confirm password"
//             />
//             {errors.confirmPassword && (
//               <p className="text-red-500 mt-1">{errors.confirmPassword}</p>
//             )}
//           </div>
//           <button
//             type="submit"
//             className="bg-green text-white font-semibold px-4 py-2 rounded-sm hover:bg-green2 transition-all duration-300 w-full"
//           >
//             Sign Up
//           </button>
//           <div className="flex md:hidden mt-2 mx-auto justify-center gap-x-2 items-center">
//             <span>Already have an account?</span>
//             <NavLink
//               to="/login"
//               className="-ml-1 w-fit mx-auto text-green rounded font-normal hover:bg-green2"
//             >
//               Login
//             </NavLink>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default SignUp;

import { useState } from "react";
import { FaEnvelope, FaLock, FaUser } from "react-icons/fa";
import { NavLink, useNavigate } from "react-router-dom";
import API from "../api/auth"; // Axios instance
import { useAuth } from "../hooks/useAuth";
import axiosInstance from "../api/axios";
import { toast } from "react-toastify";
import Button from "../components/Button";

const SignUp = () => {
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isAccreditedInvestor, setIsAccreditedInvestor] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const { auth, setAuth } = useAuth(); // Use AuthContext

  const validate = () => {
    let valid = true;
    let newErrors = {};

    if (!name) {
      newErrors.name = "Name is required";
      valid = false;
    }

    if (!username) {
      newErrors.username = "Username is required";
      valid = false;
    } else if (username.length < 3) {
      newErrors.username = "Username must be at least 3 characters";
      valid = false;
    }

    if (!email) {
      newErrors.email = "Email is required";
      valid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Email address is invalid";
      valid = false;
    }

    if (!password) {
      newErrors.password = "Password is required";
      valid = false;
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
      valid = false;
    }

    if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
      valid = false;
    }

    if (!isAccreditedInvestor) {
      newErrors.isAccreditedInvestor =
        "You must confirm you are an accredited investor";
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validate()) {
      try {
        const response = await axiosInstance.post("/auth/signup/", {
          email,
          name,
          username,
          password,
        });

        navigate("/emailsent");
      } catch (error) {
        console.error("Error signing up:", error);
        setErrors({
          form:
            error?.response?.data?.email[0] ??
            error?.response?.data?.username?.[0] ??
            "Failed to sign up. Please try again.",
        });
      }
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-green/20">
      <div className="bg-white border border-date/10 w-full max-w-[90%] md:max-w-[60%] rounded-lg p-8 md:flex">
        {/* Left Side */}
        <div className="hidden md:flex flex-col justify-center w-full md:w-1/2 bg-green rounded-l-lg p-8 text-black1/90">
          <h2 className="text-[24px] md:text-[28px] font-bold text-white">
            Join Us Today!
          </h2>
          <p className="mt-2 text-white/60">
            Create an account and start your journey with us. It's quick and
            easy!
          </p>
          <p className="mt- text-white/60">Already have an account?</p>
          <NavLink
            to="/login"
            className="mt-4 w-fit bg-white text-green py-2 px-6 rounded font-semibold hover:bg-white/80"
          >
            Login
          </NavLink>
        </div>
        {/* Right Side (Form) */}
        <form
          onSubmit={handleSubmit}
          className="bg-black2 sm:p-6 rounded-lg  w-full max-w-md"
        >
          <h2 className="text-2xl font-semibold text-center mb-6">Sign Up</h2>
          {errors.form && <p className="text-red-500 mb-4">{errors.form}</p>}
          <div className="mb-4">
            <label
              htmlFor="name"
              className="text-lightgray flex items-center mb-1 text-[15px]"
            >
              <FaUser className="mr-2 mt-[2px]" /> Name
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 text-lightgray bg-green/10 border border-date/5 placeholder rounded focus:outline-none focus:ring-1 focus:ring-green border-gray-300"
              placeholder="Enter name"
            />
            {errors.name && <p className="text-red-500 mt-1">{errors.name}</p>}
          </div>
          <div className="mb-4">
            <label
              htmlFor="username"
              className="text-lightgray flex items-center mb-1 text-[15px]"
            >
              <FaUser className="mr-2 mt-[2px]" /> Username
            </label>

            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-2 text-lightgray bg-green/10 border border-date/5 placeholder rounded focus:outline-none focus:ring-1 focus:ring-green border-gray-300"
              placeholder="Enter username"
            />
            {errors.username && (
              <p className="text-red-500 mt-1">{errors.username}</p>
            )}
          </div>
          <div className="mb-4">
            <label
              htmlFor="email"
              className="text-lightgray flex items-center mb-1 text-[15px]"
            >
              <FaEnvelope className="mr-2 mt-[2px]" /> Email
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 text-lightgray bg-green/10 border border-date/5 placeholder rounded focus:outline-none focus:ring-1 focus:ring-green border-gray-300"
              placeholder="Enter email"
            />
            {errors.email && (
              <p className="text-red-500 mt-1">{errors.email}</p>
            )}
          </div>
          <div className="mb-4">
            <label
              htmlFor="password"
              className="text-lightgray flex items-center mb-1 text-[15px]"
            >
              <FaLock className="mr-2 mt-[2px]" /> Password
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 text-lightgray bg-green/10 border border-date/5 placeholder rounded focus:outline-none focus:ring-1 focus:ring-green border-gray-300"
              placeholder="Enter password"
            />
            {errors.password && (
              <p className="text-red-500 mt-1">{errors.password}</p>
            )}
          </div>
          <div className="mb-4">
            <label
              htmlFor="confirmPassword"
              className="text-lightgray flex items-center mb-1 text-[15px]"
            >
              <FaLock className="mr-2 mt-[2px]" /> Confirm Password
            </label>
            <input
              type="password"
              id="confirmPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-4 py-2 text-lightgray bg-green/10 border border-date/5 placeholder rounded focus:outline-none focus:ring-1 focus:ring-green border-gray-300"
              placeholder="Confirm password"
            />
            {errors.confirmPassword && (
              <p className="text-red-500 mt-1">{errors.confirmPassword}</p>
            )}
          </div>
          <div className="flex items-center gap-2 mb-2">
            <input
              type="checkbox"
              name="accreditedInvestor"
              className="h-4 w-4 text-green"
              checked={isAccreditedInvestor}
              onChange={(e) => setIsAccreditedInvestor(e.target.checked)}
            />
            <label className="text-lightgray text-sm">
              I am an
              <a
                href="https://www.sec.gov/resources-small-businesses/capital-raising-building-blocks/accredited-investors"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 hover:underline ml-1"
              >
                accredited investor
              </a>
            </label>
          </div>
          {errors.isAccreditedInvestor && (
            <p className="text-red-500 mt-1">{errors.isAccreditedInvestor}</p>
          )}
          <button
            type="submit"
            className="bg-green text-white font-semibold px-4 py-2 rounded-sm hover:bg-green2 transition-all duration-300 w-full"
          >
            Sign Up
          </button>
          <div className="flex md:hidden mt-2 mx-auto justify-center gap-x-2 items-center">
            <span>Already have an account?</span>
            <NavLink
              to="/login"
              className="-ml-1 w-fit mx-auto text-green rounded font-normal hover:bg-green2"
            >
              Login
            </NavLink>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
