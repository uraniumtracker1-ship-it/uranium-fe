import React from "react";
import { flags } from "../flagsData";

const InvestmentsStocksTable = ({ displayedData, getColorClass }) => {
  const getCountryFlag = (countryName) => {
    const country = flags.countries.find(
      (flag) => flag.name.toLowerCase() === countryName.toLowerCase()
    );
    return country ? country.svg : countryName;
  };

  // const formatMarketCap = (value) => {
  //   if (value >= 1e9) {
  //     return `${(value / 1e9).toFixed(2)}B`;
  //   } else if (value >= 1e6) {
  //     return `${(value / 1e6).toFixed(2)}M`;
  //   }
  //   return value ? value.toFixed(2) : "N/A";
  // };
  const formatMarketCap = (value) => {
    // Check if value is a number or can be converted to a number
    const numericValue = parseFloat(value);

    if (!isNaN(numericValue)) {
      if (numericValue >= 1e9) {
        return `${(numericValue / 1e9).toFixed(2)}B`;
      } else if (numericValue >= 1e6) {
        return `${(numericValue / 1e6).toFixed(2)}M`;
      }
      return numericValue.toFixed(2); // Assuming you want to always show two decimals
    }

    return "N/A"; // Return "N/A" if value is not valid or cannot be parsed as a number
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[600px] bg-black1">
        <thead className="bg-bg text-white/30 border-b border-white/10">
          <tr>
            {[
              "STOCK TYPE",
              "TICKER",
              "Exchange",
              "Domiciled",
              "Mine Location",
              "Market Cap",
              "STOCK OPEN",
              "STOCK CLOSE",
              "INTRADAY CHANGE",
              "INTRADAY PERCENTAGE",
              "VOLUME",
              "DAYS 30",
              "YTD",
              "WEEK 52 LOW",
              "WEEK 52 HIGH",
              "URNM",
              "URNJ",
              "URA",
              "GEIGER",
            ].map((header) => (
              <th
                key={header}
                className="px-4 py-[30px] text-left text-[11px] font-medium uppercase tracking-wider"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-bg text-gray-300">
          {Array.isArray(displayedData) && displayedData.length > 0 ? (
            displayedData.map((stock, index) => (
              <tr
                key={index}
                className="hover:bg-zinc-800/30 border-b border-white/10 text-[13px]"
              >
                <td className="px-4 py-[25px]">{stock.stock_type}</td>
                <td className="px-4 py-[25px] font-semibold">{stock.ticker}</td>
                <td className="px-4 py-[25px]">{stock.stock_exchange}</td>
                <td className="px-4 py-[25px]">{stock.domiciled}</td>
                <td className="px-4 py-[25px]">{stock.mine_location}</td>
                <td className="px-4 py-[25px]">
                  {formatMarketCap(stock.marketcap)}
                </td>
                <td className="px-4 py-[25px]">{stock.stock_open}</td>
                <td className="px-4 py-[25px]">{stock.stock_close}</td>
                <td
                  className={`px-4 py-[25px] ${getColorClass(
                    stock.intra_day_change
                  )}`}
                >
                  {stock.intra_day_change
                    ? `${stock.intra_day_change.toFixed(2)}%`
                    : "N/A"}
                </td>
                <td
                  className={`px-4 py-[25px] ${getColorClass(
                    stock.intraday_percentage
                  )}`}
                >
                  {stock.intraday_percentage
                    ? `${stock.intraday_percentage.toFixed(2)}%`
                    : "N/A"}
                </td>
                <td className="px-4 py-[25px]">{stock.volume}</td>
                <td className="px-4 py-[25px]">
                  {stock.days_30 ? `${stock.days_30.toFixed(2)}` : "N/A"}
                </td>
                <td className={`px-4 py-[25px] ${getColorClass(stock.ytd)}`}>
                  {stock.ytd ? `${stock.ytd.toFixed(2)}%` : "N/A"}
                </td>
                <td className="px-4 py-[25px]">{stock.week_52_low}</td>
                <td className="px-4 py-[25px]">{stock.week_52_high}</td>
                <td className="px-4 py-[25px]">{stock.urnm}</td>
                <td className="px-4 py-[25px]">{stock.urnj}</td>
                <td className="px-4 py-[25px]">{stock.ura}</td>
                <td className="px-4 py-[25px]">{stock.geiger}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="19" className="text-center text-gray-300 py-[25px]">
                No data available.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default InvestmentsStocksTable;
