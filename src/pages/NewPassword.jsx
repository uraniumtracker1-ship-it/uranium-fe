import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom"; // To get the token from the URL
import axiosInstance from "../api/axios";
import { toast } from "react-toastify";

const NewPassword = () => {
  const navigate = useNavigate();
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Get token from query params
  const { uid, token } = useParams();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!newPassword || !confirmPassword) {
      setError("All fields are required");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setError("");
    try {
      let data = {
        uid: uid,
        token: token,
        new_password: newPassword
      }

      const response = await axiosInstance.post(
        "auth/reset-password/",
        data,
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );

      if (response.data.message) {
        toast.success(response.data.message, {
          position: "top-right",
          autoClose: 3000
        });
        navigate("/login");
      } else {
        const errorData = await response.json();
        setError(errorData.message || "Failed to reset password");
      }
    } catch (err) {
      setError("Something went wrong. Please try again later.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="bg-green/10 w-full md:max-w-[50%] lg:w-[45%] border border-date/20 rounded-lg p-8">
        <h2 className="text-2xl font-bold text-center">Reset Your Password</h2>
        <form onSubmit={handleSubmit} className="mt-6">
          <div className="mb-4">
            <label className="block text-lightgray mb-1">New Password</label>
            <input
              type="password"
              className="w-full px-4 py-2 bg-white border border-gray-300 rounded focus:outline-none"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter your new password"
            />
          </div>

          <div className="mb-4">
            <label className="block text-lightgray mb-1">
              Confirm Password
            </label>
            <input
              type="password"
              className="w-full px-4 py-2 bg-white border border-gray-300 rounded focus:outline-none"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm your new password"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green text-white py-2 rounded hover:bg-green2"
          >
            Reset Password
          </button>
        </form>

        {/* Success or Error Message */}
        {message && (
          <p className="mt-4 text-green-500 text-center">{message}</p>
        )}
        {error && <p className="mt-4 text-red-500 text-center">{error}</p>}
      </div>
    </div>
  );
};

export default NewPassword;
