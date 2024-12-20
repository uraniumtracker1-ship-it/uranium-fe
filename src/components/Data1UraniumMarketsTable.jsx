// import React from "react";
// import { data } from "../uranium_markets_table";

// // Component showing all data
// export const FullUraniumMarketsTable = () => {
//   return (
//     <div className=" bg- py-20 md:-mb-8">
//       <div className="w-full max-w-full">
//         <h1 className="font-bold text-black1/90 text-start text-[16px] md:text-[25px] mt-3 py-1 w-full">
//           Uranium Markets Table
//         </h1>
//         <p className="mt-2 font-normal text-date text-sm">
//           source:{" "}
//           <a className="text-date hover:text-lime2 transition-all duration-200">
//             Uranium Markets LLC
//           </a>
//         </p>

//         <div className="overflow-x-auto bg-white border border-date/20 p-2 md:p-6 rounded-lg w-full mt-6">
//           <div className="min-w-max">
//             {data.data.map((market, index) => (
//               <div key={index} className="mb-8">
//                 <h2 className="text-black1/90 text-sm md:text-lg font-semibold mb-4">
//                   {market.type}
//                 </h2>

//                 <table className="w-full border-collapse text-start border-b border-date/10">
//                   <thead>
//                     <tr className="text-lightgray text-sm">
//                       <th className="text-start border-b border-date/10 px-2 md:px-4 py-3 uppercase text-[11px] md:text-[13px] whitespace-nowrap w-[150px]">
//                         Bid
//                       </th>
//                       <th className="text-start border-b border-date/10 px-2 md:px-4 py-3 uppercase text-[11px] md:text-[13px] whitespace-nowrap w-[150px]">
//                         Ask
//                       </th>
//                       <th className="text-start border-b border-date/10 px-2 md:px-4 py-3 uppercase text-[11px] md:text-[13px] whitespace-nowrap w-[150px]">
//                         Delivery
//                       </th>
//                       <th className="text-start border-b border-date/10 px-2 md:px-4 py-3 uppercase text-[11px] md:text-[13px] whitespace-nowrap w-[150px]">
//                         Quantity
//                       </th>
//                       <th className="text-start border-b border-date/10 px-2 md:px-4 py-3 uppercase text-[11px] md:text-[13px] whitespace-nowrap w-[150px]">
//                         Unit
//                       </th>
//                       <th className="text-start border-b border-date/10 px-2 md:px-4 py-3 uppercase text-[11px] md:text-[13px] whitespace-nowrap w-[150px]">
//                         Conditions
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {market.entries.map((entry, idx) => (
//                       <tr key={idx} className="text-lightgray text-sm">
//                         <td className="text-start border-b border-date/10 px-2 md:px-4 py-3 text-[11px] md:text-[13px]  whitespace-nowrap w-[150px]">
//                           {entry.bid}
//                         </td>
//                         <td className="text-start border-b border-date/10 px-2 md:px-4 py-3 text-[11px] md:text-[13px]  whitespace-nowrap w-[150px]">
//                           {entry.ask}
//                         </td>
//                         <td className="text-start border-b border-date/10 px-2 md:px-4 py-3 text-[11px] md:text-[13px]  whitespace-nowrap w-[150px]">
//                           {entry.delivery}
//                         </td>
//                         <td className="text-start border-b border-date/10 px-2 md:px-4 py-3 text-[11px] md:text-[13px]  whitespace-nowrap w-[150px]">
//                           {entry.quantity}
//                         </td>
//                         <td className="text-start border-b border-date/10 px-2 md:px-4 py-3 text-[11px] md:text-[13px]  whitespace-nowrap w-[150px]">
//                           {entry.unit}
//                         </td>
//                         <td className="text-start border-b border-date/10 px-2 md:px-4 py-3 text-[11px] md:text-[13px]  whitespace-nowrap w-[150px]">
//                           {entry.conditions}
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// Component showing only first 5 rows of U3O8
export const LimitedU3O8Table = () => {
  // Find U3O8 data and limit to first 5 entries
  const u3o8Data = data.data.find((market) => market.type === "U3O8");
  const limitedEntries = u3o8Data ? u3o8Data.entries.slice(0, 5) : [];

  return (
    <div className=" bg-zinc-800/2">
      <div className="w-full max-w-full">
        <div className="overflow-x-auto bg-black1 border border-[#373535] p-2 md:p-6 -mt-2 rounded-lg w-full ">
          <div className="min-w-max">
            <div className="mb-8">
              <h2 className="text-white text-sm md:text-lg font-semibold mb-4">
                U3O8
              </h2>

              <table className="w-full border-collapse text-start border-b border-date/10">
                <thead>
                  <tr className="text-white/80 text-sm">
                    <th className="text-start border-b border-date/10 px-2 md:px-4 py-3 uppercase text-[11px] md:text-[13px] whitespace-nowrap w-[150px]">
                      Bid
                    </th>
                    <th className="text-start border-b border-date/10 px-2 md:px-4 py-3 uppercase text-[11px] md:text-[13px] whitespace-nowrap w-[150px]">
                      Ask
                    </th>
                    <th className="text-start border-b border-date/10 px-2 md:px-4 py-3 uppercase text-[11px] md:text-[13px] whitespace-nowrap w-[150px]">
                      Delivery
                    </th>
                    <th className="text-start border-b border-date/10 px-2 md:px-4 py-3 uppercase text-[11px] md:text-[13px] whitespace-nowrap w-[150px]">
                      Quantity
                    </th>
                    <th className="text-start border-b border-date/10 px-2 md:px-4 py-3 uppercase text-[11px] md:text-[13px] whitespace-nowrap w-[150px]">
                      Unit
                    </th>
                    <th className="text-start border-b border-date/10 px-2 md:px-4 py-3 uppercase text-[11px] md:text-[13px] whitespace-nowrap w-[150px]">
                      Conditions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {limitedEntries.map((entry, idx) => (
                    <tr key={idx} className="text-lightgray text-sm">
                      <td className="text-start border-b border-date/10 px-2 md:px-4 py-3 text-[11px] md:text-[13px] font-light whitespace-nowrap w-[150px]">
                        {entry.bid}
                      </td>
                      <td className="text-start border-b border-date/10 px-2 md:px-4 py-3 text-[11px] md:text-[13px] font-light whitespace-nowrap w-[150px]">
                        {entry.ask}
                      </td>
                      <td className="text-start border-b border-date/10 px-2 md:px-4 py-3 text-[11px] md:text-[13px] font-light whitespace-nowrap w-[150px]">
                        {entry.delivery}
                      </td>
                      <td className="text-start border-b border-date/10 px-2 md:px-4 py-3 text-[11px] md:text-[13px] font-light whitespace-nowrap w-[150px]">
                        {entry.quantity}
                      </td>
                      <td className="text-start border-b border-date/10 px-2 md:px-4 py-3 text-[11px] md:text-[13px] font-light whitespace-nowrap w-[150px]">
                        {entry.unit}
                      </td>
                      <td className="text-start border-b border-date/10 px-2 md:px-4 py-3 text-[11px] md:text-[13px] font-light whitespace-nowrap w-[150px]">
                        {entry.conditions}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-4 font-light text-lightgray text-sm -mb-7">
                source:{" "}
                <a className="text-white/50 hover:text-lime2 transition-all duration-200">
                  Uranium Markets LLC
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --------------------------------------
// For the full data page:
// import { FullUraniumMarketsTable } from './path/to/components';

// For the limited U3O8 data page:
// import { LimitedU3O8Table } from './path/to/components';

// ===========================================================================================================================================================================================================================================

import React, { useEffect, useState } from "react";
import axios from "axios";

export const FullUraniumMarketsTable = () => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          "https://web-production-d96b.up.railway.app/api/uranium-market/"
        );
        if (response.data) {
          setData(response.data);
        } else {
          setData([]);
        }
      } catch (err) {
        setError("Failed to load data.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  if (!data || !data.data || data.data.length === 0) {
    return <div>No data available to display.</div>;
  }

  return (
    <div className="bg- py-20 md:-mb-8">
      <div className="w-full max-w-full">
        <h1 className="font-bold text-black1/90 text-start text-[16px] md:text-[25px] mt-3 py-1 w-full">
          Uranium Markets Table
        </h1>
        <p className="mt-2 font-normal text-date text-sm">
          Source:{" "}
          <a
            className="text-date hover:text-lime2 transition-all duration-200"
            href="#"
          >
            Uranium Markets LLC
          </a>
          <p className="text-lightgray font-normal mt-5 text-[15px]">
            This table showcases the uranium market forward curve, detailing
            expected prices at future intervals based on current market
            conditions.
          </p>
        </p>

        <div className="overflow-x-auto bg-white border border-date/20 p-2 md:p-6 rounded-lg w-full mt-6">
          <div className="min-w-max">
            {data.data.map((market, index) => (
              <div key={market.id || index} className="mb-8">
                <table className="w-full border-collapse text-start border-b border-date/10">
                  <thead>
                    <tr className="text-lightgray text-sm">
                      <th className="text-start border-b border-date/10 px-2 md:px-4 py-3 uppercase text-[11px] md:text-[13px] whitespace-nowrap w-[150px]">
                        Bid
                      </th>
                      <th className="text-start border-b border-date/10 px-2 md:px-4 py-3 uppercase text-[11px] md:text-[13px] whitespace-nowrap w-[150px]">
                        Ask
                      </th>
                      <th className="text-start border-b border-date/10 px-2 md:px-4 py-3 uppercase text-[11px] md:text-[13px] whitespace-nowrap w-[150px]">
                        Delivery
                      </th>
                      <th className="text-start border-b border-date/10 px-2 md:px-4 py-3 uppercase text-[11px] md:text-[13px] whitespace-nowrap w-[150px]">
                        Quantity
                      </th>
                      <th className="text-start border-b border-date/10 px-2 md:px-4 py-3 uppercase text-[11px] md:text-[13px] whitespace-nowrap w-[150px]">
                        Unit
                      </th>
                      <th className="text-start border-b border-date/10 px-2 md:px-4 py-3 uppercase text-[11px] md:text-[13px] whitespace-nowrap w-[150px]">
                        Conditions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {market.table_data
                      .filter((entry) => {
                        // Check if all fields except "U3O8" are null
                        const allOtherFieldsNull =
                          !entry["X.2"] &&
                          !entry["X.3"] &&
                          !entry["X.4"] &&
                          !entry["X.5"] &&
                          !entry["X.6"];
                        // Include the row only if "U3O8" has a value or not all other fields are null
                        return entry["U3O8"] || !allOtherFieldsNull;
                      })
                      .map((entry, idx) => {
                        // Set red color for specific "U3O8" values
                        const u3o8Value = entry["U3O8"];
                        const isRed = [
                          "UF6",
                          "Conversion",
                          "SWU",
                          "Location Swap",
                          "U308",
                          "UF6,",
                        ].includes(u3o8Value);

                        return (
                          <tr key={idx} className="text-lightgray text-sm">
                            <td
                              className={`text-start border-b border-date/10 px-2 md:px-4 py-3 text-[11px] md:text-[13px]  whitespace-nowrap w-[150px] ${
                                isRed
                                  ? "text-green text-2xl font-extrabold"
                                  : ""
                              }`}
                            >
                              {entry["U3O8"]}
                            </td>
                            <td className="text-start border-b border-date/10 px-2 md:px-4 py-3 text-[11px] md:text-[13px]  whitespace-nowrap w-[150px]">
                              {entry["X.2"]}
                            </td>
                            <td className="text-start border-b border-date/10 px-2 md:px-4 py-3 text-[11px] md:text-[13px]  whitespace-nowrap w-[150px]">
                              {entry["X.3"]}
                            </td>
                            {/* <td className="text-start border-b border-date/10 px-2 md:px-4 py-3 text-[11px] md:text-[13px]  whitespace-nowrap w-[150px]">
                              {entry["X.4"]}
                            </td> */}
                            <td className="text-start border-b border-date/10 px-2 md:px-4 py-3 text-[11px] md:text-[13px] whitespace-nowrap w-[150px]">
                              {entry["X.4"]
                                ? Number(
                                    entry["X.4"].replace(/,/g, "")
                                  ).toLocaleString()
                                : "-"}
                            </td>

                            <td className="text-start border-b border-date/10 px-2 md:px-4 py-3 text-[11px] md:text-[13px]  whitespace-nowrap w-[150px]">
                              {entry["X.5"]}
                            </td>
                            <td className="text-start border-b border-date/10 px-2 md:px-4 py-3 text-[11px] md:text-[13px]  whitespace-nowrap w-[150px]">
                              {entry["X.6"]}
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// limited rows

export const HalfUraniumMarketsTable = ({
  showFullTable = false, // Control whether to show the full table
  visibleRows = 3, // Number of rows to display if not showing full table
}) => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          "https://web-production-d96b.up.railway.app/api/uranium-market/"
        );
        if (response.data) {
          setData(response.data);
        } else {
          setData([]);
        }
      } catch (err) {
        setError("Failed to load data.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  if (!data || !data.data || data.data.length === 0) {
    return <div>No data available to display.</div>;
  }

  // Determine which rows to display
  const rowsToDisplay = showFullTable
    ? data.data
    : data.data.slice(0, visibleRows);

  return (
    <div className="bg- py-20 md:-mb-8 ">
      <div className="w-full max-w-full group">
        <h1 className="font-bold group-hover:underline text-black1/90 text-start text-[16px] md:text-[25px] mt-3 py-1 w-full">
          Uranium Markets Table
        </h1>
        <p className="mt-2 font-normal text-date text-sm">
          Source:{" "}
          <a
            className="text-date hover:text-lime2 transition-all duration-200"
            href="#"
          >
            Uranium Markets LLC
          </a>
        </p>

        <div className="overflow-x-auto bg-white border border-date/20 p-2 md:p-6 rounded-lg w-full mt-6">
          <div className="min-w-max">
            {rowsToDisplay.map((market, index) => (
              <div key={market.id || index} className="mb-8">
                <table className="w-full border-collapse text-start border-b border-date/10">
                  <thead>
                    <tr className="text-lightgray text-sm">
                      <th className="text-start border-b border-date/10 px-2 md:px-4 py-3 uppercase text-[11px] md:text-[13px] whitespace-nowrap w-[150px]">
                        Bid
                      </th>
                      <th className="text-start border-b border-date/10 px-2 md:px-4 py-3 uppercase text-[11px] md:text-[13px] whitespace-nowrap w-[150px]">
                        Ask
                      </th>
                      <th className="text-start border-b border-date/10 px-2 md:px-4 py-3 uppercase text-[11px] md:text-[13px] whitespace-nowrap w-[150px]">
                        Delivery
                      </th>
                      <th className="text-start border-b border-date/10 px-2 md:px-4 py-3 uppercase text-[11px] md:text-[13px] whitespace-nowrap w-[150px]">
                        Quantity
                      </th>
                      <th className="text-start border-b border-date/10 px-2 md:px-4 py-3 uppercase text-[11px] md:text-[13px] whitespace-nowrap w-[150px]">
                        Unit
                      </th>
                      <th className="text-start border-b border-date/10 px-2 md:px-4 py-3 uppercase text-[11px] md:text-[13px] whitespace-nowrap w-[150px]">
                        Conditions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {market.table_data
                      .filter((entry) => {
                        // Check if all fields except "U3O8" are null
                        const allOtherFieldsNull =
                          !entry["X.2"] &&
                          !entry["X.3"] &&
                          !entry["X.4"] &&
                          !entry["X.5"] &&
                          !entry["X.6"];
                        // Include the row only if "U3O8" has a value or not all other fields are null
                        return entry["U3O8"] || !allOtherFieldsNull;
                      })
                      .slice(0, visibleRows) // Limit rows when showFullTable is false
                      .map((entry, idx) => {
                        // Set red color for specific "U3O8" values
                        const u3o8Value = entry["U3O8"];
                        const isRed = [
                          "UF6",
                          "Conversion",
                          "SWU",
                          "Location Swap",
                          "U308",
                          "UF6,",
                        ].includes(u3o8Value);

                        return (
                          <tr key={idx} className="text-lightgray text-sm">
                            <td
                              className={`text-start border-b border-date/10 px-2 md:px-4 py-3 text-[11px] md:text-[13px]  whitespace-nowrap w-[150px] ${
                                isRed
                                  ? "text-green text-2xl font-extrabold"
                                  : ""
                              }`}
                            >
                              {entry["U3O8"]}
                            </td>
                            <td className="text-start border-b border-date/10 px-2 md:px-4 py-3 text-[11px] md:text-[13px]  whitespace-nowrap w-[150px]">
                              {entry["X.2"]}
                            </td>
                            <td className="text-start border-b border-date/10 px-2 md:px-4 py-3 text-[11px] md:text-[13px]  whitespace-nowrap w-[150px]">
                              {entry["X.3"]}
                            </td>
                            {/* <td className="text-start border-b border-date/10 px-2 md:px-4 py-3 text-[11px] md:text-[13px]  whitespace-nowrap w-[150px]">
                              {entry["X.4"]}
                            </td> */}
                            <td className="text-start border-b border-date/10 px-2 md:px-4 py-3 text-[11px] md:text-[13px] whitespace-nowrap w-[150px]">
                              {entry["X.4"]
                                ? Number(
                                    entry["X.4"].replace(/,/g, "")
                                  ).toLocaleString()
                                : "-"}
                            </td>
                            <td className="text-start border-b border-date/10 px-2 md:px-4 py-3 text-[11px] md:text-[13px]  whitespace-nowrap w-[150px]">
                              {entry["X.5"]}
                            </td>
                            <td className="text-start border-b border-date/10 px-2 md:px-4 py-3 text-[11px] md:text-[13px]  whitespace-nowrap w-[150px]">
                              {entry["X.6"]}
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
