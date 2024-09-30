import React from "react";

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  return (
    <div className="flex flex-wrap justify-center mt-4 space-x-1">
      {/* Left Arrow */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`mx-1 px-2 py-1 text-lime1 hover:text-lime2 transition-all duration-200 ease-in-out ${
          currentPage === 1 ? "opacity-50 cursor-not-allowed" : ""
        }`}
      >
        &lt;
      </button>

      {/* Page Numbers */}
      {Array.from({ length: totalPages }, (_, index) => (
        <button
          key={index + 1}
          onClick={() => onPageChange(index + 1)}
          className={`mx-1 px-2 py-1 text-sm sm:text-base ${
            currentPage === index + 1
              ? "bg-lime1 text-black"
              : "bg-transparent text-lime"
          } hover:bg-lime1 hover:text-black transition-all duration-200 ease-in-out`}
        >
          {index + 1}
        </button>
      ))}

      {/* Right Arrow */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`mx-1 px-2 py-1 text-lime1 hover:text-lime2 transition-all duration-200 ease-in-out ${
          currentPage === totalPages ? "opacity-50 cursor-not-allowed" : ""
        }`}
      >
        &gt;
      </button>
    </div>
  );
};

export default Pagination;
