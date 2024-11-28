import { PiNuclearPlantFill } from "react-icons/pi";
import { MdElectricBolt } from "react-icons/md";
import { GiReactor } from "react-icons/gi";
import { data } from "../nuclear";

const Data2ReactorDatabase = () => {
  return (
    <div className=" mt-5 ">
      <h2 className="font-bold frank text-black1/90 text-start text-[16px] md:text-[25px] mt-3 py-1 w-fit">
        {/* Reactor Database */}
      </h2>

      {/* Responsive grid */}
      <div className="flex flex-wrap gap-6 md:gap-24">
        {/* 1 */}
        <div className="w-fit sm:w-[300px] flex text-start flex-col py-9 rounded-md">
          <h1 className="text-[50px] mt-[-1rem] md:mt-[-2rem] md:text-[70px] text-lightgray font-semibold">
            {data.summary_statistics.operating_reactors.total}
          </h1>
          <p className="text-green text-[14px] md:mt-[-14px] flex items-center gap-x-2">
            <span>
              <PiNuclearPlantFill className="text-[16px]" />
            </span>{" "}
            Operable Reactors
          </p>
          <p className="text-green text-[16px] mt-1 font-semibold flex items-center gap-x-2">
            {data.summary_statistics.operating_reactors.net_capacity}
          </p>
        </div>

        {/* 2 */}
        <div className="w-fit sm:w-[300px] flex text-start flex-col py-9 rounded-md">
          <h1 className="text-[50px] mt-[-1rem] md:mt-[-2rem] md:text-[70px] text-lightgray font-semibold">
            {data.summary_statistics.global_electricity_generation.share}
          </h1>
          <p className="text-green text-[14px] md:mt-[-14px] flex items-center gap-x-2">
            <span>
              <MdElectricBolt className="text-[16px]" />
            </span>{" "}
            Share of Global Electricity Generation
          </p>
          <p className="text-green text-[16px] mt-1 font-semibold flex items-center gap-x-2">
            {data.summary_statistics.global_electricity_generation.total}
          </p>
        </div>

        {/* 3 */}
        <div className="w-fit sm:w-[300px] flex text-start flex-col py-9 rounded-md">
          <h1 className="text-[50px] mt-[-1rem] md:mt-[-2rem] md:text-[70px] text-lightgray font-semibold">
            {data.summary_statistics.reactors_under_construction.total}
          </h1>
          <p className="text-green text-[14px] md:mt-[-14px] flex items-center gap-x-2">
            <span>
              <GiReactor className="text-[16px]" />
            </span>{" "}
            Reactors Under Construction
          </p>
          <p className="text-green text-[16px] mt-1 font-semibold flex items-center gap-x-2">
            {data.summary_statistics.reactors_under_construction.net_capacity}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Data2ReactorDatabase;
