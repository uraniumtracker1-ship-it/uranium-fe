import { useEffect, useRef } from "react";
import gsap from "gsap";
import herovdo from "../assets/heroo.mp4";
import Button from "./Button";
import HomeLHeroSpotPrice from "./HomeLHeroSpotPrice";
import PageHeading from "./PageHeading";

const HomeLHero = () => {
  // Refs for GSAP animations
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

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden px-5 sm:px-8 md:px-20 lg:px-32 xl:px-40 w-full h-fit py-20 md:h-[65vh] flex items-center justify-start bg-black1 mb-14"
      aria-labelledby="hero-heading"
      role="banner"
    >
      {/* Background video and gradient overlay */}
      <div className="absolute inset-0" aria-hidden="true">
        <video
          ref={videoRef}
          src={herovdo}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="w-full h-full object-cover md:object-left pl-0 md:pl-0 opacity-80"
          aria-label="Background video showing uranium industry footage"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#0000002e] via-black1/50 to-black1/10"></div>
      </div>

      {/* Text content */}
      <div className="relative z-10 text-white w-full sm:w-[90%] md:w-[80%] lg:w-[76%]">
        <PageHeading
          text="Real-time Uranium Market Analysis Platform"
          id="hero-heading"
          className="text-[30px] sm:text-[37px] md:text-[48px] lg:text-[56px] frank font-extrabold capitalize tracking-[-1px] leading-[36px] sm:leading-[46px] md:leading-[58px] drop-shadow-md text-white mb-4"
        >
          Unlock Uranium Market Secrets with{" "}
          <span className="bg-gradient-to-b from-lime2 to-lime2/90 bg-clip-text text-transparent">
            Real-Time Intelligence & Exclusive Analysis
          </span>
        </PageHeading>

        <div className="" ref={paragraphRef} role="complementary" aria-label="Live uranium spot price information">
          <HomeLHeroSpotPrice />
        </div>

        {/* Button Wrapper for Animation */}
        <div ref={buttonWrapperRef}>
          <Button 
            text="Get Started" 
            href="/investments" 
            className="ml-1"
            aria-label="Get started with uranium investment tools and analysis"
          />
        </div>
      </div>
    </section>
  );
};

export default HomeLHero;
