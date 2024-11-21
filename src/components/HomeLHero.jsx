import { useEffect, useRef } from "react";
import gsap from "gsap";
import herovdo from "../assets/heroo.mp4";
import Button from "./Button";
import HomeLHeroSpotPrice from "./HomeLHeroSpotPrice";

const HomeLHero = ({ homeData }) => {
  // Create separate refs for each element
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const paragraphRef = useRef(null);
  const flexRef = useRef(null);
  const buttonWrapperRef = useRef(null); // New ref for button wrapper div
  const videoRef = useRef(null);

  useEffect(() => {
    // GSAP Timeline setup
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top 80%", // Adjust as necessary
      },
    });

    // Sequential animations for each element
    tl.from(titleRef.current, {
      opacity: 0,
      y: 50,
      duration: 1,
      ease: "power2.out",
    })
      .from(
        paragraphRef.current,
        { opacity: 0, y: 30, duration: 1, ease: "power2.out" },
        "-=0.8"
      )
      .from(
        flexRef.current,
        {
          opacity: 0,
          y: 40,
          duration: 1,
          ease: "power2.out",
        },
        ""
      )
      .from(
        buttonWrapperRef.current, // Animate the button wrapper div
        {
          opacity: 0,
          y: 30,
          duration: 1,
          ease: "power2.out",
        },
        "-=0.7"
      );

    // Background video subtle zoom
    gsap.from(videoRef.current, {
      scale: 1.1,
      duration: 1.5,
      ease: "power2.out",
    });
  }, []);

  // Display 'No data' if homeData is not available
  if (!homeData || Object.keys(homeData).length === 0) {
    return (
      <div className="relative overflow-hidden px-5 sm:px-8 md:px-20 lg:px-32 xl:px-40 w-full h-fit py-20 md:h-[50vh] flex items-center justify-center bg-black mb-14">
        <h2 className="text-white text-xl">No data available</h2>
      </div>
    );
  }

  return (
    <div
      ref={heroRef}
      className="relative overflow-hidden px-5 sm:px-8 md:px-20 lg:px-32 xl:px-40 w-full h-fit py-20 md:h-[65vh] flex items-center justify-start bg-black1 mb-14 "
    >
      {/* Background video and gradient overlay */}
      <div className="absolute inset-0">
        <video
          ref={videoRef}
          src={herovdo}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="w-full h-full object-cover md:object-left pl-0 md:pl-0 opacity-80"
        ></video>

        <div className="absolute inset-0 bg-gradient-to-r from-[#0000002e] via-black1/50 to-black1/10"></div>
      </div>

      {/* Text content */}
      <div className="relative z-10 text-white w-full sm:w-[90%] md:w-[80%] lg:w-[76%] ">
        <h1
          ref={titleRef}
          className="text-[30px] sm:text-[37px] md:text-[48px] lg:text-[56px] frank font-extrabold capitalize tracking-[-1px] leading-[36px] sm:leading-[46px] md:leading-[58px]  drop-shadow-md"
        >
          Stay ahead with real-time{" "}
          <span className="bg-gradient-to-b from-lime2 to-lime2/90 bg-clip-text text-transparent">
            uranium news, price And analysis
          </span>
        </h1>

        {/* <p
          ref={paragraphRef}
          className="w-full md:w-[93%] mt-4 font-normal text-white/70 text-[16px] mb-7"
        >
          Our expert analyses and real-time insights will empower you to
          navigate market fluctuations, identify emerging trends, and capitalize
          on new opportunities.
        </p> */}
        <div className="" ref={paragraphRef}>
          <HomeLHeroSpotPrice />
        </div>

        {/* <div
          ref={flexRef}
          className="flex flex-col sm:flex-row gap-y-2 sm:gap-x-3 items-start sm:items-center mb-6 justify-start ml-1 mt-4"
        >
          <h1 className="text-lime1 capitalize font-semibold text-[14px] sm:text-[15px] md:text-[17px] lg:text-[19px]">
            Spot Uranium:
          </h1>
          <h2 className="text-[13px] mt-[-7px] sm:mt-0 sm:text-[14px] md:text-[16px] lg:text-[17.5px] text-white/90 font-medium lato">
            {homeData?.spot_price || "Loading..."}
          </h2>
        </div> */}

        {/* Button Wrapper for Animation */}
        <div ref={buttonWrapperRef}>
          <Button text="Get Started" href="/investments" className="ml-1" />
        </div>
      </div>
    </div>
  );
};

export default HomeLHero;
