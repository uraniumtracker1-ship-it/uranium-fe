import React from "react";
import UraniumLiveSpotPrice from "../../components/UraniumLiveSpotPrice";
import Data5SupplyPowerplant from "../../components/Data5SupplyPowerplant";
import DataBreadcrumb from "../../components/DataBreadcrumb";
import SEO from "../../components/SEO";
const Data5SupplyPower = () => {
  return (
    <>
      <SEO
        title="Sources of Uranium for US Nuclear Power Plants | Global Supply Chain"
        description="Explore the key sources of uranium for U.S. nuclear power plants, including imports from Canada, Kazakhstan, and Australia, and the role of domestic production in meeting energy needs."
        keywords="Uranium sources USA, US nuclear power supply, Uranium imports, Domestic uranium production, US energy security, Global uranium suppliers"
        path="/supply-sources-of-uranium-us-power-plants"
      />

      <DataBreadcrumb
        link={"/supply-sources-of-uranium-us-power-plants"}
        title={"⁠Sources of Uranium for US Nuclear Power Plants"}
      />
      <UraniumLiveSpotPrice />
      <div className="py-10 px-4 md:px-20 md:pb-28 md:pt-7 grid gap-y-8">
        {/* Detail */}
        <div className="md:px-20">
          <h1 className="text-2xl font-bold text-green mb-5">
            ⁠Sources of Uranium for US Nuclear Power Plants
          </h1>

          <p className="text-lightgray font-normal">
            The United States sources uranium for its nuclear power plants from
            both domestic production and imports, with the majority coming from
            international suppliers. Key sources include countries such as
            Canada, Kazakhstan, and Australia, which are known for their
            abundant uranium reserves and well-established mining operations.
            While the U.S. has significant uranium resources, domestic
            production has declined, leading to a greater reliance on imports to
            meet the needs of its nuclear energy sector. The chart below
            highlights the distribution of uranium sources, reflecting the
            global nature of the supply chain that supports U.S. nuclear power
            generation.
          </p>
        </div>
        {/* Chart */}
        <div className="mt-12 md:px-24">
          <Data5SupplyPowerplant fontSize={13} legend={true} height={450} />
        </div>
      </div>
    </>
  );
};

export default Data5SupplyPower;
