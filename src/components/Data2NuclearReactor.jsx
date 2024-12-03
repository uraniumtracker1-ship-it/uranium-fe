import React from "react";
import map from "../assets/DataPage_Img/Nuclear-reactor-transparent.png";

const Data2NuclearReactorTable = ({ data }) => {
  const regions = Object.keys(data.regional_breakdown);

  return (
    <div className="bg-zinc-800/2  border-date/20 rounded-lg">
      <div>
        <h1 className="font-semibold text-black1/90 text-lg lg:text-xl mt-2">
          Nuclear Reactor by Region
        </h1>
        <p className="text-lightgray text-sm lg:text-[15px] mt-2 font-normal">
          {data.title}. <br /> The table below shows the number of operational,
          under-construction, and planned nuclear reactors across various
          regions.
        </p>

        <p className="mt-2 font-medium text-date text-xs lg:text-sm">
          source:{" "}
          <a
            target="_blank"
            className="text-date hover:text-green transition-all duration-200"
            href="https://world-nuclear.org/"
          >
            world-nuclear.org
          </a>
        </p>
      </div>

      {/* Responsive image */}
      <div className="mt- h-[320px] md:h-[350px] lg:h-[360px] w-full">
        <img
          className="w-full h-full object-contain"
          src={map}
          alt="Nuclear Reactor Map"
        />
      </div>
    </div>
  );
};

export default Data2NuclearReactorTable;
