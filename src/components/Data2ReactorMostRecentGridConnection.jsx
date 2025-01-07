import React from "react";

const Data2ReactorMostRecentGridConnectionTable = ({
  data,
  showFullTable = false, // Control whether to show the full table
  visibleRows = 3, // Number of rows to display if not showing full table
}) => {
  // Access the actual data array
  const gridConnections = data.tables.most_recent_grid_connections.data;

  // Determine which rows to display
  const rowsToDisplay = showFullTable
    ? gridConnections
    : gridConnections.slice(0, visibleRows);

  // Map columns to match the actual keys in your data
  const columnsToDisplay = showFullTable
    ? ["Reactor Name", "Model", "Process", "Net Capacity (MWe)", "Grid Connection", "Location"]
    : ["Reactor Name", "Model", "Process"];

  return (
    <div className="rounded-lg group">
      <div className="">
        {/* Scrollable container for the table */}
        <div className="w-full overflow-y-scroll bg-green/10 group-hover:bg-green/20 border-date/20 p-2 rounded-md">
          <table className="w-full text-[10.2px] text-left text-lightgray">
            <thead className="border-b border-date/10 uppercase text-[13px]">
              <tr>
                {columnsToDisplay.map((column) => (
                  <th key={column} className="px-4 py-2">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rowsToDisplay.map((connection, index) => (
                <tr key={index} className="border-b border-date/10">
                  {columnsToDisplay.includes("Reactor Name") && (
                    <td className="px-4 py-2 text-[13px] text-date font-normal">
                      <a
                        href={connection["Reactor Name"].url}
                        className="hover:underline"
                      >
                        {connection["Reactor Name"].text}
                      </a>
                    </td>
                  )}
                  {columnsToDisplay.includes("Model") && (
                    <td className="px-4 py-2 text-[13px] text-date font-normal">
                      {connection.Model}
                    </td>
                  )}
                  {columnsToDisplay.includes("Process") && (
                    <td className="px-4 py-2 text-[13px] text-date font-normal">
                      {connection.Process}
                    </td>
                  )}
                  {columnsToDisplay.includes("Net Capacity (MWe)") && (
                    <td className="px-4 py-2 text-[13px] text-date font-normal">
                      {connection["Net Capacity (MWe)"]}
                    </td>
                  )}
                  {columnsToDisplay.includes("Grid Connection") && (
                    <td className="px-4 py-2 text-[13px] text-date font-normal">
                      {connection["Grid Connection"]}
                    </td>
                  )}
                  {columnsToDisplay.includes("Location") && (
                    <td className="px-4 py-2 text-[13px] text-date font-normal">
                      <a
                        href={connection.Location.url}
                        className="hover:underline"
                      >
                        {connection.Location.text}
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
          Recent Grid Connections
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
          This table highlights recently connected nuclear reactors to the grid,
          marking significant milestones in global...
        </p>
      </div>
    </div>
  );
};

export default Data2ReactorMostRecentGridConnectionTable;
