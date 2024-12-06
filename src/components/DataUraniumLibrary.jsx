import React from "react";
import UrnmlibFeatured from "./UrnmlibFeatured";
import UrnmLibCompanyPresentations from "./UrnmLibCompanyPresentations";
import UrnmLibIndustryReports from "./UrnmLibIndustryReports";
import UrnmLibInfographics from "./UrnmLibInfographics";
import UrnmLibResearchReports from "./UrnmLibResearchReports";

const DataUraniumLibrary = () => {
  return (
    <div id="uraniumlibrary" className="w-full overflow-hidden -mb-0 md:-mb-28">
      <div className="border- border-white/10  py-8 rounded-md">
        <div className="flex md:flex-row flex-col items-center md:space-x-4 px-6 md:px-20">
          <h2 className="text-xl text-center md:text-start md:text-2xl w-auto md:w-[280px] font-bold text-black1/90 frank">
            Uranium Library
          </h2>
          <div className="w-full h-[4px] rounded-lg bg-green/70 mt-1 md:mt-0"></div>{" "}
          {/* Green Border Line with 50% width */}
        </div>
        <p className="text-lightgray px-6 md:px-20 text-[15px] md:text-[16.5px] leading-7 mt-4 font-normal mb-3 ">
          A curated collection of insightful resources, including company
          presentations, industry reports, infographics, and research papers.
          Dive into comprehensive knowledge about the uranium sector and stay
          informed with the latest trends and data.
        </p>
      </div>

      <div className="px-6 md:px-20 pb-28 flex flex-col space-y-20">
        {/* featured  */}
        <UrnmlibFeatured />
        <UrnmLibCompanyPresentations />
        <UrnmLibInfographics />
        <UrnmLibResearchReports />
        <UrnmLibIndustryReports />
      </div>
    </div>
  );
};

export default DataUraniumLibrary;
