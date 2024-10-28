import React from "react";
import HomeNeedForCleanEnergy from "./HomeNeedForCleanEnergy";
import HomeElectricityDemand from "./HomeElectricityDemand";
import EnergyDemandInfo from "./HomeEnergyDemandInfo";

const Home2BigTrendsDrivingNuclearDemand = () => {
  return (
    <section className="bg-black1 py-20 pt-24 mt-16">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
        <h1 className="text-3xl md:text-4xl font-semibold text-white text-center mb-24 frank">
          <span className="text-lime2">Two</span>{" "}
          <span className="text-lime2">Big</span> Trends Driving{" "}
          <span className="text-lime2">Nuclear</span> Demand
        </h1>

        {/* Heading for the chart section */}
        <h2 className="text-2xl font-semibold text-white/80 mb-6 frank">
          01. Rising Worldwide Power and Electricity Demand
        </h2>

        {/* First Section: Electricity Demand */}
        <div className="grid lg:grid-cols-2 gap-16 mb-14 border border-[#373535] p-6 rounded-md">
          <div className="flex-1">
            <HomeElectricityDemand />
          </div>
          <div className="flex-1">
            <EnergyDemandInfo />
          </div>
        </div>

        <h2 className="text-2xl font-semibold text-white/80 mb-6 frank">
          02. The Need for Clean Energy
        </h2>
        <div className="border border-[#373535] p-6 rounded-md">
          <HomeNeedForCleanEnergy />
        </div>
      </div>
    </section>
  );
};

export default Home2BigTrendsDrivingNuclearDemand;
