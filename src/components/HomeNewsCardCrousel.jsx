import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const newsData = [
  {
    id: 1,
    title: "Hungry for Energy, Amazon, Google and Microsoft Turn to Nuclear Power",
    link: "https://www.nytimes.com/2024/10/16/business/energy-environment/amazon-google-microsoft-nuclear-energy.html",
    description: "Large technology companies are investing billions of dollars in nuclear energy as an emissions-free source of electricity for artificial intelligence and other businesses.",
    publisher: "The New York Times",
  },
  {
    id: 2,
    title: "Everyone Seems to Want Uranium Right Now",
    link: "https://www.bloomberg.com/opinion/articles/2024-01-19/personal-wealth-uranium-prices-keep-going-up-but-many-still-want-it?embedded-checkout=true",
    description: "Governments have finally grasped the need for nuclear power. But there just isn’t enough of the key element that’s needed for it.",
    publisher: "Bloomberg",
  },
  {
    id: 3,
    title: "Uranium prices could rally past 16-year highs as the world’s largest producer runs short",
    link: "https://www.cnbc.com/2024/01/25/worlds-largest-uranium-producer-is-running-short.html",
    description: "The uranium renaissance has a slight hitch: the world’s largest producer of the yellowcake is staring at a production snag over the next two years.",
    publisher: "CNBC",
  },
  {
    id: 4,
    title: "Uranium Is Finally Running Hot, and Miners Can’t Keep Up",
    link: "https://www.wsj.com/finance/commodities-futures/uranium-is-finally-running-hot-and-miners-cant-keep-up-e6a79367",
    description: "Supply setbacks have contributed to a surge in prices of the nuclear fuel to their highest level since 2008. ADELAIDE, Australia—Miners are struggling to get enough uranium out of the ground.",
    publisher: "WSJ",
  },
];

const HomeNewsCardCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const visibleItems = 3; // Number of items to show in the viewport
  const totalItems = newsData.length;

  // Handles the loop for continuous scrolling
  useEffect(() => {
    if (currentIndex === totalItems) {
      setTimeout(() => {
        setCurrentIndex(0);
      }, 0); // Instantly resets to start for seamless loop
    }
  }, [currentIndex, totalItems]);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => prevIndex + 1);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? totalItems - 1 : prevIndex - 1
    );
  };

  return (
    <div className="relative overflow-hidden py-6 w-[95%] max-w-[90%] mx-auto md:pt-20 pb-12">
      <h1 className="mx-auto w-[90%] text-lg md:text-[29px] frank font-bold text-center text-lime2 mb-8">
        Nuclear Revival
      </h1>

      {/* Gradient overlays on left and right */}
      <div className="absolute left-0 top-0 h-full w-1 md:w-24 bg-gradient-to-r from-black1 z-10 pointer-events-none"></div>
      <div className="absolute right-0 top-0 h-full w-1 md:w-24 bg-gradient-to-l from-black1 z-10 pointer-events-none"></div>

      {/* Carousel container */}
      <div className="flex justify-center items-center relative space-x-3 md:space-x-4">
        <button
          onClick={prevSlide}
          className="absolute left-0 z-20 bg-lime2 text-black1 flex justify-center items-center text-xs md:text-sm w-6 h-6 md:w-7 md:h-7 rounded-full hover:bg-zinc-800 hover:text-white"
        >
          <span className="mr-[2px]">◀</span>
        </button>

        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{
            transform: `translateX(-${
              (currentIndex % totalItems) * (100 / visibleItems)
            }%)`,
            width: `${((newsData.length * 2) / visibleItems) * 100}%`,
          }}
        >
          {[...newsData, ...newsData].map((news, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-[30%] sm:w-1/2 md:w-[33%] ml-2 md:mx-3 rounded-lg overflow-hidden border-b border-[#0E0E10] hover:border-lime2 bg-[#0E0E10] hover:bg-zinc-800/30 transition-all duration-200 p-4"
            >
              <Link target="_blank" to={news.link} className="block">
                <p className="text-white/40 text-xs md:text-sm mb-3 pb-3 border-b border-white/10">
                  {news.publisher}
                </p>
                <h3 className="text-[16px] md:text-[19px] font-semibold frank">
                  {news.title}
                </h3>
                <p className="text-white/40 text-xs md:text-sm font-normal mt-2">
                  {news.description}
                </p>
              </Link>
            </div>
          ))}
        </div>

        <button
          onClick={nextSlide}
          className="absolute right-0 z-20 bg-lime2 text-black1 flex justify-center items-center text-xs md:text-sm w-6 h-6 md:w-7 md:h-7 rounded-full hover:bg-zinc-800 hover:text-white"
        >
          <span className="ml-[2px]">▶</span>
        </button>
      </div>

      {/* Pagination dots */}
      <div className="flex justify-center space-x-2 mt-4">
        {newsData.map((_, index) => (
          <span
            key={index}
            className={`h-2 w-2 rounded-full ${
              currentIndex % totalItems === index ? "bg-lime2" : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HomeNewsCardCarousel;
