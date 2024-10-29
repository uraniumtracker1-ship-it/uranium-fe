import React, { useState, useEffect } from "react";
import baseload from "../assets/UTrackerIntraReturn_Img/Baselode.png";
import bhp from "../assets/UTrackerIntraReturn_Img/BHP.png";
import bossenergy from "../assets/UTrackerIntraReturn_Img/Boss-Energy.png";
import cameco from "../assets/UTrackerIntraReturn_Img/Cameco2.png";
import deepyellow from "../assets/UTrackerIntraReturn_Img/Deep-Yellow.png";
import denisonmines from "../assets/UTrackerIntraReturn_Img/Denison-Mines.png";
import efenergy from "../assets/UTrackerIntraReturn_Img/EFEnergy2.png";
import encorelogo from "../assets/UTrackerIntraReturn_Img/encore-logo-white.png";
import fissionuranium from "../assets/UTrackerIntraReturn_Img/Fission-Uranium.png";
import globalxuranium from "../assets/UTrackerIntraReturn_Img/Global-X-Uranium.png";
import globalatomic from "../assets/UTrackerIntraReturn_Img/GlobalAtomic.png";
import kazatomprom from "../assets/UTrackerIntraReturn_Img/Kazatomprom2.png";
import nexge from "../assets/UTrackerIntraReturn_Img/NexGe.png";
import paladin from "../assets/UTrackerIntraReturn_Img/Paladin.png";
import sprottJUMETF from "../assets/UTrackerIntraReturn_Img/Sprott-JUM-ETF.png";
import sprottPUT from "../assets/UTrackerIntraReturn_Img/Sprott-PUT.png";
import sprottUMETF from "../assets/UTrackerIntraReturn_Img/Sprott-UM-ETF.png";
import uec from "../assets/UTrackerIntraReturn_Img/UEC.png";
import uraniumroyaltycorp from "../assets/UTrackerIntraReturn_Img/Uranium-Royalty-Corp2.png";
import yellowcake from "../assets/UTrackerIntraReturn_Img/Yellow-Cake.png";
import peninsulaEnergyLimited from "../assets/UTrackerIntraReturn_Img/peninsula-energy-limited.png";
import urEnergy from "../assets/UTrackerIntraReturn_Img/UREnergy.png";
import alligatorEnergy from "../assets/UTrackerIntraReturn_Img/AlligatorEnergy.png";
import goviex from "../assets/UTrackerIntraReturn_Img/goviex.png";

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
  {
    name: "Peninsula Energy Limited",
    image: peninsulaEnergyLimited,
  },
  {
    name: "Ur-Energy Incorporated",
    image: urEnergy,
  },
  {
    name: "Alligator Energy Limited",
    image: alligatorEnergy,
  },
  {
    name: "GoviEx Uranium Inc",
    image: goviex,
  },
];

const HomeBoxIntraday = () => {
  const [stocksData, setStocksData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStocksData = async () => {
      try {
        // Replace this URL with your actual API endpoint
        const response = await fetch(
          "https://web-production-d96b.up.railway.app/api/most-followed-stocks/"
        );
        if (!response.ok) {
          throw new Error("Failed to fetch stock data");
        }
        const data = await response.json();
        setStocksData(data); // Assuming the data is an array of stock objects
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStocksData();
  }, []);

  return (
    <div className="w-full md:w-[37%] p-4 bg-zinc-900/60 rounded-xl shadow-xl">
      <h1 className="text-start font-semibold mb-2 frank">Intraday Return %</h1>

      {/* cards */}
      <div>
        {loading ? (
          <p className="text-white/50">Loading...</p>
        ) : error ? (
          <p className="text-red-500">{error}</p>
        ) : (
          <div className="flex flex-col gap-y-[7px] mt-4 ">
            {stocksData.length > 0 ? (
              stocksData.slice(0, 8).map((stock, index) => (
                <div
                  className="border-b border-white/10 p-4 py-5 -mt-1 rounded- shadow-md flex items-center justify-between space-x-4"
                  key={index}
                >
                  {/* Displaying logo */}
                  <div className="flex-shrink-0 w-[28%]">
                    {logos.map((logo, i) =>
                      logo.name === stock.name ? (
                        <img
                          key={i}
                          src={logo.image}
                          alt={logo.name}
                          className={`${
                            stock.name == "Cameco Corporation"
                              ? "h-7 scale-110 ml-[2px]"
                              : "h-6"
                          }
                        ${
                          stock.name == "Uranium Royalty Corp."
                            ? "h-6 scale-[1.18] ml-[2px]"
                            : "h-6"
                        }
                        
                         ${
                           stock.name == "enCore Energy Corporation"
                             ? "h-7"
                             : "h-6"
                         } ${
                            stock.name == "Boss Energy Limited"
                              ? "h-4 scale-[0.9]"
                              : "h-6"
                          }  ${
                            stock.name == "Sprott Uranium Miners ETF"
                              ? "h-6 scale-125 ml-[2px]"
                              : "h-6"
                          } ${
                            stock.name == "Sprott Junior Uranium Miners ETF"
                              ? "h-6 scale-110 ml-[2px]"
                              : "h-6"
                          } ${
                            stock.name == "Sprott Physical Uranium Trust (SPUT)"
                              ? "h-6 scale-110 ml-[2px]"
                              : "h-6"
                          } ${
                            stock.name == "Global X Uranium Index"
                              ? "h-7 scale-105 ml-[2px]"
                              : "h-6"
                          } ${
                            stock.name == "Alligator Energy Limited"
                              ? "h-6 scale-95 ml-[2px]"
                              : "h-6"
                          } ${
                            stock.name == "Global Atomic Corporation"
                              ? "h-6 scale-95 ml-[-3px]"
                              : "h-6"
                          }`}
                        />
                      ) : null
                    )}
                  </div>

                  {/* Stock Details */}
                  <div className="w-[%]">
                    <p className="font-medium text-sm text-white/70">
                      {stock.name}
                    </p>
                    <p className="font-medium text-[13px] text-white/60">
                      <span className="text-white/50">Vol:</span>{" "}
                      {stock.volume.toLocaleString()}{" "}
                      {/* Adds commas to the number */}
                    </p>
                  </div>
                  <div className="flex-grow text-right w-fit">
                    <p className="font-semibold text-sm text-white/70">
                      {/* {stock.ticker} */}
                    </p>
                    <p
                      className={`text-[15px] ${
                        stock.current_price >= 0 ? "text-lime1" : "text-red-500"
                      }`}
                    >
                      <span className="text-white/80 text-end"></span>$
                      {stock.current_price}
                    </p>

                    <p
                      className={`text-[13px] ${
                        stock.intraday_percentage >= 0
                          ? "text-lime1"
                          : "text-red-500"
                      }`}
                    >
                      <span className="text-white/80 text-end"></span>
                      {stock.intraday_percentage.toFixed(2)}%
                    </p>
                    {/* <p
                      className={`text-sm ${
                        stock.intraday_change >= 0
                          ? "text-lime1"
                          : "text-red-500"
                      }`}
                    >
                      <span className="text-white/80 text-end"></span>
                      {stock.intraday_change.toFixed(2)}%
                    </p> */}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-white/50">
                No most-followed stocks available.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default HomeBoxIntraday;
