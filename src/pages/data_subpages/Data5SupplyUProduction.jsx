import React from "react";
import UraniumLiveSpotPrice from "../../components/UraniumLiveSpotPrice";
import Data5SupplySecondQuarter from "../../components/Data5SupplySecondQuarter";
import DataBreadcrumb from "../../components/DataBreadcrumb";

const Data5SupplyUProduction = () => {
  return (
    <>
      <DataBreadcrumb
        link={"/supply-uranium-production"}
        title={"⁠Production of Uranium in US"}
      />
      <UraniumLiveSpotPrice />
      <div className="py-10 px-4 md:px-20 md:pb-28 md:pt-7 grid gap-y-8">
        {/* Detail */}
        <div className="md:px-20">
          <h1 className="text-2xl font-bold text-green mb-5">
            ⁠Production of Uranium in US
          </h1>

          <p className="text-lightgray font-normal">
            Uranium production in the United States has experienced significant
            changes over the decades, with output influenced by market demand,
            global competition, and evolving energy policies. While domestic
            production has declined in recent years, the U.S. still holds
            substantial reserves and has the potential to increase output if
            market conditions become favorable. Efforts to revitalize domestic
            production are often tied to concerns over energy security and
            reducing reliance on imported uranium. The chart below provides an
            overview of U.S. uranium production trends, reflecting the shifting
            dynamics of this critical energy resource.
          </p>
        </div>
        {/* Chart */}
        <div className="mt-10 md:px-20">
          <Data5SupplySecondQuarter fontSize={13} legend={true} height={450} />
        </div>
      </div>
    </>
  );
};

export default Data5SupplyUProduction;
