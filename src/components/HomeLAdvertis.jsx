import React from "react";

const HomeLAdvertis = () => {
  return (
    <div className="bg-gradient-to-br from-green2 to-green rounded-lg p-6 mt-4">
      <h2 className="text-white text-3xl font-semibold frank">
        Receive our <span className="text-lime2">FREE</span>
      </h2>
      <h2 className="text-lime2 frank text-3xl font-bold">Daily Newsletter.</h2>

      <div className="mt-6">
        <input
          type="email"
          placeholder="Enter your email address here"
          className="w-full px-4 py-[10px] rounded shadow text-gray-700 focus:outline-none"
        />
        <button className="w-full text-sm frank mt-2 bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-[10px] rounded transition-colors duration-200">
          SUBSCRIBE TODAY
        </button>
      </div>
    </div>
  );
};

export default HomeLAdvertis;
