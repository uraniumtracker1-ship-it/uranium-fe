import React from "react";
import UraniumLiveSpotPrice from "../../components/UraniumLiveSpotPrice";
import Data3DrivingForcesClean from "../../components/Data3DrivingForcesClean";
import DataBreadcrumb from "../../components/DataBreadcrumb";

const DataUTrendDrivers = () => {
  return (
    <>
      <DataBreadcrumb
        link={"/uranium-trend-drivers-clean-energy"}
        title={"Clean Energy"}
      />
      <UraniumLiveSpotPrice />
      <div className="py-10 px-4 md:px-20 md:pb-28  grid gap-y-8">
        {/* Detail */}
        <div className="space-y-6 md:px-20">
          <h1 className="text-2xl font-bold text-green mb-5">Clean Energy</h1>

          <p className="text-lightgray font-normal">
            Fossil fuels are the primary driver of global greenhouse gas
            emissions, accounting for 91% of global CO2 emissions in 2020. These
            emissions are the leading cause of climate change, and their impact
            on human health and the environment is immense. While no energy
            source is completely impact-free, the differences in their
            contributions to greenhouse gases are striking. Nuclear energy
            stands out as the cleanest major energy source, producing the lowest
            CO2 emissions per unit of energy among all options, including
            renewables.
          </p>

          <p className="text-lightgray font-normal">
            Nuclear power generates vast amounts of reliable electricity with
            minimal environmental footprint, making it an essential component of
            any low-carbon energy strategy. Unlike fossil fuels, which release
            harmful pollutants and contribute significantly to global warming,
            nuclear plants operate without emitting greenhouse gases during
            energy production. By transitioning away from fossil fuels and
            embracing cleaner energy technologies like nuclear power, we can
            significantly reduce our impact on climate change while safeguarding
            human health and the planet's future.
          </p>
        </div>
        {/* Chart */}
        <div className="mt-10 md:px-20">
          <Data3DrivingForcesClean />
        </div>
      </div>
    </>
  );
};

export default DataUTrendDrivers;
