import { data } from "../nuclear_generation_by_country";

const Data5SupplyNuclearGenerationCountry = ({
  desc,
  showFullTable = false,
  visibleRows = 2,
}) => {
  const rowsToDisplay = showFullTable
    ? data.nuclear_data
    : data.nuclear_data.slice(0, visibleRows);

  // Determine which years to display when not in full table mode
  const yearKeys = showFullTable
    ? Object.keys(data.nuclear_data[0].nuclear_share_percentage)
    : [Object.keys(data.nuclear_data[0].nuclear_share_percentage).pop()];

  return (
    <div className="rounded-lg group">
      <div className="">
        {/* Scrollable container for the table */}
        <div className="w-full overflow-y-scroll bg-green/10 group-hover:bg-green/20 border-date/20 p-2 rounded-md">
          <table className="min-w-full border-collapse text-start text-[13px]">
            <thead className="border-b border-date/10 uppercase text-[13px]">
              <tr>
                <th
                  rowSpan={2}
                  className="border-b border-date/20 border-r px-4 py-[8px] text-left"
                >
                  Country
                </th>
                <th
                  colSpan={yearKeys.length}
                  className="border-b border-date/20 border-r px-4 py-[8px] text-left"
                >
                  Nuclear Share of Electricity (%)
                </th>
                <th
                  colSpan={2}
                  className="border-b border-date/20 px-4 py-[8px] text-left"
                >
                  Nuclear Electricity Production (Billion kWh)
                </th>
              </tr>
              <tr>
                {yearKeys.map((year, index, array) => (
                  <th
                    key={year}
                    className={`border-b border-date/20 px-4 py-[13.5px] text-center ${
                      index === array.length - 1
                        ? "border-r border-date/10"
                        : ""
                    }`}
                  >
                    {year}
                  </th>
                ))}
                <th className="border-b border-date/20 border-r px-4 py-[13.5px] text-center">
                  2022
                </th>
                <th className="border-b border-date/20 px-4 py-[13.5px] text-center">
                  2023
                </th>
              </tr>
            </thead>
            <tbody className="bg-bg text-date font-normal">
              {rowsToDisplay.map((countryData, index) => (
                <tr key={index} className="border-b border-date/10 ">
                  <td className="px-4 py-[13.5px] border-r border-date/10 whitespace-nowrap">
                    {countryData.country}
                  </td>
                  {yearKeys.map((year, idx, array) => (
                    <td
                      key={year}
                      className={`px-4 py-[13.5px] text-center ${
                        idx === array.length - 1
                          ? "border-r border-date/10"
                          : ""
                      }`}
                    >
                      {countryData.nuclear_share_percentage[year] || 0}
                    </td>
                  ))}
                  <td className="px-4 py-[13.5px] border-r border-date/10 text-center">
                    {countryData.nuclear_production_billion_kwh[2022] || 0}
                  </td>
                  <td className="px-4 py-[13.5px] text-center">
                    {countryData.nuclear_production_billion_kwh[2023] || 0}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="mt-4">
        <h1 className="font-medium group-hover:underline text-black1/90 text-start text-[15px] md:text-[20px]">
          Nuclear Generation By Country
        </h1>
        <p className="mt-1 font-medium text-date text-sm">
          Source:{" "}
          <a
            target="_blank"
            className="text-date hover:text-green transition-all duration-200"
            href="https://world-nuclear.org/"
          >
            World Nuclear Association
          </a>
        </p>
        <p className="mt-1.5 text-black1/70 text-sm">{desc}</p>
      </div>
    </div>
  );
};

export default Data5SupplyNuclearGenerationCountry;
