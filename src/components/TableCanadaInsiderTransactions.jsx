import React from "react";
import { flags } from "../flagsData";

const AusInsiderTransactions = ({ homeData }) => {
  // Updated function to get the flag SVG based on country name
  const getCountryFlag = () => {
    const country = flags.countries.find(
      (flag) => flag.name.toLowerCase() === "canada"
    );
    return country ? country.svg : "Canada";
  };

  // Updated function to format numbers with K, M, B, handling negative values
  const formatNumber = (number) => {
    // Handle negative numbers
    const isNegative = number < 0;
    const absNumber = Math.abs(number);

    let formattedNumber;
    if (absNumber >= 1.0e9) {
      formattedNumber = (absNumber / 1.0e9).toFixed(2) + "B";
    } else if (absNumber >= 1.0e6) {
      formattedNumber = (absNumber / 1.0e6).toFixed(2) + "M";
    } else if (absNumber >= 1.0e3) {
      formattedNumber = (absNumber / 1.0e3).toFixed(2) + "K";
    } else {
      formattedNumber = absNumber.toLocaleString();
    }

    // Add negative sign back if original number was negative
    return isNegative ? `-${formattedNumber}` : formattedNumber;
  };

  // Function to safely get value or default placeholders
  const safeValue = (value, type = "text") => {
    if (type === "number") {
      return value !== undefined && value !== null && value !== ""
        ? value
        : "0.00";
    }
    return value || "N/A";
  };

  // Check if homeData is null, undefined, or empty
  if (!homeData || !Array.isArray(homeData) || homeData.length === 0) {
    return <p className="text-black1">No data available</p>;
  }

  return (
    <div className="w-full mb-10 lg:mb-0" id="australia-insider-table-section">
      <div id="australia-insider-compo" className="overflow-x-auto bg-white">
        <table className="w-full australia-insider-stocks-table min-w-[800px] mb-8">
          <thead className="bg-bg text-date/50 font-semibold border-b border-date/10">
            <tr>
              {[
                "Country",
                "Ticker",
                "Insider Name",
                "Share",
                "Change",
                "Derivative",
                "Transaction Code",
                "Transaction Date",
                "Transaction Price",
                "Filing Date",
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
            {homeData.map((data, index) => (
              <tr
                key={index}
                className="hover:bg-green/10 py-2 border-b border-date/10 text-[13px] text-start"
              >
                {/* Country */}
                <td
                  className="px-4 py-[10px] scale-90"
                  dangerouslySetInnerHTML={{
                    __html: getCountryFlag(),
                  }}
                />

                {/* Ticker */}
                <td className="px-5 py-[10px] font-semibold">
                  {safeValue(data.ticker)}
                </td>

                {/* Insider Name */}
                <td className="px-4 py-[10px]">
                  {safeValue(data.insider_name)}
                </td>

                {/* Share (Formatted in K, M, B) */}
                <td className="px-5 py-[10px]">
                  {data.share
                    ? formatNumber(data.share)
                    : safeValue(0, "number")}
                </td>

                {/* Change (Formatted in K, M, B and color-coded) */}
                <td
                  className={`px-5 py-[10px] ${
                    data.change > 0 ? "text-green" : "text-red-600"
                  }`}
                >
                  {data.change
                    ? formatNumber(data.change)
                    : safeValue(0, "number")}
                </td>

                {/* Derivative */}
                <td className="px-4 py-[10px]">
                  {data.is_derivative ? "True" : "False"}
                </td>

                {/* Transaction Code */}
                <td className="px-4 py-[10px]">
                  {safeValue(data.transaction_code)}
                </td>

                {/* Transaction Date */}
                <td className="px-4 py-[10px]">
                  {safeValue(data.transaction_date)}
                </td>

                {/* Transaction Price */}
                <td className="px-5 py-[10px]">
                  ${safeValue(data.transaction_price, "number")}
                </td>

                {/* Filing Date */}
                <td className="px-4 py-[10px]">
                  {safeValue(data.filing_date)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AusInsiderTransactions;
