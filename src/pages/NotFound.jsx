import React from "react";
import { BsEmojiFrown } from "react-icons/bs";
import { useNavigate } from "react-router-dom";
import SEO from "../components/SEO";

const NotFoundPage = () => {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-green/5">
      <SEO
        title="404 Not Found | Page Doesn't Exist"
        description="Oops! The page you are looking for doesn't exist. It may have been moved, deleted, or the URL may be incorrect."
        keywords="404 error, Page not found, Broken link, Invalid URL, Missing page, Website error"
      />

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
