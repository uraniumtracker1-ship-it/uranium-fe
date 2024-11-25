import React, { useState, useEffect } from "react";
import { MdArrowForward, MdArrowBack } from "react-icons/md";
import { Link } from "react-router-dom";
import us from "../assets/flag_images/us.png";
import china from "../assets/flag_images/china.png";
import sweden from "../assets/flag_images/sweden.png";
import europe from "../assets/flag_images/europe.png";
import poland from "../assets/flag_images/poland.png";
import japan from "../assets/flag_images/japan.png";
import vietnam from "../assets/flag_images/vietnam.png";
import taiwan from "../assets/flag_images/taiwan.png";
import uae from "../assets/flag_images/uae.png";
import swiss from "../assets/flag_images/swiss.png";
import italy from "../assets/flag_images/italy.png";
import uk from "../assets/flag_images/uk.png";
import jamaica from "../assets/flag_images/jamaica.png";

const carouselData = [
  {
    title: "U.S. Sets Targets to Triple Nuclear Energy Capacity by 2050",
    date: "Nov 12, 2024",
    image: us,
    link: "https://www.energy.gov/ne/articles/us-sets-targets-triple-nuclear-energy-capacity-2050",
  },
  {
    title: "China authorises 11 new nuclear reactors in $31bn investment",
    date: "Aug 21, 2024",
    image: china,
    link: "https://www.power-technology.com/news/china-authorises-11-new-nuclear-reactors-in-31bn-investment/",
  },
  {
    title:
      "Sweden / Uniper To Study Possibility Of Operating Oskarshamn-3 Nuclear Plant For 80 Years",
    date: "Sept 12, 2024",
    image: sweden,
    link: "https://www.nucnet.org/news/uniper-to-study-possibility-of-operating-oskarshamn-3-nuclear-plant-for-80-years-9-4-2024",
  },
  {
    title:
      "Europe's SMR Alliance Endorses Nine Nuclear Projects in Push for 2030s Deployment",
    date: "Oct 14, 2024",
    image: europe,
    link: "https://www.nucnet.org/news/uniper-to-study-possibility-of-operating-oskarshamn-3-nuclear-plant-for-80-years-9-4-2024",
  },
  {
    title: "Poland commits $1.2bn for maiden nuclear power plant",
    date: "Aug 26, 2024",
    image: poland,
    link: "https://www.power-technology.com/news/poland-maiden-nuclear-power-plant/",
  },
  {
    title: "Japan looks to nuclear energy to power AI-powered datacenter boom",
    date: "Nov 20, 2024",
    image: japan,
    link: "https://www.theregister.com/2024/11/20/hokkaido_electric_power_nuclear_datacenter_ambition/#:~:text=Saito%20referred%20to%20Japan's%20other,important%2C%E2%80%9D%20extolled%20the%20president.",
  },
  {
    title:
      "Vietnam / Prime Minister Has Asked For Restart Of Nuclear Power Programme, Say Reports",
    date: "Nov 18, 2024",
    image: vietnam,
    link: "https://www.nucnet.org/news/prime-minister-has-asked-for-restart-of-nuclear-power-programme-say-reports-11-1-2024?mkt_tok=NzY2LVdCTC04NzcAAAGW6L1XvfdT5wMmLhjb50rhPm3OvexQlONLOncrGgAWBBIHDrsMlPQ0jPdgctaILrQnx0WZHlpu2m6SwX-6TExuIrNJ__0Ku39ajCxxwXT2Zg",
  },
  {
    title: "Taiwan Signals Openness to Nuclear Power Amid Surging AI Demand",
    date: "Oct 21, 2024",
    image: taiwan,
    link: "https://www.bloomberg.com/news/articles/2024-10-20/taiwan-signals-openness-to-nuclear-power-amid-surging-ai-demand",
  },
  {
    title: "Exclusive: UAE planning second nuclear power plant, sources say",
    date: "Apr 26, 2024",
    image: uae,
    link: "https://www.reuters.com/business/energy/uae-planning-second-nuclear-power-plant-sources-say-2024-04-26/",
  },
  {
    title: "Swiss Plan to Allow Construction of New Nuclear Plants",
    date: "Oct 26, 2024",
    image: swiss,
    link: "https://www.bloomberg.com/news/articles/2024-08-28/switzerland-plans-to-allow-construction-of-new-nuclear-plants",
  },
  {
    title: "Italy Lays Groundwork For Return To Nuclear Power",
    date: "Oct 21, 2024",
    image: italy,
    link: "https://www.barrons.com/amp/news/italy-lays-groundwork-for-return-to-nuclear-power-fd7a9240",
  },
  {
    title: "UK government planning nuclear site in Scotland - Jack",
    date: "May 16, 2024",
    image: uk,
    link: "https://www.bbc.com/news/articles/c9eze1dzy5no",
  },
  {
    title: "Jamaica signs MoU to advance nuclear adoption",
    date: "Oct 24, 2024",
    image: jamaica,
    link: "https://world-nuclear-news.org/articles/jamaica-signs-mou-to-advance-nuclear-adoption",
  },
];

const HomeLArticleCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) =>
        prev === carouselData.length - 1 ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const handlePrevSlide = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? carouselData.length - 1 : prev - 1
    );
  };

  const handleNextSlide = () => {
    setCurrentSlide((prev) =>
      prev === carouselData.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className=" mt-6 sm:mt-12">
      <h1 className="text-[1.4rem] md:text-[1.7rem] font-bold frank text-center">
        A Worldwide Shift to Nuclear
      </h1>
      <div className="w-[30%] md:w-[16%] h-[3px] bg-green mt-[6px] rounded-lg mx-auto"></div>
      <div className="w-full max-w-[57rem] px-6 sm:px-8 lg:px-10 mx-auto bg-gradient-to-b md:bg-gradient-to-r from-green/20 via-slate-100/40 to-white p-6 lg:p-8 pb-16 mt-7">
        {/* Main container */}
        <div className="relative min-h-[200px]">
          {/* Slides */}
          <div className="relative overflow-hidden">
            {carouselData.map((slide, index) => (
              <div
                key={index}
                className={`transition-all duration-500 ease-in-out ${
                  index === currentSlide ? "opacity-100" : "opacity-0"
                } ${
                  index === currentSlide ? "relative" : "absolute top-0 left-0"
                }`}
              >
                <Link
                  to={slide.link}
                  target="_blank"
                  className="flex flex-col sm:flex-row gap-4 sm:gap-8 items-start pt-3"
                >
                  {/* Text content */}
                  <div className="flex-1">
                    {slide.link ? (
                      <a
                        href={slide.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xl sm:text-[1.7rem] pr-4 font-bold frank text-black1/90 mb-2 sm:mb-4"
                      >
                        {slide.title}
                      </a>
                    ) : (
                      <p className="text-xl sm:text-[1.7rem] pr-4 font-bold frank text-black1/90 mb-2 sm:mb-4">
                        {slide.title}
                      </p>
                    )}
                    {/* Optional description */}
                    {slide.date && (
                      <p className="text-sm sm:text-date text-gray-600 mt-1 sm:mt-2">
                        {slide.date}
                      </p>
                    )}
                    {/* Counter */}
                    <div className="text-xs sm:text-sm text-gray-600 mt-4">
                      {currentSlide + 1} / {carouselData.length}
                    </div>
                  </div>

                  {/* Image */}
                  <div
                    className={` w-40 h-24 sm:w-60 sm:h-36 lg:w-80 lg:h-48 flex-shrink-0 ${
                      slide.image === china
                        ? "scale-x-125 scale-[1.3]"
                        : "scale-110"
                    } ${slide.image === sweden ? "scale-[1.1]" : "scale-110"} ${
                      slide.image === swiss ? "scale-[0.9]" : "scale-110"
                    } ${slide.image === italy ? "scale-[1.1]" : "scale-110"} ${
                      slide.image === taiwan ? "scale-[0.9]" : "scale-110"
                    }`}
                  >
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="w-full h-full object-cover rounded"
                    />
                  </div>
                </Link>
              </div>
            ))}
          </div>

          {/* Navigation arrows */}
          <div className="absolute -bottom-8 sm:-bottom-12 right-0 flex gap-2">
            <button
              onClick={handlePrevSlide}
              className="p-2 hover:bg-gray-100 bg-green/20 rounded-full transition-colors"
              aria-label="Previous slide"
            >
              <MdArrowBack className="w-4 h-4 text-gray-600" />
            </button>
            <button
              onClick={handleNextSlide}
              className="p-2 hover:bg-gray-100 bg-green/20 rounded-full transition-colors"
              aria-label="Next slide"
            >
              <MdArrowForward className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeLArticleCarousel;
