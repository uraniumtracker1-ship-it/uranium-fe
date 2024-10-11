import PerformanceTableSPUT from "./PerformanceTableSPUT";

const Data5SupplyPerformanceTable = () => {
  return (
    <div className="bg-zinc-800/20 py-20 px-1 md:px-20">
      {/* Heading */}
      <h1 className="font-semibold frank text-white text-start text-[16px] md:text-[24px] mt-3 py-1 w-fit">
        Performance Table
      </h1>

      <div className="mt-5">
        <PerformanceTableSPUT />
      </div>
    </div>
  );
};

export default Data5SupplyPerformanceTable;
