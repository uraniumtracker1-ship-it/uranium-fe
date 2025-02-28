import DataBreadcrumb from "../../components/DataBreadcrumb";
import Data1ForwardUranium from "../../components/Data1ForwardUranium";
import UraniumLiveSpotPrice from "../../components/UraniumLiveSpotPrice";
import SEO from "../../components/SEO";

const Data1ForwardUrnm = () => {
  return (
    <>
      <SEO
        title="Uranium Forward Curve | Future Price Projections & Market Trends"
        description="Explore the uranium forward curve, showcasing projected uranium prices based on market expectations. Gain insights into long-term pricing trends, supply and demand dynamics, and investor sentiment."
        keywords="Uranium forward curve, Future uranium prices, Uranium market trends, Uranium price projections, Supply and demand analysis, Long-term uranium pricing"
        path="/forward-uranium"
      />

      <DataBreadcrumb
        link={"/forward-uranium"}
        title={"Uranium Forward Curve"}
      />
      <UraniumLiveSpotPrice />

      <div className="py-10 px-4 md:px-20 md:pb-28 md:pt-7 grid gap-y-8">
        {/* Detail */}
        <div className=" space-y-6 md:px-20">
          <h1 className="text-2xl font-bold text-green mb-5">
            Uranium Forward Curve
          </h1>

          <p className="text-lightgray font-normal">
            This chart illustrates the uranium forward curve, showing the
            projected prices for uranium at future dates based on current market
            expectations. The forward curve provides valuable insights into
            market sentiment, supply and demand dynamics, and long-term pricing
            trends. It serves as a critical tool for investors and industry
            stakeholders to anticipate future price movements and plan
            accordingly in the evolving uranium market.
          </p>
        </div>
        {/* Chart */}
        <div className="py-16 md:px-20">
          <Data1ForwardUranium fontSize={13} legend={true} height={360} />
        </div>
      </div>
    </>
  );
};

export default Data1ForwardUrnm;
