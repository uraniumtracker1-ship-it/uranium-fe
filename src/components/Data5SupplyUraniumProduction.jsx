import React from "react";
import uraniumProduction from "../uranium_production";

const Data5SupplyUraniumProduction = ({
  showFullTable = false, // Control whether to show the full table
  visibleRows = 3, // Number of rows to display if not showing full table
  visibleColumns = 3, // Number of columns to display if not showing full table
}) => {
  // Extract the years to use as table headers dynamically
  const allYears = Object.keys(uraniumProduction["Kazakhstan"]); // Assuming all countries have data for the same years

  // Determine which columns to display
  const yearsToDisplay = showFullTable
    ? allYears
    : allYears.slice(0, visibleColumns);

  // Determine which rows to display
  const countries = Object.keys(uraniumProduction);
  const rowsToDisplay = showFullTable
    ? countries
    : countries.slice(0, visibleRows);

  return (
    <div className="rounded-lg group">
      <div className="">
        <div className="w-full overflow-y-scroll bg-green/10 group-hover:bg-green/20 border-date/20 p-2 rounded-md">
          <table className="w-full text-[10.2px] text-left text-lightgray">
            <thead className="border-b border-date/10 uppercase text-[13px]">
              <tr>
                <th className="px-4 py-2">Country</th>
                {yearsToDisplay.map((year) => (
                  <th key={year} className="px-4 py-2">
                    {year}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rowsToDisplay.map((country, index) => (
                <tr key={index} className="border-b border-date/10">
                  <td className="px-4 py-2 text-[13px] text-date font-normal">
                    {country}
                  </td>
                  {yearsToDisplay.map((year) => (
                    <td
                      key={year}
                      className="px-4 py-2 text-[13px] text-date font-normal"
                    >
                      {country === "% of world demand"
                        ? `${uraniumProduction[country][year] || "0"}%`
                        : uraniumProduction[country][year]
                        ? Number(
                            uraniumProduction[country][year]
                          ).toLocaleString()
                        : "0"}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="mt-4">
        <h1 className="font-medium group-hover:underline text-black1/90 text-start text-[15px] md:text-[20px]">
          Uranium Production
        </h1>
        <p className="mt-1 font-medium text-date text-sm">
          Source:{" "}
          <a
            target="_blank"
            className="text-date hover:text-green transition-all duration-200"
            href="https://world-nuclear.org/"
          >
            world-nuclear.org
          </a>
        </p>
        <p className="mt-1.5 text-black1/70 text-sm">
          This chart highlights uranium production by country, showcasing the
          leading producers that...
        </p>
      </div>
    </div>
  );
};

export default Data5SupplyUraniumProduction;
