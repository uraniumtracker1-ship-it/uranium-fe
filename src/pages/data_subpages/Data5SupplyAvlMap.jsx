import React from "react";
import UraniumLiveSpotPrice from "../../components/UraniumLiveSpotPrice";
import DataBreadcrumb from "../../components/DataBreadcrumb";
import Data5SupplyAvailabilityMap from "../../components/Data5SupplyAvailabilityMap";

const Data5SupplyAvlMap = () => {
  return (
    <>
      <DataBreadcrumb
        link={"/supply-availability-map"}
        title={"⁠Availability of Uranium Worldwide"}
      />
      <UraniumLiveSpotPrice />
      <div className="py-10 px-4 md:px-20 md:pb-28 md:pt-7 grid gap-y-8">
        {/* Detail */}
        <div className="">
          <h1 className="text-2xl font-bold text-green mb-5">
            ⁠Availability of Uranium Worldwide
          </h1>

          <p className="text-lightgray font-normal">
            This chart highlights the global distribution of uranium resources,
            showcasing the availability of this critical element for nuclear
            energy production across various regions. amet.
          </p>
        </div>
        {/* Chart */}
        <div className="mt-5 md:-px-20 w-full md:w-[100%] mx-auto">
          <Data5SupplyAvailabilityMap height={640} width={"100%"} />
        </div>
      </div>
    </>
  );
};

export default Data5SupplyAvlMap;
