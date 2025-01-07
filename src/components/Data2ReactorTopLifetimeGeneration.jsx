import React from "react";

const Data2ReactorTopLifetimeGeneration = ({
  data,
  showFullTable = false, // Control whether to show the full table
  visibleRows = 3, // Number of rows to display if not showing the full table
}) => {
  // Extract and transform data from the input
  const topLifetimeGenerationData = data.tables[
    "top_lifetime_generation_(up_to_2022)"
  ].data.map((row) => ({
    name: row["Reactor Name"].text,
    model: row.Model,
    type: row.Process,
    capacity: row["Net Capacity (MWe)"],
    lifetime_generation: row["Total Generation (to end 2022) (TWh)"],
    country: row.Location.text,
  }));

  // Determine which rows to display
  const rowsToDisplay = showFullTable
    ? topLifetimeGenerationData
    : topLifetimeGenerationData.slice(0, visibleRows);

  // Determine which columns to display
  const columnsToDisplay = showFullTable
    ? ["name", "model", "type", "capacity", "lifetime_generation", "country"]
    : ["name", "model", "type"];

  return (
    <div className="rounded-lg group">
      <div className="">
        {/* Scrollable container for the table */}
        <div className="w-full overflow-y-scroll bg-green/10 group-hover:bg-green/20 border-date/10 p-2 rounded-md">
          <table className="w-full text-[10.2px] text-left text-lightgray">
            <thead className="border-b border-date/10 uppercase text-[13px]">
              <tr>
                {columnsToDisplay.includes("name") && (
                  <th className="px-4 py-2">Reactor Name</th>
                )}
                {columnsToDisplay.includes("model") && (
                  <th className="px-4 py-2">Model</th>
                )}
                {columnsToDisplay.includes("type") && (
                  <th className="px-4 py-2">Process</th>
                )}
                {columnsToDisplay.includes("capacity") && (
                  <th className="px-4 py-2">Net Capacity (MWe)</th>
                )}
                {columnsToDisplay.includes("lifetime_generation") && (
                  <th className="px-4 py-2">
                    Total Generation (to end 2022) (TWh)
                  </th>
                )}
                {columnsToDisplay.includes("country") && (
                  <th className="px-4 py-2">Location</th>
                )}
              </tr>
            </thead>
            <tbody>
              {rowsToDisplay.map((connection, index) => (
                <tr key={index} className="border-b border-date/10">
                  {columnsToDisplay.includes("name") && (
                    <td className="px-4 py-2 text-[13px] text-date font-normal">
                      {connection.name}
                    </td>
                  )}
                  {columnsToDisplay.includes("model") && (
                    <td className="px-4 py-2 text-[13px] text-date font-normal">
                      {connection.model}
                    </td>
                  )}
                  {columnsToDisplay.includes("type") && (
                    <td className="px-4 py-2 text-[13px] text-date font-normal">
                      {connection.type}
                    </td>
                  )}
                  {columnsToDisplay.includes("capacity") && (
                    <td className="px-4 py-2 text-[13px] text-date font-normal">
                      {connection.capacity} MWe
                    </td>
                  )}
                  {columnsToDisplay.includes("lifetime_generation") && (
                    <td className="px-4 py-2 text-[13px] text-date font-normal">
                      {connection.lifetime_generation}
                    </td>
                  )}
                  {columnsToDisplay.includes("country") && (
                    <td className="px-4 py-2 text-[13px] text-date font-normal">
                      {connection.country}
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
          Top Lifetime Reactor Generation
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
          The table highlights the top lifetime reactor generators, showcasing
          significant contributions to global energy production...
        </p>
      </div>
    </div>
  );
};

export default Data2ReactorTopLifetimeGeneration;
