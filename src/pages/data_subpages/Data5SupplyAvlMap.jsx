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
        <div className="space-y-6">
          <h1 className="text-2xl font-bold text-green mb-5">
            ⁠Availability of Uranium Worldwide
          </h1>

          <p className="text-lightgray font-normal">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nisi
            aspernatur, et, est magnam nemo animi debitis voluptatum consequatur
            exercitationem, atque provident accusantium saepe cum? Adipisci
            veritatis explicabo odit earum itaque? Lorem ipsum dolor sit, amet
            consectetur adipisicing elit. Exercitationem consectetur aperiam
            quam sunt odio culpa quos error accusantium facere quidem dolores
            beatae ea tenetur est tempora, ipsum facilis eos molestiae? Lorem
            ipsum dolor sit amet consectetur adipisicing elit. Doloribus
            consequatur dolor excepturi non deserunt. Impedit debitis, harum
            quia asperiores non pariatur expedita rerum soluta ipsam voluptatem
            exercitationem voluptate, vel accusantium? Lorem ipsum dolor sit
            amet.
          </p>

          <p className="text-lightgray font-normal">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nisi
            aspernatur, et, est magnam nemo animi debitis voluptatum consequatur
            exercitationem, atque provident accusantium saepe cum? Adipisci
            veritatis explicabo odit earum itaque? Lorem ipsum dolor sit, amet
            consectetur adipisicing elit. Exercitationem consectetur aperiam
            quam sunt odio culpa quos error accusantium facere quidem dolores
            beatae ea tenetur est tempora, ipsum facilis eos molestiae? Lorem
            ipsum dolor sit amet consectetur adipisicing elit.
          </p>
        </div>
        {/* Chart */}
        <div className="pt-16 md:-px-20 w-full md:w-[90%] mx-auto">
          <Data5SupplyAvailabilityMap height={640} width={"90%"} />
        </div>
      </div>
    </>
  );
};

export default Data5SupplyAvlMap;
