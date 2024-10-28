import React, { useEffect, useRef } from "react";
import bg from "../assets/Hero bg.png";
import Button from "./Button";
import { gsap } from "gsap";

const HomeHero2 = ({ homeData }) => {
  // References for GSAP animations
  const bgRef = useRef(null);
  const textRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    // GSAP timeline for background image scaling and opacity
    gsap.fromTo(
      bgRef.current,
      { scale: 0.7, opacity: 0 },
      {
        scale: 0.9,
        opacity: 1,
        duration: 1.5,
        ease: "power3.out",
      }
    );

    // GSAP timeline for text content animation
    gsap.fromTo(
      textRef.current,
      { x: -50, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1.2,
        delay: 0.5,
        ease: "power3.out",
      }
    );

    // GSAP animation for the button
    gsap.fromTo(
      buttonRef.current,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        delay: 1,
        ease: "power3.out",
      }
    );
  }, []);

  return (
    <div className="bg-black1 relative h-screen w-full overflow-hidden pb-20">
      {/* Background Image Layer */}
      <div
        ref={bgRef}
        className="absolute inset-0 bg-cover bg-center opacity-60 transform scale-[0.75] md:scale-[0.85] lg:scale-[0.95] pr-40 md:-mr-20"
        style={{
          backgroundImage: `url(${bg})`,
        }}
      ></div>

      {/* Text Overlay */}
      <div
        ref={textRef}
        className="relative z-10 flex flex-col justify-center items-start h-full px-6 md:px-16 text-white w-full lg:w-[60%]"
      >
        <h1 className="text-[24px] sm:text-[34px] md:text-[44px] lg:text-[53px] font-[500] capitalize tracking-[-0.5px] leading-[32px] sm:leading-[40px] md:leading-[50px] lg:leading-[60px] drop-shadow-md">
          Stay ahead with real-time{" "}
          <span className="bg-gradient-to-b from-lime2 to-lime1/50 bg-clip-text text-transparent">
            uranium news, price And analysis
          </span>
        </h1>

        <p className="mt-2 font-normal text-white/70 text-[16px]">
          Our expert analyses and real-time insights will empower you to
          navigate market fluctuations, identify emerging trends, and capitalize
          on new opportunities.
        </p>

        <div className="flex flex-col sm:flex-row gap-y-2 sm:gap-x-3 items-start sm:items-center mt-6">
          <h1 className="text-lime1 capitalize font-semibold text-[14px] sm:text-[15px] md:text-[17px] lg:text-[19px]">
            Spot Uranium:
          </h1>
          <h2 className="text-[13px] sm:text-[14px] md:text-[16px] lg:text-[17.5px] text-white/90 font-medium">
            {homeData?.spot_price || "Loading..."}
          </h2>
        </div>

        {/* Button with GSAP ref */}
        <div ref={buttonRef} className="mt-4 sm:mt-9">
          <Button text="Get Started" href="/investments" />
        </div>
      </div>
    </div>
  );
};

export default HomeHero2;
