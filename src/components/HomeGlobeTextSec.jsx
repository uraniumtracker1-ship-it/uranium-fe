import React from "react";
import video from "../assets/globe.mp4";

const HomeGlobeTextSec = () => {
  return (
    <div className="relative w-full h-screen overflow-hidden -mt-28">
      {/* Background Video */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover opacity-40"
        src={video}
        autoPlay
        loop
        muted
      />

      {/* Text Overlay */}
      <div className="absolute top-[30%] md:top-[35%] w-full text-center">
        <h1 className="px-4 md:px-20 w-full md:w-[84%] mx-auto text-white text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl frank font-semibold drop-shadow-md leading-tight">
          Primary Mine Supply of 140-Million Pounds Was Significantly Trailing Behind Global Demand of Over 180-Million Pounds a Year.
        </h1>
        <p className="text-lime2 lato text-xs sm:text-sm md:text-[16px] lg:text-lg mt-3 md:mt-4">
          - Yellow Cake CEO, Oct 2024
        </p>
      </div>
    </div>
  );
};

export default HomeGlobeTextSec;
