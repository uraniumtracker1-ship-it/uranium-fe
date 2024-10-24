import baseload from "../assets/UTrackerIntraReturn_Img/Baselode.png";
import bhp from "../assets/UTrackerIntraReturn_Img/BHP.png";
import bossenergy from "../assets/UTrackerIntraReturn_Img/Boss-Energy.png";
import cameco from "../assets/UTrackerIntraReturn_Img/Cameco.png";
import deepyellow from "../assets/UTrackerIntraReturn_Img/Deep-Yellow.png";
import denisonmines from "../assets/UTrackerIntraReturn_Img/Denison-Mines.png";
import efenergy from "../assets/UTrackerIntraReturn_Img/EFEnergy.png";
import encorelogo from "../assets/UTrackerIntraReturn_Img/encore-logo-white.png";
import fissionuranium from "../assets/UTrackerIntraReturn_Img/Fission-Uranium.png";
import globalxuranium from "../assets/UTrackerIntraReturn_Img/Global-X-Uranium.png";
import globalatomic from "../assets/UTrackerIntraReturn_Img/GlobalAtomic.png";
import kazatomprom from "../assets/UTrackerIntraReturn_Img/Kazatomprom.png";
import nexge from "../assets/UTrackerIntraReturn_Img/NexGe.png";
import paladin from "../assets/UTrackerIntraReturn_Img/Paladin.png";
import sprottJUMETF from "../assets/UTrackerIntraReturn_Img/Sprott-JUM-ETF.png";
import sprottPUT from "../assets/UTrackerIntraReturn_Img/Sprott-PUT.png";
import sprottUMETF from "../assets/UTrackerIntraReturn_Img/Sprott-UM-ETF.png";
import uec from "../assets/UTrackerIntraReturn_Img/UEC.png";
import uraniumroyaltycorp from "../assets/UTrackerIntraReturn_Img/Uranium-Royalty-Corp.png";
import yellowcake from "../assets/UTrackerIntraReturn_Img/Yellow-Cake.png";

const logos = [
  {
    name: "Baselode Energy Corp.",
    image: baseload,
  },
  {
    name: "BHP",
    image: bhp,
  },
  {
    name: "Boss Energy Limited",
    image: bossenergy,
  },
  {
    name: "Cameco Corporation",
    image: cameco,
  },
  {
    name: "Deep Yellow Ltd",
    image: deepyellow,
  },
  {
    name: "Denison Mines Corporation",
    image: denisonmines,
  },
  {
    name: "Energy Fuels Incorporated",
    image: efenergy,
  },
  {
    name: "enCore Energy Corporation",
    image: encorelogo,
  },
  {
    name: "Fission Uranium Corporation",
    image: fissionuranium,
  },
  {
    name: "Global X Uranium Index",
    image: globalxuranium,
  },
  {
    name: "Global Atomic Corporation",
    image: globalatomic,
  },
  {
    name: "Kazatomprom",
    image: kazatomprom,
  },
  {
    name: "NexGen Energy Limited",
    image: nexge,
  },
  {
    name: "Paladin Energy Limited",
    image: paladin,
  },
  {
    name: "Sprott Junior Uranium Miners ETF",
    image: sprottJUMETF,
  },
  {
    name: "Sprott Physical Uranium Trust (SPUT)",
    image: sprottPUT,
  },
  {
    name: "Sprott Uranium Miners ETF",
    image: sprottUMETF,
  },
  {
    name: "Uranium Energy Corporation",
    image: uec,
  },
  {
    name: "Uranium Royalty Corp.",
    image: uraniumroyaltycorp,
  },
  {
    name: "Yellow Cake plc",
    image: yellowcake,
  },
];

const InvestmentsTopPerformers = ({ stocksData }) => {
  console.log(stocksData); // Ensure to check the data in the console.

  return (
    <div
      id="performers"
      className="bg-zinc-800/30 p-2 py-4 md:p-8 rounded-md mb-7"
    >
      <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-6 font-medium text-white capitalize">
        Most Followed Stocks
        {/* <span className="text-base ml-2 text-white/40"> (Last 30 days)</span> */}
      </h2>

      {/* Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-2 md:gap-2 mt-4">
        {stocksData?.length > 0 ? (
          stocksData.slice(0,20).map((stock, index) => (
            <div className="bg-black1 p-4 rounded-sm shadow-sm" key={index}>
              <p className="font-semibold text-[12px] mb-1 md:text-[13.5px] text-white/30">
                {stock.ticker}
              </p>
              {logos.map((logo, i) => {
                if (logo.name === stock.name) {
                  return (
                    <img
                      key={i}
                      src={logo.image}
                      alt={logo.name}
                      className="h-6 mt-3 mb-1"
                    />
                  );
                }
              })}
              <p className="text-white/90 text-[12px] md:text-[14px]">
                {stock.name}
              </p>
              <p
                className={`text-[13px] md:text-[13.8px] ${
                  stock.intraday_percentage >= 0 ? "text-lime1" : "text-red-500"
                }`}
              >
                {" "}
                <span className="text-white/80">Intraday %: </span>
                {stock.intraday_percentage.toFixed(2)}%
              </p>
              <p
                className={`text-[13px] md:text-[13.8px] ${
                  stock.intraday_change >= 0 ? "text-lime1" : "text-red-500"
                }`}
              >
                {" "}
                <span className="text-white/80">Intraday Change: </span>
                {stock.intraday_change.toFixed(2)}%
              </p>
              {/* <p className="text-white/90 mb-1 text-[14px] md:text-[14px]">
                Volume: {stock.volume.toLocaleString()}
              </p> */}
            </div>
          ))
        ) : (
          <p className="text-white/50">No most-followed stocks available.</p>
        )}
      </div>
    </div>
  );
};

export default InvestmentsTopPerformers;
