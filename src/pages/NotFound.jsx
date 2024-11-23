// import React from "react";
// import { useNavigate } from "react-router-dom";
// import NotFoundIcon from "../components/NotFoundIcon";

// const NotFound = () => {
//   const navigate = useNavigate();

//   return (
//     <div className="flex flex-col items-center justify-center min-h-screen bg-green/10 text-black1 px-4">
//       {/* Animated Icon */}
//       <div className="relative mb-8 scale-75 sm:scale-95">
//         <NotFoundIcon />
//       </div>

//       {/* Message */}
//       <h1 className="text-3xl sm:text-5xl font-extrabold text-center text-red-400">
//         404 - Page Not Found
//       </h1>
//       <p className="mt-4 text-center text-sm sm:text-base text-lightgray/80 leading-relaxed">
//         Oops! This page has decayed into nothingness. <br /> Let’s get you back
//         to safety!
//       </p>

//       {/* Call to Action */}
//       <button
//         onClick={() => navigate(-1)}
//         className="mt-6 px-4 py-2 sm:px-6 sm:py-2 bg-green text-white font-semibold hover:bg-green2 text-sm sm:text-lg rounded-lg shadow-lg transition duration-300"
//       >
//         Go Back
//       </button>
//     </div>
//   );
// };

// export default NotFound;

import React from "react";
import { BsEmojiFrown } from "react-icons/bs";
import { useNavigate } from "react-router-dom";

const NotFoundPage = () => {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-green/5">
      {/* 404 with Emoji */}
      <div className="flex items-center text-6xl md:text-8xl font-bold mb-4">
        <span>4</span>
        <span className="mx-2 text-5xl md:text-7xl">
          <BsEmojiFrown />
        </span>
        <span>4</span>
      </div>

      {/* Title */}
      <h1 className="text-2xl md:text-3xl font-semibold mb-4">
        Oh No... We Lost This Page
      </h1>

      {/* Subtitle */}
      <p className="text-gray-500 mb-8 text-center">
        We suggest you go to go back while we fixing the problem.
      </p>

      {/* Button */}
      <button
        onClick={() => navigate(-1)}
        className="bg-green text-white px-6 py-2 rounded-md hover:bg-green2 transition-colors"
      >
        Go Back
      </button>
    </div>
  );
};

export default NotFoundPage;
