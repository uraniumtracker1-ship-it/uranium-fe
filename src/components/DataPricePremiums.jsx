import Data1UraniumSpotPrice from "./Data1UraniumSpotPrice";
import Data1PJM2Resource from "./Data1PJM2Resource";
import Data1ForwardUranium from "./Data1ForwardUranium";
import { HalfUraniumMarketsTable } from "./Data1UraniumMarketsTable";
import ScrollToTopLink from "./ScrollToTopLink";
import Data1UraniumSpotPriceByAPI from "./Data1UraniumSpotPriceByAPI";
import SEO from "./SEO";

const DataPricePremiums = () => {
  return (
    <div id="pricepremium" className="w-full overflow-hidden -mb-0 md:-mb-28">
      <SEO
        title="Uranium Prices & Premiums | Spot Prices, Long-Term Contracts & Market Trends"
        description="Track uranium price trends, including spot prices, long-term contract rates, market premiums, supply-demand impacts, and investment insights."
        keywords="Uranium spot prices, Long-term uranium contracts, Uranium market premiums, Nuclear fuel pricing, Uranium price trends, Market insights, Uranium investment analysis"
        path="/data#pricepremium"
      />

      <div className="border- border-white/10  py-8 rounded-md">
        <div className="flex md:flex-row flex-col items-center md:space-x-4 px-6 md:px-20">
          <h2 className="text-xl text-center md:text-start md:text-2xl w-auto md:w-[290px] font-bold text-black1/90 frank">
            Price and Premiums
          </h2>
          <div className="w-full h-[4px] rounded-lg bg-green/70 mt-1 md:mt-0"></div>{" "}
          {/* Green Border Line with 50% width */}
        </div>
        <p className="text-lightgray px-6 md:px-20 text-[15px] md:text-[16.5px] leading-7 mt-4 font-normal mb-3 md:mb-16">
          The Price and Premiums section offers insights into key uranium market
          trends through four charts. Together, these charts provide a snapshot
          of uranium pricing, market momentum, cost dynamics, and nuclear power
          trends, helping stakeholders understand the industry's current state
          and future potential.
        </p>

        {/* Charts */}
        <div className="space-y-16">
          <div className="w-full px-2 md:px-20"></div>

          <div className="mb-10 px-2 md:px-16 grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-2 gap-16">
            <a href="/spot-price-uranium" className="block">
              <Data1UraniumSpotPriceByAPI
                desc="The uranium spot price has seen a steady increase over the past few
            weeks, with notable fluctuations. Starting at $92.05 on..."
              />
            </a>
            {/* <a href="/pjm" className="block">
              <Data1PJM2Resource
                fontSize={10}
                desc="This chart compares the clearing price of uranium with the spot price
          of U3O8, offering insights into market trends..."
              />
            </a> */}
            <Data1UraniumSpotPrice
              fontSize={10}
              desc="The uranium spot price has experienced significant movement over the
          past year, reflecting growing interest in nuclear energy..."
            />

            <a href="/pjm" className="block">
              <Data1PJM2Resource
                fontSize={10}
                desc="This chart compares the clearing price of uranium with the spot price
          of U3O8, offering insights into market trends..."
              />
            </a>
            <a href="/forward-uranium" className="block">
              <Data1ForwardUranium
                fontSize={10}
                desc="This chart illustrates the uranium forward curve, showing the
          projected prices for uranium at future dates based on..."
              />
            </a>
            {/* <Data1UraniumSpotPrice
              fontSize={10}
              desc="The uranium spot price has experienced significant movement over the
          past year, reflecting growing interest in nuclear energy..."
            /> */}
          </div>

          <div className="w-full px-2 md:px-20 bg-green/10">
            {/* <FullUraniumMarketsTable /> */}
            <ScrollToTopLink to="/table/uranium-market-table">
              <HalfUraniumMarketsTable showFullTable={false} visibleRows={5} />
            </ScrollToTopLink>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataPricePremiums;
