import React, { useState } from "react";
import logo from "../assets/logodark.png";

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
        Stay ahead with real-time uranium news, price, and analysis
      </h1>

      {/* Email Subscription Form */}
      <form
        onSubmit={handleSubmit}
        className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 mt-6"
      >
        <input
          type="email"
          placeholder="E-mail address"
          className="p-4 py-2 rounded-l-sm w-full sm:w-56 border border-green-500 bg-transparent bg-white text-black placeholder-gray-600 placeholder:font-light focus:outline-none focus:ring-2 focus:ring-green-500 h-8 text-[13.3px]"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button
          type="submit"
          disabled={isLoading}
          className={`h-8 bg-yellow-500 px-6 rounded-r-sm bg-green-500 text-white font-semibold hover:bg-yellow-600 text-[14px] ${
            isLoading ? "cursor-not-allowed opacity-50" : ""
          }`}
        >
          {isLoading ? "Subscribing..." : "Sign Up Free"}
        </button>
      </form>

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
