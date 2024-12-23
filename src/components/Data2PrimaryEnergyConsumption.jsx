import React from "react";
import {
  FaLeaf,
  FaWater,
  FaSun,
  FaWind,
  FaFire,
  FaGasPump,
} from "react-icons/fa"; // Importing icons from React Icons
import { IoIosNuclear } from "react-icons/io";
import { GiCoalWagon } from "react-icons/gi";
import { MdEnergySavingsLeaf } from "react-icons/md";
const Data2PrimaryEnergyConsumption = () => {
  return (
    <div className="bg-green/10 px-6 md:px-20 rounded-sm w-full mt-16 py-20  -mb-[2rem] md:-mb-[9rem]">
      <h2 className="flex frank items-center text-[1rem] md:text-[1.4rem] font-bold text-black1/80 capitalize ">
        US Energy Consumption by Source
      </h2>

      <p className="mt-2 font-medium text-date text-sm border-b border-black1/10 pb-3 mb-6 lg:mb-8">
        Source:{" "}
        <a
          target="_blank"
          rel="noopener noreferrer"
          className="text-date hover:text-green transition-all duration-200"
          href="https://www.ecoredux.com/united-states-energy-sources-consumption"
        >
          ecoredux.com
        </a>
      </p>

      <div className="grid grid-cols-1  sm:grid-cols-3 lg:grid-cols-5 gap-2">
        {/* Biomass */}
        <div className="bg-white border border-date/10 p-6 rounded-md">
          <div className="flex items-start">
            <FaLeaf className="text-green mt-[3px] text-[23px] mr-4" />
            <div>
              <h3 className="text-green font-bold text-[19px] -mb-[2px]">
                Biomass
              </h3>
              <p className="text-[15px] md:text-[19px] mt-1 font-semibold text-lightgray lato">
                4.9%
              </p>
              <p className="text-lightgray font-normal text-[12px] md:text-[14px] mt-[1px]">
                renewable heating, electricity, transportation
              </p>
            </div>
          </div>
        </div>

        {/* Petroleum */}
        <div className="bg-white border border-date/10 p-6 rounded-md">
          <div className="flex items-start">
            <FaGasPump className="text-green mt-[3px] text-[23px] mr-4" />
            <div>
              <h3 className="text-green font-bold text-[19px] -mb-[2px]">
                Petroleum
              </h3>
              <p className="text-[15px] md:text-[19px] mt-1 font-semibold text-lightgray lato">
                35.7%
              </p>
              <p className="text-lightgray font-normal text-[12px] md:text-[14px] mt-[1px]">
                nonrenewable transportation, manufacturing, electricity
              </p>
            </div>
          </div>
        </div>

        {/* Hydropower */}
        <div className="bg-white border border-date/10 p-6 rounded-md">
          <div className="flex items-start">
            <FaWater className="text-green mt-[3px] text-[23px] mr-4" />
            <div>
              <h3 className="text-green font-bold text-[19px] -mb-[2px]">
                Hydropower
              </h3>
              <p className="text-[15px] md:text-[19px] mt-1 font-semibold text-lightgray lato">
                2.3%
              </p>
              <p className="text-lightgray font-normal text-[12px] md:text-[14px] mt-[1px]">
                renewable electricity
              </p>
            </div>
          </div>
        </div>

        {/* Natural Gas */}
        <div className="bg-white border border-date/10 p-6 rounded-md">
          <div className="flex items-start">
            <FaFire className="text-green mt-[3px] text-[23px] mr-4" />
            <div>
              <h3 className="text-green font-bold text-[19px] -mb-[2px]">
                Natural gas
              </h3>
              <p className="text-[15px] md:text-[19px] mt-1 font-semibold text-lightgray lato">
                33.3%
              </p>
              <p className="text-lightgray font-normal text-[12px] md:text-[14px] mt-[1px]">
                nonrenewable heating, manufacturing, electricity, transportation
              </p>
            </div>
          </div>
        </div>

        {/* Wind */}
        <div className="bg-white border border-date/10 p-6 rounded-md">
          <div className="flex items-start">
            <FaWind className="text-green mt-[3px] text-[23px] mr-4" />
            <div>
              <h3 className="text-green font-bold text-[19px] -mb-[2px]">
                Wind
              </h3>
              <p className="text-[15px] md:text-[19px] mt-1 font-semibold text-lightgray lato">
                3.8%
              </p>
              <p className="text-lightgray font-normal text-[12px] md:text-[14px] mt-[1px]">
                renewable electricity
              </p>
            </div>
          </div>
        </div>

        {/* Coal */}
        <div className="bg-white border border-date/10 p-6 rounded-md">
          <div className="flex items-start">
            <GiCoalWagon className="text-green mt-[3px] text-[23px] mr-4" />
            <div>
              <h3 className="text-green font-bold text-[19px] -mb-[2px]">
                Coal
              </h3>
              <p className="text-[15px] md:text-[19px] mt-1 font-semibold text-lightgray lato">
                9.8%
              </p>
              <p className="text-lightgray font-normal text-[12px] md:text-[14px] mt-[1px]">
                nonrenewable electricity, manufacturing
              </p>
            </div>
          </div>
        </div>

        {/* Solar */}
        <div className="bg-white border border-date/10 p-6 rounded-md">
          <div className="flex items-start">
            <FaSun className="text-green mt-[3px] text-[23px] mr-4" />
            <div>
              <h3 className="text-green font-bold text-[19px] -mb-[2px]">
                Solar
              </h3>
              <p className="text-[15px] md:text-[19px] mt-1 font-semibold text-lightgray lato">
                1.9%
              </p>
              <p className="text-lightgray font-normal text-[12px] md:text-[14px] mt-[1px]">
                renewable heating, electricity
              </p>
            </div>
          </div>
        </div>

        {/* Nuclear */}
        <div className="bg-white border border-date/10 p-6 rounded-md">
          <div className="flex items-start">
            <IoIosNuclear className="text-green mt-[3px] text-[23px] mr-4" />
            <div>
              <h3 className="text-green font-bold text-[19px] -mb-[2px]">
                Nuclear (from uranium)
              </h3>
              <p className="text-[15px] md:text-[19px] mt-1 font-semibold text-lightgray lato">
                8.0%
              </p>
              <p className="text-lightgray font-normal text-[12px] md:text-[14px] mt-[1px]">
                nonrenewable electricity
              </p>
            </div>
          </div>
        </div>

        {/* Geothermal */}
        <div className="bg-white border border-date/10 p-6 rounded-md">
          <div className="flex items-start">
            <MdEnergySavingsLeaf className="text-green mt-[3px] text-[23px] mr-4" />
            <div>
              <h3 className="text-green font-bold text-[19px] -mb-[2px]">
                Geothermal
              </h3>
              <p className="text-[15px] md:text-[19px] mt-1 font-semibold text-lightgray lato">
                0.2%
              </p>
              <p className="text-lightgray font-normal text-[12px] md:text-[14px] mt-[1px]">
                renewable heating, electricity
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Data2PrimaryEnergyConsumption;
