import React from "react";

const HomeLPopularTools = () => {
  return (
    <div>
      {/* heading  */}
      <div className="flex justify-between border-b border-black1/20 pb-2 mb-6 lg:mb-12">
        <h2 className="flex items-center text-[1rem] md:text-[1.1rem] font-bold  text-black1/80 capitalize ">
          Popular Tools
        </h2>

        <a
          href="#"
          className="text-green hover:text-green2 text-sm font-bold frank"
        >
          view all &nbsp; >
        </a>
      </div>
    </div>
  );
};

export default HomeLPopularTools;
