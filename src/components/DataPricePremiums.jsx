import Data1UraniumSpotPrice from "./Data1UraniumSpotPrice";
import Data1PJM2Resource from "./Data1PJM2Resource";
import Data1ForwardUranium from "./Data1ForwardUranium";
import { HalfUraniumMarketsTable } from "./Data1UraniumMarketsTable";
import ScrollToTopLink from "./ScrollToTopLink";
import DataUraniumChart from "./DataUraniumChart";
import Data1UraniumSpotPriceByAPI from "./Data1UraniumSpotPriceByAPI";

const DataPricePremiums = ({ spotPriceData, bullMarketData }) => {
  return (
    <div id="pricepremium" className="w-full overflow-hidden -mb-0 md:-mb-28">
      <div className="border- border-white/10  py-8 rounded-md">
        <div className="flex md:flex-row flex-col items-center md:space-x-4 px-6 md:px-20">
          <h2 className="text-xl text-center md:text-start md:text-2xl w-auto md:w-[280px] font-bold text-black1/90 frank">
            Price and Premiums
          </h2>
          <div className="w-full h-[4px] rounded-lg bg-green/70 mt-1 md:mt-0"></div>{" "}
          {/* Green Border Line with 50% width */}
        </div>
        <p className="text-lightgray px-6 md:px-20 text-[15px] md:text-[16.5px] leading-7 mt-4 font-normal mb-3 md:mb-16">
          The Price and Premiums section offers insights into key uranium market
          trends through five charts. Together, these charts provide a snapshot
          of uranium pricing, market momentum, cost dynamics, and nuclear power
          trends, helping stakeholders understand the industry's current state
          and future potential.
        </p>

        {/* Charts */}
        <div className="space-y-16">
          <div className="w-full px-2 md:px-20">
            {/* <Data1UraniumSpotPrice data={spotPriceData} /> */}
          </div>

          <div className="mb-10 px-2 md:px-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 gap-y-4">
            {/* <a href="/bull-market" className="block">
              <Data1BullMarket data={bullMarketData} />
            </a> */}
            <Data1UraniumSpotPrice data={spotPriceData} fontSize={10} />

            <a href="/pjm" className="block">
              <Data1PJM2Resource fontSize={10} />
            </a>
            <a href="/forward-uranium" className="block">
              <Data1ForwardUranium fontSize={8} />
            </a>

            {/* <div className="pl-3">
              <div className=" mb-5">
                <h1 className="font-medium text-black1/90 text-lg lg:text-xl mt-1">
                  Uranium Daily Price
                </h1>
                <p className="mt-2 font-medium text-date text-sm">
                  source:{" "}
                  <a
                    href="https://www.tradingview.com/"
                    target="_blank"
                    className="text-date hover:text-lime2 transition-all duration-200"
                  >
                    Trading View
                  </a>
                </p>
              </div>
              <DataUraniumChart />
            </div> */}

            {/* Add more chart components here as needed */}
          </div>

          <div className="px-2 md:px-16">
            <a href="/spot-price-uranium" className="block">
              <Data1UraniumSpotPriceByAPI />
            </a>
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
