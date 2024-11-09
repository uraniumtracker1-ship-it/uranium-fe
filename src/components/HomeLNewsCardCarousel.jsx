import React from "react";
import { Link } from "react-router-dom";
import NYT from "../assets/Article_Logos/NYT.png";
import Bloomberg from "../assets/Article_Logos/Bloomberg.png";
import CNBC from "../assets/Article_Logos/CNBC3.png";
import WSJ from "../assets/Article_Logos/WSJ.png";

const newsData = [
  {
    id: 1,
    title:
      "Hungry for Energy, Amazon, Google and Microsoft Turn to Nuclear Power",
    link: "https://www.nytimes.com/2024/10/16/business/energy-environment/amazon-google-microsoft-nuclear-energy.html",
    description:
      "Large technology companies are investing billions of dollars in nuclear energy as an emissions-free source of electricity for artificial intelligence and other businesses.",
    publisher: "The New York Times",
    logo: NYT,
    logoHeight: "24px",
  },
  {
    id: 2,
    title: "Everyone Seems to Want Uranium Right Now",
    link: "https://www.bloomberg.com/opinion/articles/2024-01-19/personal-wealth-uranium-prices-keep-going-up-but-many-still-want-it?embedded-checkout=true",
    description:
      "Governments have finally grasped the need for nuclear power. But there just isn't enough of the key element that's needed for it.",
    publisher: "Bloomberg",
    logo: Bloomberg,
    logoHeight: "23px",
  },
  {
    id: 3,
    title:
      "Uranium prices could rally past 16-year highs as the world's largest producer runs short",
    link: "https://www.cnbc.com/2024/01/25/worlds-largest-uranium-producer-is-running-short.html",
    description:
      "The uranium renaissance has a slight hitch: the world's largest producer of the yellowcake is staring at a production snag over the next two years.",
    publisher: "CNBC",
    logo: CNBC,
    logoHeight: "30px",
  },
  {
    id: 4,
    title: "Uranium Is Finally Running Hot, and Miners Can't Keep Up",
    link: "https://www.wsj.com/finance/commodities-futures/uranium-is-finally-running-hot-and-miners-cant-keep-up-e6a79367",
    description:
      "Supply setbacks have contributed to a surge in prices of the nuclear fuel to their highest level since 2008. ADELAIDE, Australia—Miners are struggling to get enough uranium out of the ground.",
    publisher: "WSJ",
    logo: WSJ,
    logoHeight: "15px",
  },
];

const NewsGrid = () => {
  return (
    <div className="mx-auto pt-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {newsData.map((news) => (
          <div
            key={news.id}
            className="rounded-lg overflow-hidden border border-gray-300 hover:border-green-500 bg-white hover:bg-gray-50 transition-all duration-200 p-4 shadow-md hover:shadow-lg"
          >
            <Link target="_blank" to={news.link} className="block">
              <div className="flex items-center justify-center text-gray-500 h-10 mb-3 pb-3 border-b border-gray-300">
                <img
                  src={news.logo}
                  alt={news.publisher}
                  style={{ height: news.logoHeight }}
                  className="object-contain"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.style.display = "none";
                    e.target.nextSibling.style.display = "block";
                  }}
                />
                <span className="hidden text-xs md:text-sm">
                  {news.publisher}
                </span>
              </div>
              <h3
                className={`text-[16px] md:text-[19px] font-semibold text-gray-900 frank ${
                  news.publisher === "The New York Times" ? "italic" : ""
                }`}
              >
                {news.title}
              </h3>
              <p className="text-gray-600 text-xs md:text-sm font-normal mt-2">
                {news.description}
              </p>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsGrid;
