import React from "react";
import SEO from "./SEO";

const Data5SupplyAvailabilityMap = ({
  desc,
  height = "290",
  width = "100%",
}) => {
  return (
    <div className="w-full">
      <SEO
        title="Global Uranium Availability | Resources for Nuclear Energy"
        description="Explore the worldwide distribution of uranium resources, highlighting key regions that supply this essential element for nuclear power generation."
        keywords="Global uranium resources, Uranium availability, Uranium mining worldwide, Nuclear energy supply, Uranium deposits, Top uranium-producing regions"
        path="/supply-availability-map"
      />

      <div className="w-full mt-5 sm:mt-5 flex justify-center mx-auto">
        <iframe
          title="Uranium Availability Map"
          src="https://datawrapper.dwcdn.net/Evbfc/1/"
          width={width}
          height={height}
          frameBorder="0"
          scrolling="no"
          className=" w-[95%] mx-auto sm:w-full  text-black1/90"
        ></iframe>
      </div>
      <div className="pl-3 ">
        <h1 className="font-medium text-black1/90 text-lg lg:text-xl mt-">
          ⁠Availability of Uranium Worldwide
        </h1>
        <p className="mt-2 font-normal text-date text-sm">
          Source:{" "}
          <a
            target="_blank"
            className="text-date hover:text-green transition-all duration-200"
            href="https://world-nuclear.org/"
          >
            world-nuclear.org
          </a>
        </p>
        <p className="mt-1.5 text-black1/70 text-sm">{desc}</p>
      </div>
    </div>
  );
};

export default Data5SupplyAvailabilityMap;
