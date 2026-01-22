// For the full table:
// import { FullUraniumMarketsTable } from './path/to/components';

// For the half table:
// import { HalfUraniumMarketsTable } from './path/to/components';

import { useEffect, useState } from "react";
import axios from "axios";
import { URANIUM_MARKET_TABLE } from "../api/uraniumAPI";

export const FullUraniumMarketsTable = () => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(URANIUM_MARKET_TABLE);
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
            className="text-date hover:text-green2 transition-all duration-200"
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
                                    String(entry["X.4"]).replace(/,/g, "")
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
        console.log("HalfUraniumMarketsTable: Fetching data from:", URANIUM_MARKET_TABLE);
        const response = await axios.get(URANIUM_MARKET_TABLE);
        console.log("HalfUraniumMarketsTable: Response:", response.data);
        if (response.data) {
          setData(response.data);
        } else {
          console.log("HalfUraniumMarketsTable: No data in response");
          setData([]);
        }
      } catch (err) {
        console.error("HalfUraniumMarketsTable: Error fetching data:", err);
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
    console.log("HalfUraniumMarketsTable: No data available, hiding component");
    return null; // Hide the component instead of showing error message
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
            className="text-date hover:text-green2 transition-all duration-200"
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
                                    String(entry["X.4"]).replace(/,/g, "")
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
