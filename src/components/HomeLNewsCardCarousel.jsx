import { Link } from "react-router-dom";
import Reuters from "../assets/Article_Logos/Reuters.png";
import Bloomberg from "../assets/Article_Logos/Bloomberg.png";
import CNBC from "../assets/Article_Logos/CNBC3.png";
import WSJ from "../assets/Article_Logos/WSJ.png";

const newsData = [
  {
    id: 1,
    title:
      "Nuclear revival puts uranium back in critical spotlight",
    link: "https://www.reuters.com/markets/commodities/nuclear-revival-puts-uranium-back-critical-spotlight-andy-home-2025-01-30/",
    description:
      "The nuclear energy renaissance is driving renewed interest in uranium as governments worldwide embrace atomic power to meet climate goals and energy security needs.",
    publisher: "Reuters",
    logo: Reuters,
    logoHeight: "24px",
  },
  {
    id: 2,
    title: "US looks to boost strategic uranium reserve for nuclear power",
    link: "https://www.bloomberg.com/news/articles/2025-09-15/us-looks-to-boost-strategic-uranium-reserve-for-nuclear-power",
    description:
      "The United States is considering expanding its strategic uranium reserve as part of efforts to secure domestic nuclear fuel supply chains and reduce dependence on foreign sources.",
    publisher: "Bloomberg",
    logo: Bloomberg,
    logoHeight: "23px",
  },
  {
    id: 3,
    title:
      "Uranium market heats up on nuclear revival hopes",
    link: "https://www.cnbc.com/2025/09/10/uranium-market-heats-up-on-nuclear-revival-hopes.html",
    description:
      "Uranium prices are surging as investors bet on a nuclear energy comeback driven by climate commitments and growing electricity demand from data centers and AI.",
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
            className="rounded-lg overflow-hidden border border-gray-300 hover:border-green-500 bg-white hover:bg-green/5 transition-all duration-200 p-4 shado"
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
                  news.publisher === "Reuters" ? "font-normal" : ""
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
