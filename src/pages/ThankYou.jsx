import React from "react";
import { useNavigate } from "react-router-dom";
import SEO from "../components/SEO";
const ThankYou = () => {
  const navigate = useNavigate();

  return (
    <div className="flex justify-center items-center min-h-screen bg-white">
      <SEO
        title="Email Verified | Secure Account Access"
        description="Your email has been successfully verified! You can now log in and access all features of your account."
        keywords="Email verification, Account verification, Secure login, Verified email, Access account, Successful verification"
        path="/thankyou"
      />

      <div className="bg-black2 p-8 rounded-lg w-full max-w-md text-center">
        <div className="mb-6">
          <div className="mx-auto w-16 h-16 bg-green rounded-full flex items-center justify-center">
            <svg
              className="w-8 h-8 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
        </div>
        <h1 className="text-[28px] font-bold text-black1/90 mb-6 frank">
          Email Verified Successfully!
        </h1>
        <p className="text-lightgray mb-8">
          Your email has been verified successfully. You can now access all
          features of your account.
        </p>
        <button
          onClick={() => navigate("/login")}
          className="bg-green text-white font-semibold px-6 py-3 rounded-sm hover:bg-green2 transition-all duration-300 w-full"
        >
          Continue to Login
        </button>
      </div>
    </div>
  );
};

export default ThankYou;
