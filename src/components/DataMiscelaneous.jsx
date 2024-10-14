import React, { useEffect, useState } from "react";
import Data3DrivingForces from "./Data3DrivingForces";
import Data3SmallModularReactor from "./Data3SmallModularReactor";

const DataMiscelaneous = () => {
  const [nationsCommittingData, setNationsCommittingData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchNationsCommittingData = async () => {
    try {
      const response = await fetch(
        "https://web-production-d96b.up.railway.app/other-demand/nations-committing/"
      );
      const data = await response.json();
      setNationsCommittingData(data);
    } catch (error) {
      console.error("Error fetching nations committing data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNationsCommittingData();
  }, []);

  if (loading) {
    return <div className="px-6 md:px-20">Loading...</div>;
  }

  // Check if data is null, empty, or undefined
  if (!nationsCommittingData || nationsCommittingData.length === 0) {
    return (
      <div
        id="miscelaneous"
        className="border- border-white/10 pb- pt-8 rounded-md"
      >
        <h2 className="flex px-1 md:px-20 items-center text-[1rem] md:text-[1.6rem] frank mb-2 lg:mb-3 font-semibold text-white capitalize">
          <i className="ri-menu-4-fill text-lime1 mr-[7px]"></i>
          Miscelaneous
        </h2>
        <p className="text-white/90 px-1 md:px-20 text-[15px] md:text-[16.5px] leading-7 mt-4 font-light mb-3 md:mb-16">
          Data not available.
        </p>
      </div>
    );
  }

  return (
    <div
      id="miscelaneous"
      className="border- border-white/10 pb-24 pt-8 rounded-md"
    >
      <h2 className="flex px-6 md:px-20 items-center text-[1rem] md:text-[1.6rem] frank mb-2 lg:mb-3 font-semibold text-white capitalize">
        <i className="ri-menu-4-fill text-lime1 mr-[7px]"></i>
        Miscelaneous
      </h2>
      <p className="text-white/90 px-6 md:px-20 text-[15px] md:text-[16.5px] leading-7 mt-4 font-light mb-3 md:mb-16">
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
          <Data3DrivingForces nationsCommittingData={nationsCommittingData} />
        </div>
        <Data3SmallModularReactor />
      </div>
    </div>
  );
};

export default DataMiscelaneous;
