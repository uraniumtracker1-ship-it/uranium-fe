import React, { useEffect, useState } from "react";
import Data2AgeOfReactors from "./Data2AgeOfReactors";
import Data2NuclearReactor from "./Data2NuclearReactor";

const DataReactor = () => {
  const [nucleaReactorData, setNucleaReactorData] = useState(null);
  const [nucleaReactorError, setNucleaReactorError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchReactorData = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(
          "https://web-production-d96b.up.railway.app/other-demand/nuclear-reactor/"
        );
        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }
        const data = await response.json();
        setNucleaReactorData(data);
        setNucleaReactorError(null); // Clear any previous errors
      } catch (error) {
        setNucleaReactorError(error.message);
        setNucleaReactorData(null); // Clear any previous data
      } finally {
        setIsLoading(false);
      }
    };

    fetchReactorData();
  }, []);

  return (
    <div>
      <div
        id="reactor"
        className="border- border-white/10 pt-8 rounded-md md:-mb-28"
      >
        <div className="flex md:flex-row flex-col items-center md:space-x-4 px-6 md:px-20">
          <h2 className="text-xl text-center md:text-start md:text-2xl w-auto md:w-[100px] font-bold text-black1/90 frank">
            Reactors
          </h2>
          <div className="w-full h-[4px] rounded-lg bg-green/70 mt-1 md:mt-0"></div>
        </div>
        <p className="text-lightgray px-6 md:px-20 text-[15px] md:text-[16.5px] leading-7 mt-4 font-normal mb-3 md:mb-0">
          Reactors are vital for low-carbon power, but their age and location
          impact their safety and reliability. Older reactors need updates,
          while newer designs are more efficient. Uneven distribution of
          reactors across regions can pose challenges to energy security.
        </p>
      </div>

      <div className="mt-[10rem] pb-10 grid grid-cols-1 md:grid-cols-2 px-3 md:px-20 space-x-8">
        {isLoading ? (
          <div>Loading...</div>
        ) : nucleaReactorError ? (
          <div className="text-red-500">Error: {nucleaReactorError}</div>
        ) : (
          <Data2NuclearReactor data={nucleaReactorData} />
        )}
        <Data2AgeOfReactors />
      </div>
    </div>
  );
};

export default DataReactor;
