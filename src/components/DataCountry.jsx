import DataCountryCards from "./DataCountryCards";

const DataCountry = () => {
  return (
    <div
      id="country"
      className="border- border-white/10  pt-8 rounded-md md:-mb-28"
    >
      <div className="flex md:flex-row flex-col items-center md:space-x-4 px-6 md:px-20">
        <h2 className="text-xl text-center md:text-start md:text-2xl w-auto md:w-[240px] font-bold text-black1/90 frank">
          Country Results
        </h2>
        <div className="w-full h-[4px] rounded-lg bg-green/70 mt-1 md:mt-0"></div>{" "}
        {/* Green Border Line with 50% width */}
      </div>
      <p className="text-lightgray px-6 md:px-20 text-[15px] md:text-[16.5px] leading-7 mt-4 font-normal mb-3 md:mb-0">
        The Country Pages in this section present summaries of recent
        developments and performance data for countries with reactors in
        operation, and updates on those new entrant countries with their first
        nuclear reactors under construction.
      </p>

      <div className="mt-16 mb-20">
        <DataCountryCards/>
      </div>
    </div>
  );
};

export default DataCountry;
