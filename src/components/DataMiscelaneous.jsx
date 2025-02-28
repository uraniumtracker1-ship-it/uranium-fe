import Data3DrivingForces from "./Data3DrivingForces";
import SEO from "./SEO";

const DataMiscelaneous = () => {
  return (
    <div
      id="miscelaneous"
      className="border- border-white/10 pb-24 pt-8 rounded-md"
    >
      <SEO
        title="Uranium Trend Drivers | Sustainability, Efficiency & Global Demand"
        description="Explore key uranium trend drivers, including its role in sustainable energy, low CO2 emissions, nuclear power expansion, and efficiency compared to renewable alternatives."
        keywords="Uranium trend drivers, Sustainable energy, Nuclear power growth, Low CO2 emissions, Net-zero commitments, Uranium efficiency, Renewable energy alternatives, Global decarbonization"
        path="/data#miscelaneous"
      />

      <div className="flex md:flex-row flex-col items-center md:space-x-4 px-6 md:px-20">
        <h2 className="text-xl text-center md:text-start md:text-2xl w-auto md:w-[340px] font-bold text-black1/90 frank">
          Uranium Trend Drivers
        </h2>
        <div className="w-full h-[4px] rounded-lg bg-green/70 mt-1 md:mt-0"></div>{" "}
        {/* Green Border Line with 50% width */}
      </div>
      <p className="text-lghtgray px-6 md:px-20 text-[15px] md:text-[16.5px] leading-7 mt-4 font-normal mb-3 md:mb-16">
        Uranium is crucial for sustainable energy, offering low CO2 emissions
        essential for global decarbonization. With many countries committing to
        net-zero emissions, nuclear power's importance grows. It boasts the
        lowest mortality rate per terawatt hour (TWh) and significantly reduces
        radioactivity after use. Moreover, uranium requires less land than solar
        and wind energy, making it a more efficient option.
      </p>

      {/* charts */}
      <div className="grid grid-cols-1 sm:grid-cols-1 gap-7">
        <div className="px-6 md:px-20 pb-10">
          <Data3DrivingForces />
        </div>
      </div>
    </div>
  );
};

export default DataMiscelaneous;
