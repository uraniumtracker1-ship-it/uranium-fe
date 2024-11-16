import React from "react";

const Data5SupplyAvailabilityMap = () => {
  return (
    <div className="w-full pb-20 px-6 md:px-20">
      <h1 className="font-semibold frank text-black1/90 text-start text-[16px] md:text-[24px] mt- pt-1 w-fit">
        Availability Of Uranium
      </h1>
      <p className="mt-1 font-normal text-date text-sm">
        source:{" "}
        <a
          target="_blank"
          className="text-date hover:text-green transition-all duration-200"
          href="https://world-nuclear.org/"
        >
          world-nuclear.org
        </a>
      </p>

      <div className="w-full mt-5 flex justify-center">
        <iframe
          title="Uranium Availability Map"
          src="https://datawrapper.dwcdn.net/Evbfc/1/"
          width="100%"
          height="460"
          frameBorder="0"
          scrolling="no"
          className=" max-w-[1000px] w-full md:w-[70%] text-black1/90"
        ></iframe>
      </div>
    </div>
  );
};

export default Data5SupplyAvailabilityMap;
