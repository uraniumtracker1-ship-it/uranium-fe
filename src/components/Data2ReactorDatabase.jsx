import { useState, useEffect } from "react";
import { PiNuclearPlantFill } from "react-icons/pi";
import { MdElectricBolt } from "react-icons/md";
import { GiReactor } from "react-icons/gi";

const Data2ReactorDatabase = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://web-production-d96b.up.railway.app/api/reactor-database/"
        );
        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }
        const result = await response.json();
        setData(result);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error || !data || !data.counters) {
    return <p>No data available</p>;
  }

  return (
    <div className="mt-5">
      <h2 className="font-bold frank text-black1/90 text-start text-[16px] md:text-[25px] mt-3 py-1 w-fit">
        Reactor Database
      </h2>

      {/* Responsive grid */}
      <div className="flex flex-wrap gap-6 md:gap-24">
        {/* 1 */}
        <div className="w-fit sm:w-[300px] flex text-start flex-col py-9 rounded-md">
          <h1 className="text-[50px] mt-[-1rem] md:mt-[-2rem] md:text-[70px] text-lightgray font-semibold">
            {data.counters.OperableReactors?.value || "No data"}
          </h1>
          <p className="text-green text-[14px] md:mt-[-14px] flex items-center gap-x-2">
            <span>
              <PiNuclearPlantFill className="text-[16px]" />
            </span>{" "}
            Operable Reactors
          </p>
          <p className="text-green text-[16px] mt-1 font-semibold flex items-center gap-x-2">
            {data.counters.OperableReactors?.label || "No data"}
          </p>
        </div>

        {/* 2 */}
        <div className="w-fit sm:w-[300px] flex text-start flex-col py-9 rounded-md">
          <h1 className="text-[50px] mt-[-1rem] md:mt-[-2rem] md:text-[70px] text-lightgray font-semibold">
            {data.counters.ShareofGlobalElectricityGeneration?.value ||
              "No data"}
          </h1>
          <p className="text-green text-[14px] md:mt-[-14px] flex items-center gap-x-2">
            <span>
              <MdElectricBolt className="text-[16px]" />
            </span>{" "}
            Share of Global Electricity Generation
          </p>
          <p className="text-green text-[16px] mt-1 font-semibold flex items-center gap-x-2">
            {data.counters.ShareofGlobalElectricityGeneration?.label ||
              "No data"}
          </p>
        </div>

        {/* 3 */}
        <div className="w-fit sm:w-[300px] flex text-start flex-col py-9 rounded-md">
          <h1 className="text-[50px] mt-[-1rem] md:mt-[-2rem] md:text-[70px] text-lightgray font-semibold">
            {data.counters.ReactorsUnderConstruction?.value || "No data"}
          </h1>
          <p className="text-green text-[14px] md:mt-[-14px] flex items-center gap-x-2">
            <span>
              <GiReactor className="text-[16px]" />
            </span>{" "}
            Reactors Under Construction
          </p>
          <p className="text-green text-[16px] mt-1 font-semibold flex items-center gap-x-2">
            {data.counters.ReactorsUnderConstruction?.label || "No data"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Data2ReactorDatabase;
