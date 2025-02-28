import React from "react";
import UraniumLiveSpotPrice from "../../components/UraniumLiveSpotPrice";
import Data2ReactorGlobalNuclearGeneration from "../../components/Data2ReactorGlobalNuclearGeneration";
import DataBreadcrumb from "../../components/DataBreadcrumb";
import SEO from "../../components/SEO";

const Data2ReactorGNuclearGen = () => {
  return (
    <>
      <SEO
        title="Global Nuclear Generation | Trends, Growth & Energy Contribution"
        description="Explore global nuclear energy generation trends, highlighting nuclear power's role in the energy mix, technological advancements, policy impacts, and its contribution to clean electricity production."
        keywords="Global nuclear generation, Nuclear energy trends, Nuclear power contribution, Clean energy, Carbon-free electricity, Nuclear power statistics, Energy mix analysis"
        path="/reactor-global-nuclear-generation"
      />

      <DataBreadcrumb
        link={"/reactor-global-nuclear-generation"}
        title={"Global Nuclear Generation"}
      />
      <UraniumLiveSpotPrice />
      <div className="py-10 px-4 md:px-20 md:pb-28 md:pt-7 grid gap-y-8">
        {/* Detail */}
        <div className="md:px-20">
          <h1 className="text-2xl font-bold text-green mb-5">
            Global Nuclear Generation
          </h1>

          <p className="text-lightgray font-normal">
            This chart presents the total global nuclear energy generation over
            time, showcasing the contribution of nuclear power to the world's
            energy mix. It highlights trends in energy production, reflecting
            the impact of technological advancements, policy changes, and
            growing demand for clean and reliable electricity. The data provides
            a comprehensive view of nuclear energy's role in meeting global
            energy needs and reducing carbon emissions.
          </p>
        </div>
        {/* Chart */}
        <div className="mt-5 md:px-20">
          <Data2ReactorGlobalNuclearGeneration
            fontSize={13}
            legend={true}
            height={380}
          />
        </div>
      </div>
    </>
  );
};

export default Data2ReactorGNuclearGen;
