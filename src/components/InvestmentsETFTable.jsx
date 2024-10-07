import ETFCombineChart from "./ETFCombineChart";
import TableETF from "./TableETF";

const InvestmentsETFTable = (etfChartData) => {
  return (
    <div className="bg-zinc-800/30 p-8 rounded-md mb-7 mt-20">
      <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-6 font-medium text-white capitalize">
        ETF/Trust Holdings
      </h2>
      {/* <TableETF /> */}
      <ETFCombineChart data={etfChartData}/>
    </div>
  );
};

export default InvestmentsETFTable;
