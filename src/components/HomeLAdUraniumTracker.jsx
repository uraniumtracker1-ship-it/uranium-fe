import React, { useState } from "react";
import logo from "../assets/logodark.png";
import { Link } from "react-router-dom";

const HomeLAdUraniumTracker = () => {
  // Define state for email and loading
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate an API call or form submission
    setTimeout(() => {
      console.log(`Subscribed with email: ${email}`);
      setIsLoading(false);
      setEmail(""); // Clear email after submission
    }, 2000); // Simulate a delay
  };

  return (
    <div className="w-full rounded-lg bg-gradient-to-br from-green via-green2/90 to-green2/70 px-5 py-7 text-white animate-gradient-background">
      <div className="w-auto h-[60px] mx-auto">
        <img
          src={logo}
          alt="Uranium Tracker Logo"
          className="w-full h-full md:scale-125 object-contain"
        />
      </div>
      <h1 className="text-center text-xl font-semibold mt-4">
        Unlock Uranium Market Secrets - Join 10,000+ Smart Investors
      </h1>

      {/* Email Subscription Form */}
      <Link
        to="/signup"
        className={`flex justify-center items-center px-5 py-3 w-full mt-5 rounded-md bg-yellow-300 transition-all duration-300 ease-in-out hover:bg-yellow-300/90 text-black text-center font-semibold frank text-[15px] `}
      >
        Sign Up For Free
      </Link>

      {/* Add the animation CSS */}
      <style jsx>{`
        @keyframes gradientBackground {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }

        .animate-gradient-background {
          background-size: 200% 200%;
          animation: gradientBackground 4s ease infinite;
        }
      `}</style>
    </div>
  );
};

export default HomeLAdUraniumTracker;
