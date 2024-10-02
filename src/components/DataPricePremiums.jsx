import Data1BullMarket from "./Data1BullMarket";
import Data1NuclearElectricity from "./Data1NuclearElectricity";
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
  console.log(swuData);
  return (
    <div
      id="pricepremium"
      className="border-b border-white/10 pb-20 pt-8 rounded-md px-6 lg:px-0"
    >
      <h2 className="flex items-center text-[1rem] md:text-[1.4rem]  frank mb-6 lg:mb-12 font-medium text-white capitalize">
        <i className="ri-menu-4-fill text-lime1 text-bold text-xl mr-2"></i>
        Price and Premiums
      </h2>

      {/* charts */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3  gap-4 sm:gap-10">
        <Data1UraniumSpotPrice data={pricesData} />
        <Data1BullMarket data={bullMarketData} />
        <Data1SWUOver data={swuData} />
        <Data1PJMResource data={pjmData} />
        <Data1NuclearElectricity data={nuclearElectricityData} />
      </div>
    </div>
  );
};

export default DataPricePremiums;
