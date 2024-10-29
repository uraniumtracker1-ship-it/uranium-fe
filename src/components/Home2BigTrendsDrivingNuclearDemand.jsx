import React from "react";
import HomeNeedForCleanEnergy from "./HomeNeedForCleanEnergy";
import HomeElectricityDemand from "./HomeElectricityDemand";
import EnergyDemandInfo from "./HomeEnergyDemandInfo";

const Home2BigTrendsDrivingNuclearDemand = () => {
  return (
    <section className="bg-black1 pb-10 md:pb-20 pt-32 mt-16">
      <div className="max-w-[1400px] mx-auto px-3 md:px-8">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white text-center mb-3 frank">
          Two Big Trends Driving{" "}
          <span className="text-lime2">Nuclear Demand</span>
        </h1>
        <p className="mb-20 text-white/70 text-[14px] sm:text-[15px] text-center font-[400]">
          Fueling the Future: Nuclear Energy’s Role in Addressing Surging Power
          Demands and Accelerating the Clean Energy Transition
        </p>

        {/* Heading for the chart section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <div className="border border-[#373535] p-6 rounded-md">
              <div className="">
                <HomeElectricityDemand />
              </div>
              <div className="">
                <EnergyDemandInfo />
              </div>
            </div>
          </div>

          <div>
            <div className="border border-[#373535] p-6 rounded-md">
              <HomeNeedForCleanEnergy />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home2BigTrendsDrivingNuclearDemand;
