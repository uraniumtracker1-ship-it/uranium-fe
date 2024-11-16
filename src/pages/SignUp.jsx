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
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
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
          password,
        });

        // Show success toast
        // toast.success(
        //   "Signup successful! Please verify your email address to complete the registration.",
        //   {
        //     position: "top-right",
        //     autoClose: 3000,
        //   }
        // );

        navigate("/emailsent");
      } catch (error) {
        console.error("Error signing up:", error);
        setErrors({
          form:
            error?.response?.data?.email[0] ??
            "Failed to sign up. Please try again.",
        });
      }
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-green/20">
      <form
        onSubmit={handleSubmit}
        className="bg-black2 p-6 rounded-lg  w-full max-w-md"
      >
        <h1 className="text-[28px]  font-bold text-black1/90 mb-6 frank">
          Sign Up
        </h1>
        {errors.form && <p className="text-red-500 mb-4">{errors.form}</p>}
        <div className="mb-4">
          <label htmlFor="name" className="block text-lightgray mb-2">
            Name
          </label>
          <div className="flex items-center bg-white rounded-md border border-zinc-700/30 shadow-sm">
            <FaUser className="text-zinc-400 mx-2 mr-3" />
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full ml-[-5px] p-2 bg-transparent placeholder  text-lightgray rounded-sm outline-none"
              placeholder="Enter name"
            />
          </div>
          {errors.name && <p className="text-red-500 mt-1">{errors.name}</p>}
        </div>
        <div className="mb-4">
          <label htmlFor="email" className="block text-lightgray mb-2">
            Email
          </label>
          <div className="flex items-center bg-white rounded-md border border-zinc-700/30 shadow-sm">
            <FaEnvelope className="text-zinc-400 mx-2 mr-3" />
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full ml-[-5px] p-2 bg-transparent placeholder  text-lightgray rounded-sm outline-none"
              placeholder="Enter email"
            />
          </div>
          {errors.email && <p className="text-red-500 mt-1">{errors.email}</p>}
        </div>
        <div className="mb-4">
          <label htmlFor="password" className="block text-lightgray mb-2">
            Password
          </label>
          <div className="flex items-center bg-white rounded-md border border-zinc-700/30 shadow-sm">
            <FaLock className="text-zinc-400 mx-2 mr-3" />
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full ml-[-5px] p-2 bg-transparent placeholder  text-lightgray rounded-sm outline-none"
              placeholder="Enter password"
            />
          </div>
          {errors.password && (
            <p className="text-red-500 mt-1">{errors.password}</p>
          )}
        </div>
        <div className="mb-4">
          <label
            htmlFor="confirmPassword"
            className="block text-lightgray mb-2"
          >
            Confirm Password
          </label>
          <div className="flex items-center bg-white rounded-md border border-zinc-700/30 shadow-sm">
            <FaLock className="text-zinc-400 mx-2 mr-3" />
            <input
              type="password"
              id="confirmPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full ml-[-5px] p-2 bg-transparent placeholder  text-lightgray rounded-sm outline-none"
              placeholder="Confirm password"
            />
          </div>
          {errors.confirmPassword && (
            <p className="text-red-500 mt-1">{errors.confirmPassword}</p>
          )}
        </div>
        <button
          type="submit"
          className="bg-green text-white font-semibold px-4 py-2 rounded-sm hover:bg-green2 transition-all duration-300 w-full"
        >
          Sign Up
        </button>
        {/* <Button
          text="Sign Up"
          onClick={handleSubmit}
          className="bg-green text-black font-semibold w-full"
        /> */}

        <div className="mt-4 text-lightgray text-center">
          Already have an account?{" "}
          <NavLink to="/login" className="text-green hover:underline">
            Log in
          </NavLink>
        </div>
      </form>
    </div>
  );
};

export default SignUp;
