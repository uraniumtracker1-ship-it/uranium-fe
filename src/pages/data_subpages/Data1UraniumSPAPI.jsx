import DataBreadcrumb from "../../components/DataBreadcrumb";
import Data1UraniumSpotPriceAPI from "../../components/Data1UraniumSpotPriceByAPI";
import SEO from "../../components/SEO";

const Data1UraniumSPAPI = () => {
  return (
    <>
      <SEO
        title="Uranium Spot Price Overview | Market Trends & Price Fluctuations"
        description="Track the latest uranium spot price movements, recent trends, and market fluctuations. Stay updated on uranium price changes and their impact on the energy sector."
        keywords="Uranium spot price, Uranium price trends, Market fluctuations, Uranium investment, Nuclear energy prices, Uranium market updates, Price analysis"
        path="/spot-price-uranium"
      />

      <DataBreadcrumb
        link={"/uranium-spot-price"}
        title={"Uranium Spot Price"}
      />

      <div className="py-16 px-4 md:px-20 md:pb-28 md:pt-7 grid gap-y-8">
        <div className="pt-10 md:pt-20 md:px-20">
          <h1 className="text-2xl font-bold text-green mb-5">
            Uranium Spot Price Overview
          </h1>

          <p className="text-lightgray font-normal mt-5">
            The uranium spot price has seen a steady increase over the past few
            weeks, with notable fluctuations. Starting at $92.05 on January 3rd,
            2024, it gradually rose, reaching $93.75 by January 9th. The price
            continued to climb, with a significant jump to $104 on January 12th.
            By January 16th, 2024, the uranium spot price hit $105.75, showing a
            consistent upward trend. These movements reflect a growing demand or
            shifting market conditions, potentially influenced by geopolitical
            factors, production rates, or energy sector trends. Investors in
            uranium may be closely watching these changes as they signal market
            activity and potential future price adjustments.
          </p>
        </div>

        {/* Chart */}
        <div className="md:mt-[3.9rem] md:px-20">
          <Data1UraniumSpotPriceAPI />
        </div>
      </div>
    </>
  );
};

export default Data1UraniumSPAPI;
