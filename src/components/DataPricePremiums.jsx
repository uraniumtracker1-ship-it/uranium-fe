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
  pricesData,
  bullMarketData,
  swuData,
  pjmData,
  nuclearElectricityData,
}) => {
  return (
    <div
      id="pricepremium"
      className="border- border-white/10 pt-8 py-16 md:px-20 rounded-md px-1"
    >
      <h2 className="flex items-center text-[1rem] md:text-[1.6rem] frank mb-2 lg:mb-3 font-semibold text-white capitalize">
        <i className="ri-menu-4-fill text-lime1 mr-[7px]"></i>
        Price and Premiums
      </h2>
      <p className="text-white/90 text-[15px] md:text-[16.5px] leading-7 mt-4 font-light mb-3 md:mb-16">
        The Price and Premiums section offers insights into key uranium market
        trends through five charts. Together, these charts provide a snapshot of
        uranium pricing, market momentum, cost dynamics, and nuclear power
        trends, helping stakeholders understand the industry's current state and
        future potential.
      </p>

      {/* charts */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-16 ">
        {/* The first 3 charts */}
        <a href="/uranium-spot-price">
          <Data1UraniumSpotPrice data={pricesData} />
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
          <Data1EnrichmentConversion/>
        </a>
      </div>

      <div>
        <Data1CitiBaseTable />
      </div>

      {/* The last two charts taking half width each */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 sm:gap-10 sm:mt-20 mt-4"></div>
    </div>
  );
};

export default DataPricePremiums;
