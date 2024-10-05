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
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Molestias
        expedita id accusantium quos, repellendus, adipisci quibusdam quo vero,
        reiciendis suscipit temporibus eos officia odit harum repellat maxime
        nam possimus consectetur. Lorem ipsum dolor sit amet consectetur
        adipisicing elit. Laboriosam dignissimos inventore porro beatae at saepe
        nihil, magni error sint aspernatur consectetur odit aliquam, animi
        incidunt. Quam eum iusto iure alias?
      </p>

      {/* charts */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-10">
        {/* The first 3 charts */}
        <Data1UraniumSpotPrice data={pricesData} />
        <Data1BullMarket data={bullMarketData} />
        {/* <Data1PJMResource data={pjmData} />{" "} */}
        <Data1PJM2Resource />
      </div>

      {/* The last two charts taking half width each */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 sm:gap-10 sm:mt-10 mt-4">
        <Data1SWUOver data={swuData} />
        <Data1NuclearElectricity data={nuclearElectricityData} />
      </div>
    </div>
  );
};

export default DataPricePremiums;
