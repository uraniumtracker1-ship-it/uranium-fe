import React from "react";
import { flags } from "../flagsData";
const StockDetailInsiderTransaction = ({ data }) => {
  // Check if data is null, undefined, or empty
  if (!data || !Array.isArray(data) || data.length === 0) {
    return <p className="text-black1">No data available</p>;
  }

  // Updated helper function to determine color based on value and trade type
  const getColorClass = (value, tradeType) => {
    const num = parseFloat(value.replace(/[^\d.-]/g, "")); // Remove non-numeric characters
    if (isNaN(num)) return ""; // If not a valid number, return no class

    // If trade type is sale or value is negative, return red
    if (tradeType === "S - Sale" || num < 0) {
      return "text-red-500";
    }
    return "text-green";
  };

  // const formatLargeNumber = (value, tradeType) => {
  //   // Check if the value contains a dollar sign
  //   const hasDollarSign = value.includes("$");

  //   // Parse the numeric value from the input
  //   const num = parseFloat(value.replace(/[^\d.-]/g, ""));
  //   if (isNaN(num)) return value; // Return the original value if invalid

  //   // Make the price negative if tradeType is "S - Sale"
  //   const formattedValue = tradeType === "S - Sale" ? -Math.abs(num) : num;

  //   // Get the absolute value for checking size
  //   const absNum = Math.abs(formattedValue);

  //   // Format with suffixes and two decimal points
  //   let result;
  //   if (absNum >= 1000000000) {
  //     result = (formattedValue / 1000000000).toFixed(2) + "B";
  //   } else if (absNum >= 1000000) {
  //     result = (formattedValue / 1000000).toFixed(2) + "M";
  //   } else if (absNum >= 1000) {
  //     result = (formattedValue / 1000).toFixed(2) + "K";
  //   } else {
  //     result = formattedValue.toFixed(2); // Ensure two decimal points for small numbers
  //   }

  //   // Prepend the dollar sign if the original value had it
  //   return hasDollarSign ? `$${result}` : result;
  // };

  const formatLargeNumber = (value) => {
    const valueStr = value || "";
    const hasDollarSign = valueStr.includes("$");
    const num = parseFloat(valueStr.replace(/[^\d.-]/g, ""));
    if (isNaN(num)) return value;

    const absNum = Math.abs(num);
    let result;
    if (absNum >= 1000000000) {
      result = (num / 1000000000).toFixed(2) + "B"; // Keep 'B' abbreviation
    } else if (absNum >= 1000000) {
      result = (num / 1000000).toFixed(2) + "M"; // Keep 'M' abbreviation
    } else if (absNum >= 1000) {
      result = num.toLocaleString(); // Convert 'K' values to full numbers (e.g., 200K → 200,000)
    } else {
      result = num.toFixed(2); // Keep normal numbers unchanged
    }

    return hasDollarSign ? `$${result}` : result;
  };

  // Function to get the flag SVG based on country name
  const getCountryFlag = (countryName) => {
    const name = countryName || "US";
    const country = flags.countries.find(
      (flag) => flag.name.toLowerCase() === name.toLowerCase()
    );
    return country ? country.svg : name;
  };

  return (
    <div className="w-full mb-10 lg:mb-0" id="uranium-table-section">
      <div id="uranium-compo" className="overflow-x-auto bg-white">
        <h2 className="flex frank items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/90 capitalize border-b border-black1/20 pb-2 mb-5">
          Insider Transaction
        </h2>
        <table className="w-full uranium-stocks-table min-w-[600px] mb-8">
          <thead className="bg-bg text-date/50 font-semibold border-b border-date/10">
            <tr>
              {[
                "Country",
                "Company Name",
                "Insider Name",
                "Title",
                "Trade Type",
                "Price",
                "Quantity",
                "Amount",
                "Owned",
                "Transaction Date",
              ].map((heading) => (
                <th
                  key={heading}
                  className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-semibold uppercase tracking-wider"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-bg text-black1/90">
            {data.map((d) => {
              // Determine if the transaction is a negative/sale transaction
              const isNegativeTransaction =
                d.trade_type === "S - Sale" ||
                parseFloat(d.value.replace(/[^\d.-]/g, "")) < 0;

              return (
                <tr
                  key={d.id}
                  className="hover:bg-green/10 py-2 border-b border-date/10 text-[13px] text-start"
                >
                  <td
                    className="px-4 py-[10px] scale-90"
                    dangerouslySetInnerHTML={{
                      __html: getCountryFlag(d.country),
                    }}
                  />
                  <td className="px-5 py-[10px] font-semibold">
                    {d.company_name || "N/A"}
                  </td>
                  <td className="px-4 py-[10px]">{d.insider_name || "N/A"}</td>
                  <td className="px-5 py-[10px] text-[14px]">
                    {d.title || "N/A"}
                  </td>
                  <td className="px-5 py-[10px] text-[14px]">
                    {d.trade_type || "N/A"}
                  </td>
                  <td className="px-4 py-[10px] text-black">
                    {formatLargeNumber(d.price || "0.00", d.trade_type)}
                  </td>

                  <td
                    className={`px-4 py-[10px] ${
                      isNegativeTransaction
                        ? "text-red-500"
                        : getColorClass(d.qty, d.trade_type)
                    }`}
                  >
                    {formatLargeNumber(d.qty || "0", d.trade_type)}
                  </td>
                  <td
                    className={`px-5 py-[10px] ${
                      isNegativeTransaction
                        ? "text-red-500"
                        : getColorClass(d.value)
                    }`}
                  >
                    {formatLargeNumber(d.value || "0.00")}
                  </td>
                  <td className={`px-4 py-[10px]`}>
                    {formatLargeNumber(d.owned || "0")}
                  </td>
                  <td className="px-4 py-[10px]">
                    {d.transaction_date || "N/A"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StockDetailInsiderTransaction;
