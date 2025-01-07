import React from "react";

const Data2ReactorTopLoadFactor = ({
  desc,
  data,
  showFullTable = false, // Control whether to show the full table
  visibleRows = 3, // Number of rows to display if not showing full table
}) => {
  // Access the correct table data
  const tableData = data.tables["top_load_factor_(2022)"];
  const rowsToDisplay = showFullTable
    ? tableData.data
    : tableData.data.slice(0, visibleRows);

  // Determine which columns to display
  const columnsToDisplay = showFullTable
    ? [
        "Reactor Name",
        "Model",
        "Process",
        "Net Capacity (MWe)",
        "Load Factor",
        "Location",
      ]
    : ["Reactor Name", "Model", "Process"];

  return (
    <div className="rounded-lg group">
      <div className="">
        {/* Scrollable container for the table */}
        <div className="w-full overflow-y-scroll bg-green/10 group-hover:bg-green/20 p-2 rounded-md">
          <table className="w-full text-[10.2px] text-left text-lightgray">
            <thead className="border-b border-date/10 uppercase text-[13px]">
              <tr>
                {columnsToDisplay.includes("Reactor Name") && (
                  <th className="px-4 py-2">Reactor Name</th>
                )}
                {columnsToDisplay.includes("Model") && (
                  <th className="px-4 py-2">Model</th>
                )}
                {columnsToDisplay.includes("Process") && (
                  <th className="px-4 py-2">Process</th>
                )}
                {columnsToDisplay.includes("Net Capacity (MWe)") && (
                  <th className="px-4 py-2">Net Capacity (MWe)</th>
                )}
                {columnsToDisplay.includes("Load Factor") && (
                  <th className="px-4 py-2">Load Factor</th>
                )}
                {columnsToDisplay.includes("Location") && (
                  <th className="px-4 py-2">Location</th>
                )}
              </tr>
            </thead>
            <tbody>
              {rowsToDisplay.map((row, index) => (
                <tr key={index} className="border-b border-date/10">
                  {columnsToDisplay.includes("Reactor Name") && (
                    <td className="px-4 py-2 text-[13px] text-date font-normal">
                      <a
                        href={row["Reactor Name"].url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                      >
                        {row["Reactor Name"].text}
                      </a>
                    </td>
                  )}
                  {columnsToDisplay.includes("Model") && (
                    <td className="px-4 py-2 text-[13px] text-date font-normal">
                      {row.Model}
                    </td>
                  )}
                  {columnsToDisplay.includes("Process") && (
                    <td className="px-4 py-2 text-[13px] text-date font-normal">
                      {row.Process}
                    </td>
                  )}
                  {columnsToDisplay.includes("Net Capacity (MWe)") && (
                    <td className="px-4 py-2 text-[13px] text-date font-normal">
                      {row["Net Capacity (MWe)"]}
                    </td>
                  )}
                  {columnsToDisplay.includes("Load Factor") && (
                    <td className="px-4 py-2 text-[13px] text-date font-normal">
                      {row["Load Factor"]}
                    </td>
                  )}
                  {columnsToDisplay.includes("Location") && (
                    <td className="px-4 py-2 text-[13px] text-date font-normal">
                      <a
                        href={row.Location.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                      >
                        {row.Location.text}
                      </a>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="mt-4">
        <h1 className="font-medium group-hover:underline text-black1/90 text-start text-[15px] md:text-[20px]">
          ⁠Top Load Factor Reactors
        </h1>
        <p className="mt-1 font-medium text-date text-sm">
          Source:{" "}
          <a
            target="_blank"
            rel="noopener noreferrer"
            className="text-date hover:text-green transition-all duration-200"
            href="https://world-nuclear.org/"
          >
            world-nuclear.org
          </a>
        </p>
        <p className="mt-1.5 text-black1/70 text-sm">
          {desc}
        </p>
      </div>
    </div>
  );
};

export default Data2ReactorTopLoadFactor;
