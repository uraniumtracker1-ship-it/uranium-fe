import { useContext } from "react";
import Loader from "./Loader";
import { InvestmentContext } from "../context/InvestmentContext";

const PerformanceTableSPUT = () => {
  const { performanceTableData, loading, error } =
    useContext(InvestmentContext);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  // Destructuring data for easier reference
  const data = performanceTableData?.sprott_physical_uranium_trust; // Using optional chaining

  // Check if data is null, undefined, or empty
  if (!data || Object.keys(data).length === 0) {
    return <div>No performance data available.</div>;
  }

  // Define the keys that need custom styling
  const highlightedRows = [
    "Implied U3O8 Appreciation",
    "Pounds Purchased Today",
    "Total Pounds Purchased",
  ];

  return (
    <div className="overflow-x-auto bg-zinc-800/2 border-zinc-700/40 border mt-10 p-8  rounded-lg w-full">
      <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-6 font-medium text-lime1 capitalize">
        Sprott Physical Uranium Trust
      </h2>

      <table className="min-w-full table-auto mt-9">
        <tbody>
          {Object.keys(data).map((key, index) => (
            <tr
              key={index}
              className={`border-b border-white/5 ${
                highlightedRows.includes(key)
                  ? "bg-zinc-800/40 text-lime2 font-bold"
                  : "text-white/80"
              }`}
            >
              <td className="px-6 py-3 text-[14px] font-semibold tracking-[0.5px]">
                {key}
              </td>
              <td className="px-6 py-3 text-[14px] text-white/40">
                {data[key]}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PerformanceTableSPUT;
