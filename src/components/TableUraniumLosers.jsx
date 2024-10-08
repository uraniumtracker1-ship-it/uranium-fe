import { flags } from "../flagsData";

const UraniumTableLosers = ({ homeData }) => {
  // Helper function to determine the color based on the value
  const getColorClass = (value) => {
    return value < 0 ? "text-red-500" : "text-green-500";
  };

  // Function to get the flag SVG based on country name
  const getCountryFlag = (countryName) => {
    const country = flags.countries.find(
      (flag) => flag.name.toLowerCase() === countryName.toLowerCase()
    );
    return country ? country.svg : countryName; // Return SVG if found, otherwise return the country name
  };

  // Ensure that homeData, homeData.top_losers exist and are valid
  if (!homeData || !homeData.top_losers || homeData.top_losers.length === 0) {
    return <p className="text-white">No data available</p>;
  }

  return (
    <div className="w-full lg:w-[60%] mb-10 lg:mb-0" id="uranium-table-section">
      <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-6 lg:mb-12 font-medium text-white capitalize">
        <i className="ri-menu-4-fill text-lime1 text-bold text-xl mr-2"></i>
        Uranium top losers today
      </h2>

      <div id="uranium-compo" className="overflow-x-auto">
        <div className="component-uranium" id="uranium-stocks">
          <table className="w-full uranium-stocks-table min-w-[600px]">
            <thead className="bg-bg text-white/30 border-b border-white/10">
              <tr>
                <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                  Country
                </th>
                <th className="px-2 py-2 md:px-5 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                  Symbol
                </th>
                <th className="px-2 py-2 md:px-5 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                  Name
                </th>
                <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                  Current Price
                </th>
                <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                  Last Price
                </th>
                <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                  Return (1D)
                </th>
                <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                  Volume
                </th>
                <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                  Return (1M)
                </th>
                <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                  Return (1Y)
                </th>
              </tr>
            </thead>
            <tbody className="bg-bg text-gray-300">
              {homeData.top_losers.map((data, index) => (
                <tr
                  key={data.id || index} // Use index as fallback if id is missing
                  className="hover:bg-zinc-800/30 py-2 border-b border-white/10 text-[13px] text-start"
                >
                  <td
                    className="px-4 py-[16px]"
                    dangerouslySetInnerHTML={{
                      __html: getCountryFlag(data.country_name),
                    }}
                  ></td>
                  <td className="px-5 py-[16px] font-semibold">
                    {data.symbols || "N/A"}
                  </td>
                  <td className="px-5 py-[16px] text-[14px]">
                    {data.name || "N/A"}
                  </td>
                  <td className="px-4 py-[16px]">
                    ${parseFloat(data.current_price || 0).toFixed(2)}
                  </td>
                  <td className="px-4 py-[16px]">
                    ${parseFloat(data.last_price || 0).toFixed(2)}
                  </td>
                  <td
                    className={`px-4 py-[16px] ${getColorClass(
                      parseFloat(data.change_1d || 0)
                    )}`}
                  >
                    {parseFloat(data.change_1d || 0).toFixed(2)}%
                  </td>
                  <td className="px-4 py-[16px]">
                    {parseInt(data.volume || 0).toLocaleString()}
                  </td>
                  <td
                    className={`px-4 py-[16px] ${getColorClass(
                      parseFloat(data.change_1m || 0)
                    )}`}
                  >
                    {parseFloat(data.change_1m || 0).toFixed(2)}%
                  </td>
                  <td
                    className={`px-4 py-[16px] ${getColorClass(
                      parseFloat(data.change_1y || 0)
                    )}`}
                  >
                    {parseFloat(data.change_1y || 0).toFixed(2)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default UraniumTableLosers;
