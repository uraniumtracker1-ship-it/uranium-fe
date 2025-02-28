import React from "react";
import UraniumLiveSpotPrice from "../../components/UraniumLiveSpotPrice";
import Data2ReactorUnderConstruction from "../../components/Data2ReactorUnderConstruction";
import DataBreadcrumb from "../../components/DataBreadcrumb";
import SEO from "../../components/SEO";

const Data2ReactorUConstruction = () => {
  return (
    <>
      <SEO
        title="Reactors Under Construction | Global Nuclear Expansion & Future Energy"
        description="Explore data on nuclear reactors currently under construction worldwide, highlighting global expansion trends and the future of nuclear energy in meeting rising power demands."
        keywords="Reactors under construction, New nuclear reactors, Global nuclear expansion, Future nuclear energy, Nuclear power projects, Uranium demand, Sustainable energy growth"
        path="/reactor-under-construction"
      />
      <DataBreadcrumb
        link={"/reactor-under-construction"}
        title={"Reactors Under Construction"}
      />
      <UraniumLiveSpotPrice />
      <div className="py-10 px-4 md:px-20 md:pb-28 md:pt-7 grid gap-y-8">
        {/* Detail */}
        <div className="md:px-20">
          <h1 className="text-2xl font-bold text-green mb-5">
            Reactors Under Construction
          </h1>

          <p className="text-lightgray font-normal">
            This chart highlights nuclear reactors currently under construction
            around the world, offering a glimpse into the future expansion of
            nuclear energy. The data underscores the growing commitment of
            various nations to nuclear power as a reliable and sustainable
            energy source. It provides insights into global trends, showcasing
            where the next generation of nuclear reactors will come online to
            meet increasing energy demands and climate goals.
          </p>
        </div>
        {/* Chart */}
        <div className=" mt-5 md:px-20">
          <Data2ReactorUnderConstruction
            fontSize={13}
            legend={true}
            height={380}
          />
        </div>
      </div>
    </>
  );
};

export default Data2ReactorUConstruction;
