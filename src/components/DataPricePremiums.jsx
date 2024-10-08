import CitiBaseTable from "./citiBasetable";
import Data1BullMarket from "./Data1BullMarket";
import Data1CitiBaseTable from "./Data1CitiBaseTable";
import Data1EnrichmentConversion from "./Data1EnrichmentConversion";
import Data1NuclearElectricity from "./Data1NuclearElectricity";
import Data1PJM2Resource from "./Data1PJM2Resource";
import Data1PJMResource from "./Data1PJMResource";
import Data1SWUOver from "./Data1SWUOver";
import Data1UraniumSpotPrice from "./Data1UraniumSpotPrice";

const DataPricePremiums = ({
  // pricesData,
  spotPriceData,
  bullMarketData,
  swuData,
  pjmData,
  nuclearElectricityData,
}) => {
  return (
    <div id="pricepremium" className="border- border-white/10 pt-8 py-16 ">
      <h2 className="flex md:px-20 px-1 items-center text-[1rem] md:text-[1.6rem] frank mb-2 lg:mb-3 font-semibold text-white capitalize">
        <i className="ri-menu-4-fill text-lime1 mr-[7px]"></i>
        Price and Premiums
      </h2>
      <p className="text-white/90 md:px-20 px-1 text-[15px] md:text-[16.5px] leading-7 mt-4 font-light mb-3 md:mb-16">
        The Price and Premiums section offers insights into key uranium market
        trends through five charts. Together, these charts provide a snapshot of
        uranium pricing, market momentum, cost dynamics, and nuclear power
        trends, helping stakeholders understand the industry's current state and
        future potential.
      </p>

      {/* charts */}
      <div className="md:px-20 px-1 pb-28 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-16 ">
        {/* The first 3 charts */}
        <a href="/uranium-spot-price">
          <Data1UraniumSpotPrice data={spotPriceData} />
        </a>
        <a href="/bull-market">
          <Data1BullMarket data={bullMarketData} />
        </a>
        <a href="/pjm" className="inline">
          {/* <Data1PJMResource data={pjmData} />{" "} */}
          <Data1PJM2Resource />
        </a>
        <a href="/swu">
          <Data1SWUOver data={swuData} />
        </a>
        <a href="/nuclear-electricity">
          <Data1NuclearElectricity data={nuclearElectricityData} />
        </a>
        <a href="">
          <Data1EnrichmentConversion />
        </a>
      </div>

      <div className="-mb-[10.9rem]">
        <Data1CitiBaseTable />
      </div>
    </div>
  );
};

export default DataPricePremiums;
