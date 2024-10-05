import Data1BullMarket from "./Data1BullMarket";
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
      className="border-b border-white/10 pb-20 pt-8 rounded-md px-6 lg:px-0"
    >
      <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-2 lg:mb-3 font-medium text-white capitalize">
        <i className="ri-menu-4-fill text-lime1 text-bold text-xl mr-2"></i>
        Price and Premiums
      </h2>
      <p className="text-white/40 text-[16px] mt-2 font-light mb-3 md:mb-12">
        The Price and Premiums section offers insights into key uranium market
        trends through five charts. These include Uranium Spot Prices, the New
        Uranium Bull Market, the PJM Resource Clearing Price vs. U3O8, the SWU
        over U3O8 Ratio, and Global Nuclear Electricity Generation by Reactor
        Age. Together, these charts provide a snapshot of uranium pricing,
        market momentum, cost dynamics, and nuclear power trends, helping
        stakeholders understand the industry's current state and future
        potential.
      </p>

      {/* charts */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-10">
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
      </div>

      {/* The last two charts taking half width each */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 sm:gap-10 sm:mt-10 mt-4">
        <a href="/swu">
          <Data1SWUOver data={swuData} />
        </a>
        <a href="/nuclear-electricity">
          <Data1NuclearElectricity data={nuclearElectricityData} />
        </a>
      </div>
    </div>
  );
};

export default DataPricePremiums;
