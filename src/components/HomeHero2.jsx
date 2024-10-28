import React from "react";
import bg from "../assets/Hero bg.png";
import Button from "./Button";

const HomeHero2 = ({ homeData }) => {
  return (
    <div className="bg-black1 relative h-screen w-full overflow-hidden pb-20">
      {/* Background Image Layer */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-65 -mt-7 -mr-[12rem]"
        style={{
          backgroundImage: `url(${bg})`,
          transform: "scale(0.85)",
        }}
      ></div>

      {/* Text Overlay */}
      <div className="w-[60%] relative z-10 flex flex-col justify-center items-start h-full pl-16 mt-12 text-white">
        <h1 className="text-[30px] sm:text-[37px] md:text-[48px] lg:text-[53px] frank font-medium capitalize tracking-[-0.5px] leading-[36px] sm:leading-[46px] md:leading-[58px] lg:leading-[67px] sm:mb-5 drop-shadow-md">
          Stay ahead with real-time uranium news, price And analysis
        </h1>

        <div className="flex flex-col sm:flex-row gap-y-2 sm:gap-x-3 items-start sm:items-center mb-8 justify-start ml-1">
          <h1 className="text-lime1 capitalize font-semibold text-[14px] sm:text-[15px] md:text-[17px] lg:text-[19px] mt-4 md:mt-0">
            Spot Uranium:
          </h1>
          <h2 className="text-[13px] mt-[-7px] sm:mt-0 sm:text-[14px] md:text-[16px] lg:text-[17.5px] text-white/90 font-medium lato">
            {homeData?.spot_price || "Loading..."}
          </h2>
        </div>
        <Button text="Get Started" />
      </div>
    </div>
  );
};

export default HomeHero2;
