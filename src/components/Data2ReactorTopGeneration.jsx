import React from "react";

const Data2ReactorTopGeneration = ({
  data,
  showFullTable = false, // Control whether to show the full table
  visibleRows = 3, // Number of rows to display if not showing full table
}) => {
  const rowsToDisplay = showFullTable
    ? data.tables["top_generation_(2022)"].data
    : data.tables["top_generation_(2022)"].data.slice(0, visibleRows);

  const columnsToDisplay = showFullTable
    ? [
        "Reactor Name",
        "Model",
        "Process",
        "Net Capacity (MWe)",
        "Total Generation (2022) (TWh)",
        "Location",
      ]
    : ["Reactor Name", "Model", "Process"];

  return (
    <div className="rounded-lg group">
      <div className="">
        {/* Scrollable container for the table */}
        <div className="w-full overflow-y-scroll bg-green/10 group-hover:bg-green/20 border-date/10 p-2 rounded-md">
          <table className="w-full text-[10.2px] text-left text-lightgray">
            <thead className="border-b border-date/10 uppercase text-[13px]">
              <tr>
                {columnsToDisplay.map((col) => (
                  <th key={col} className="px-4 py-2">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rowsToDisplay.map((row, index) => (
                <tr key={index} className="border-b border-date/10">
                  {columnsToDisplay.map((col) => (
                    <td
                      key={col}
                      className="px-4 py-2 text-[13px] text-date font-normal"
                    >
                      {col === "Reactor Name" || col === "Location" ? (
                        <a
                          href={row[col]?.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className=""
                        >
                          {row[col]?.text}
                        </a>
                      ) : (
                        row[col] || "N/A"
                      )}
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
          ⁠Top Reactor Generation
        </h1>
        <p className="mt-1 font-medium text-date text-sm">
          Source:{" "}
          <a
            target="_blank"
            className="text-date hover:text-lime2 transition-all duration-200"
            href="https://world-nuclear.org/"
          >
            world-nuclear.org
          </a>
        </p>
        <p className="mt-1.5 text-black1/70 text-sm">
          This chart showcases the top nuclear reactors by generation,
          highlighting their significant contributions...
        </p>
      </div>
    </div>
  );
};

export default Data2ReactorTopGeneration;
