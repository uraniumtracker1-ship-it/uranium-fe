import React, { useEffect, useRef } from "react";
import bg from "../assets/Herobglight.png";
import { gsap } from "gsap";

const InvestmentsHero = ({ homeData }) => {
  // References for GSAP animations
  const bgRef = useRef(null);
  const textRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    // GSAP timeline for background image scaling and opacity
    gsap.fromTo(
      bgRef.current,
      { scale: 0.5, opacity: 0 }, // Smaller initial scale
      {
        scale: 0.7, // Final scale to make it a bit smaller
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
    <div className="bg-white relative h-[75vh] md:h-[65vh] w-full overflow-hidden ">
      {/* Background Image Layer */}
      <div
        ref={bgRef}
        className="absolute inset-0 bg-cover bg-center opacity-60 transform scale-[0.8] md:scale-[0.8] lg:scale-[0.7] pr-10 md:-mr-10 -mt-[10rem]"
        style={{
          backgroundImage: `url(${bg})`,
        }}
      ></div>

      {/* Text Overlay */}
      <div
        ref={textRef}
        className="relative  lg:-mt-7 z-10 flex flex-col justify-center items-start h-full px-6 md:px-16 text-white w-full lg:w-[60%] pb-20 "
      >
        <h1 className="text-[24px] sm:text-[34px] md:text-[40px] lg:text-[50px] font-[700] capitalize tracking-[-0.5px] leading-[32px] sm:leading-[40px] md:leading-[50px] lg:leading-[60px] drop-shadow-md text-black1/90">
          Master Uranium Investments with{" "}
          <span className="bg-gradient-to-b from-green to-green/80 bg-clip-text text-transparent">
            Professional-Grade Market Intelligence
          </span>
        </h1>

        <p className="w-full md:w-[95%] mt-4 font-normal text-lightgray text-[17px]">
          Discover hidden opportunities, track insider moves, and make confident investment decisions with exclusive uranium market data trusted by professionals worldwide.
        </p>
      </div>
    </div>
  );
};

export default InvestmentsHero;
