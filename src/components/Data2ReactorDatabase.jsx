import { PiNuclearPlantFill } from "react-icons/pi";
import { MdElectricBolt } from "react-icons/md";
import { GiReactor } from "react-icons/gi";

const Data2ReactorDatabase = () => {
  return (
    <div className=" mt-7 md:mt-20 ">
      <h2 className="font-bold frank text-white text-start text-[16px] md:text-[25px] mt-3 py-1 w-fit">
        {/* Reactor Database */}
      </h2>

      {/* Responsive grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-8">
        {/* 1 */}
        <div className="flex text-start flex-col py-9 bg-zinc-800/20 p-6 shadow-md">
          <h1 className="text-[50px] mt-[-1rem] md:mt-[-2rem] md:text-[100px] text-white/40 font-semibold">
            439
          </h1>
          <p className="text-lime1 text-[15px] md:mt-[-14px] flex items-center gap-x-2">
            <span>
              <PiNuclearPlantFill className="text-[17px]" />
            </span>{" "}
            Operable Reactors
          </p>
        </div>

        {/* 2 */}
        <div className="flex text-start flex-col py-9 bg-zinc-800/20 p-6 shadow-md">
          <h1 className="text-[50px] mt-[-1rem] md:mt-[-2rem] md:text-[100px] text-white/40 font-semibold">
            9%
          </h1>
          <p className="text-lime1 text-[15px] md:mt-[-14px] flex items-center gap-x-2">
            <span>
              <MdElectricBolt className="text-[17px]" />
            </span>{" "}
            Share of Global Electricity Generation
          </p>
        </div>

        {/* 3 */}
        <div className="flex text-start flex-col py-9 bg-zinc-800/20 p-6 shadow-md">
          <h1 className="text-[50px] mt-[-1rem] md:mt-[-2rem] md:text-[100px] text-white/40 font-semibold">
            64
          </h1>
          <p className="text-lime1 text-[15px] md:mt-[-14px] flex items-center gap-x-2">
            <span>
              <GiReactor className="text-[17px]" />
            </span>{" "}
            Reactors Under Construction
          </p>
        </div>
      </div>
    </div>
  );
};

export default Data2ReactorDatabase;
