import React from "react";
import { useNavigate } from "react-router-dom";
import NotFoundIcon from "../components/NotFoundIcon";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-green/10 text-black1 px-4">
      {/* Animated Icon */}
      <div className="relative mb-8 scale-75 sm:scale-95">
        <NotFoundIcon />
      </div>

      {/* Message */}
      <h1 className="text-3xl sm:text-5xl font-extrabold text-center text-red-400">
        404 - Page Not Found
      </h1>
      <p className="mt-4 text-center text-sm sm:text-base text-lightgray/80 leading-relaxed">
        Oops! This page has decayed into nothingness. <br /> Let’s get you back
        to safety!
      </p>

      {/* Call to Action */}
      <button
        onClick={() => navigate(-1)}
        className="mt-6 px-4 py-2 sm:px-6 sm:py-2 bg-green text-white font-semibold hover:bg-green2 text-sm sm:text-lg rounded-lg shadow-lg transition duration-300"
      >
        Go Back
      </button>
    </div>
  );
};

export default NotFound;
