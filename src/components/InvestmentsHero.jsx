import React, { useEffect, useRef } from "react";
import bg from "../assets/Herobglight.png";
import Button from "./Button";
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
    <div className="bg-white relative h-[95vh] w-full overflow-hidden pb-20 -mt-5">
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
        <h1 className="text-[24px] sm:text-[34px] md:text-[44px] lg:text-[53px] font-[700] capitalize tracking-[-0.5px] leading-[32px] sm:leading-[40px] md:leading-[50px] lg:leading-[60px] drop-shadow-md text-black1/90">
          Empower Your Portfolio with{" "}
          <span className="bg-gradient-to-b from-green to-green/80 bg-clip-text text-transparent">
            Uranium Investment Insights
          </span>
        </h1>

        <p className="w-full md:w-[95%] mt-4 font-normal text-lightgray text-[17px]">
          Stay informed with real-time data, market trends, and expert analysis
          to make confident investment decisions in the growing uranium sector.
        </p>

        {/* Button with GSAP ref */}
        {/* <div ref={buttonRef} className="mt-4 sm:mt-9">
          <Button text="Get Started" href="/investments" />
        </div> */}
      </div>
    </div>
  );
};

export default InvestmentsHero;
