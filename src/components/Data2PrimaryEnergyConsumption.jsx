import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { FaGasPump } from "react-icons/fa";
import {
  faLeaf,
  faWater,
  faWind,
  faSun,
  faFire,
  faAtom,
} from "@fortawesome/free-solid-svg-icons";

const Data2PrimaryEnergyConsumption = () => {
  return (
    <div className="bg-zinc-800/20 py-20 px-6 md:px-20 rounded-sm w-full mt-20 frank">
      <h2 className="font-bold frank text-white text-start text-[16px] md:text-[25px] mt-3 py-1 w-fit mb-10">
        U.S. Primary Energy Consumption By Source, 2022
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
        <div className="bg-black1 p-6 rounded-sm">
          <div className="flex items-center">
            <FontAwesomeIcon
              icon={faLeaf}
              className="text-lime1 mr-4"
              size="2x"
            />
            <div>
              <h3 className="text-white font-bold text-[18px]">Biomass</h3>
              <p className="text-[18px] md:text-[22px] font-semibold text-white/60">
                4.9%
              </p>
              <p className="text-white/60 font-light text-[12px] md:text-[14px]">
                renewable heating, electricity, transportation
              </p>
            </div>
          </div>
        </div>
        <div className="bg-black1 p-6 rounded-sm">
          <div className="flex items-center">
            <FaGasPump
              icon={FaGasPump}
              className="text-lime1 mr-4"
              size="2em"
            />
            <div>
              <h3 className="text-white font-bold text-[18px]">Petroleum</h3>
              <p className="text-[18px] md:text-[22px] font-semibold text-white/60">
                35.7%
              </p>
              <p className="text-white/60 font-light text-[12px] md:text-[14px]">
                nonrenewable transportation, manufacturing, electricity
              </p>
            </div>
          </div>
        </div>
        <div className="bg-black1 p-6 rounded-sm">
          <div className="flex items-center">
            <FontAwesomeIcon
              icon={faWater}
              className="text-lime1 mr-4"
              size="2x"
            />
            <div>
              <h3 className="text-white font-bold text-[18px]">Hydropower</h3>
              <p className="text-[18px] md:text-[22px] font-semibold text-white/60">
                2.3%
              </p>
              <p className="text-white/60 font-light text-[12px] md:text-[14px]">
                renewable electricity
              </p>
            </div>
          </div>
        </div>
        <div className="bg-black1 p-6 rounded-sm">
          <div className="flex items-center">
            <FontAwesomeIcon
              icon={faSun}
              className="text-lime1 mr-4"
              size="2x"
            />
            <div>
              <h3 className="text-white font-bold text-[18px]">Natural gas</h3>
              <p className="text-[18px] md:text-[22px] font-semibold text-white/60">
                33.3%
              </p>
              <p className="text-white/60 font-light text-[12px] md:text-[14px]">
                nonrenewable heating, manufacturing, electricity, transportation
              </p>
            </div>
          </div>
        </div>
        <div className="bg-black1 p-6 rounded-sm">
          <div className="flex items-center">
            <FontAwesomeIcon
              icon={faWind}
              className="text-lime1 mr-4"
              size="2x"
            />
            <div>
              <h3 className="text-white font-bold text-[18px]">Wind</h3>
              <p className="text-[18px] md:text-[22px] font-semibold text-white/60">
                3.8%
              </p>
              <p className="text-white/60 font-light text-[12px] md:text-[14px]">
                renewable electricity
              </p>
            </div>
          </div>
        </div>
        <div className="bg-black1 p-6 rounded-sm">
          <div className="flex items-center">
            <FontAwesomeIcon
              icon={faLeaf}
              className="text-lime1 mr-4"
              size="2x"
            />
            <div>
              <h3 className="text-white font-bold text-[18px]">Coal</h3>
              <p className="text-[18px] md:text-[22px] font-semibold text-white/60">
                9.8%
              </p>
              <p className="text-white/60 font-light text-[12px] md:text-[14px]">
                nonrenewable electricity, manufacturing
              </p>
            </div>
          </div>
        </div>
        <div className="bg-black1 p-6 rounded-sm">
          <div className="flex items-center">
            <FontAwesomeIcon
              icon={faSun}
              className="text-lime1 mr-4"
              size="2x"
            />
            <div>
              <h3 className="text-white font-bold text-[18px]">Solar</h3>
              <p className="text-[18px] md:text-[22px] font-semibold text-white/60">
                1.9%
              </p>
              <p className="text-white/60 font-light text-[12px] md:text-[14px]">
                renewable heating, electricity
              </p>
            </div>
          </div>
        </div>
        <div className="bg-black1 p-6 rounded-sm">
          <div className="flex items-center">
            <FontAwesomeIcon
              icon={faFire}
              className="text-lime1 mr-4"
              size="2x"
            />
            <div>
              <h3 className="text-white font-bold text-[18px]">
                Nuclear (from uranium)
              </h3>
              <p className="text-[18px] md:text-[22px] font-semibold text-white/60">
                8.0%
              </p>
              <p className="text-white/60 font-light text-[12px] md:text-[14px]">
                nonrenewable electricity
              </p>
            </div>
          </div>
        </div>
        <div className="bg-black1 p-6 rounded-sm">
          <div className="flex items-center">
            <FontAwesomeIcon
              icon={faLeaf}
              className="text-lime1 mr-4"
              size="2x"
            />
            <div>
              <h3 className="text-white font-bold text-[18px]">Geothermal</h3>
              <p className="text-[18px] md:text-[22px] font-semibold text-white/60">
                0.2%
              </p>
              <p className="text-white/60 font-light text-[12px] md:text-[14px]">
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
