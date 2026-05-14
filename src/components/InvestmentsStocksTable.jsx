import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useAxiosPrivate from "../hooks/useAxiosPrivate";
import { FOLLOWED_STOCKS } from "../api/uraniumAPI";
const InvestmentsStocksTable = ({
  displayedData,
  getColorClass,
  followedStocks: initialFollowedStocks,
  handleFollowToggle,
  // New props for sorting
  sortColumn,
  sortDirection,
  onSort,
}) => {
  // console.log("displayed data", displayedData);
  const navigate = useNavigate();
  const axiosPrivate = useAxiosPrivate();
  const [localFollowedStocks, setLocalFollowedStocks] = useState(
    initialFollowedStocks || [],
  );

  useEffect(() => {
    setLocalFollowedStocks(initialFollowedStocks || []);
  }, [initialFollowedStocks]);

  const formatMarketCap = (value) => {
    if (value == null || value === "") {
      return "0.00";
    }

    const numericValue = parseFloat(value);
    if (!isNaN(numericValue)) {
      if (numericValue >= 1e9) {
        return `${(numericValue / 1e9).toFixed(2)}B`;
      } else if (numericValue >= 1e6) {
        return `${(numericValue / 1e6).toFixed(2)}M`;
      } else if (numericValue >= 5e5) {
        return `${(numericValue / 1e6).toFixed(1)}M`;
      }
      return numericValue.toLocaleString(undefined, {
        maximumFractionDigits: 2,
      });
    }
    return "0.00";
  };

  const formatVolume = (volume) => {
    if (volume >= 1_000_000_000) {
      return `${(volume / 1_000_000_000).toFixed(1)}B`;
    } else if (volume >= 1_000_000) {
      return `${(volume / 1_000_000).toFixed(1)}M`;
    } else if (volume >= 1_000) {
      return `${(volume / 1_000).toFixed(1)}K`;
    }
    return volume.toString();
  };

  // Define sortable columns
  const sortableColumns = [
    "Market Cap",
    "LAST PRICE",
    "INTRADAY %",
    "VOLUME",
    "YTD %",
    "WEEK 52 LOW",
    "WEEK 52 HIGH",
  ];

  const handleFollowClick = async (e, ticker) => {
    e.stopPropagation();

    try {
      const response = await axiosPrivate.get(FOLLOWED_STOCKS);

      if (!response.data) {
        // navigate("/login");
        return;
      }

      const isCurrentlyFollowed = response.data.some(
        (stock) => stock.stock_ticker === ticker,
      );
      const followedStock = response.data.find(
        (stock) => stock.stock_ticker === ticker,
      );

      if (isCurrentlyFollowed) {
        await axiosPrivate.delete(
          // `https://web-production-d96b.up.railway.app/api/followed-stocks/${followedStock.id}/`
          `${FOLLOWED_STOCKS}${followedStock.id}/`,
        );
        setLocalFollowedStocks((prev) =>
          prev.filter((stock) => stock.stock_ticker !== ticker),
        );
      } else {
        const followResponse = await axiosPrivate.post(FOLLOWED_STOCKS, {
          stock_ticker: ticker,
        });
        setLocalFollowedStocks((prev) => [
          ...prev,
          { stock_ticker: ticker, id: followResponse.data.id },
        ]);
      }

      handleFollowToggle(ticker);
    } catch (err) {
      if (err?.response?.status === 401) {
        navigate("/login");
      }
      console.error("Error toggling follow status:", err);
    }
  };

  const handleRowClick = (ticker) => {
    navigate(`/stock-details/${ticker}`);
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[600px] bg-white border rounded-md">
        <thead className="text-date/50 font-bold border-b border-date/10">
          <tr>
            {[
              "STOCK TYPE",
              "COMPANY NAME",
              "TICKER",
              "Exchange",
              "Domiciled",
              "Mine Location",
              "Market Cap",
              "LAST PRICE",
              "INTRADAY %",
              "VOLUME",
              "YTD %",
              "WEEK 52 LOW",
              "WEEK 52 HIGH",
              "ACTION",
            ].map((header) => (
              <th
                key={header}
                className={`bg-green/0 px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider ${
                  sortableColumns.includes(header)
                    ? "cursor-pointer hover:bg-gray-100"
                    : ""
                }`}
                onClick={() =>
                  sortableColumns.includes(header) &&
                  onSort(header.replace(/\s+/g, "_").toLowerCase())
                }
              >
                {header}
                {sortableColumns.includes(header) && (
                  <span className="ml-2">
                    <span className="text-lightgray text-xs">
                      {sortColumn === header.replace(/\s+/g, "_").toLowerCase()
                        ? sortDirection === "asc"
                          ? "▲"
                          : "▼"
                        : "↕"}
                    </span>
                  </span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-bg text-lightgray">
          {/* Rest of the existing table body code remains the same */}
          {Array.isArray(displayedData) && displayedData.length > 0 ? (
            displayedData.map((stock, index) => (
              <tr
                key={index}
                onClick={() => handleRowClick(stock.ticker)}
                className="hover:bg-green/10 border-b border-date/10 text-[13px] cursor-pointer"
              >
                {/* <td className="px-4 py-[18px] whitespace-nowrap truncate">
                  {stock.stock_type === "Junior/Exploration Companies"
                    ? "Jr Explo"
                    : stock.stock_type}
                </td> */}
                <td className="px-4 py-[10px] ">
                  {stock.stock_type === "Junior/Exploration Companies"
                    ? "Jr Explo"
                    : stock.stock_type === "Uranium Supply Chain"
                      ? "U Supply Chain"
                      : stock.stock_type === "Uranium Royalty Company"
                        ? "U Royalty Company"
                        : stock.stock_type}
                </td>

                <td className="px-4 py-[10px] whitespace-nowrap truncate">
                  {stock.company_name || "N/A"}
                </td>
                <td className="px-4 py-[10px] font-semibold">
                  {stock.ticker || "N/A"}
                </td>
                <td className="px-4 py-[10px]">
                  {stock.stock_exchange || "N/A"}
                </td>
                <td className="px-4 py-[10px]">{stock.domiciled || "N/A"}</td>
                <td className="px-4 py-[10px]">
                  {stock.mine_location || "N/A"}
                </td>
                <td className="px-4 py-[10px]">
                  {formatMarketCap(stock.marketcap)}
                </td>
                <td className="px-4 py-[10px]">
                  {stock.stock_close == null || stock.stock_close === ""
                    ? "0.00"
                    : stock.stock_close.toFixed(2)}
                </td>

                <td
                  className={`px-4 py-[10px] ${getColorClass(
                    stock.intraday_percentage,
                  )}`}
                >
                  {stock.intraday_percentage != null &&
                  stock.intraday_percentage !== ""
                    ? `${stock.intraday_percentage.toFixed(2)}%`
                    : "0.00%"}
                </td>

                <td className="px-4 py-[10px]">
                  {stock.volume != null && stock.volume !== ""
                    ? formatVolume(stock.volume)
                    : "0.00"}
                </td>

                <td className={`px-4 py-[10px] ${getColorClass(stock.ytd)}`}>
                  {stock.ytd != null && stock.ytd !== ""
                    ? `${stock.ytd.toFixed(2)}%`
                    : "0.00%"}
                </td>

                <td className="px-4 py-[10px]">
                  {stock.week_52_low != null && stock.week_52_low !== ""
                    ? stock.week_52_low.toFixed(2)
                    : "0.00"}
                </td>

                <td className="px-4 py-[10px]">
                  {stock.week_52_high != null && stock.week_52_high !== ""
                    ? stock.week_52_high.toFixed(2)
                    : "0.00"}
                </td>
                <td className="px-4 py-[10px]">
                  <button
                    onClick={(e) => handleFollowClick(e, stock.ticker)}
                    className={`px-3 py-1 rounded-md text-sm font-medium ${
                      localFollowedStocks?.some(
                        (s) => s.stock_ticker === stock.ticker,
                      )
                        ? "bg-green hover:bg-green2 text-white"
                        : "bg-gray-200 hover:bg-gray-300 text-gray-700"
                    }`}
                  >
                    {localFollowedStocks?.some(
                      (s) => s.stock_ticker === stock.ticker,
                    )
                      ? "Following"
                      : "Follow"}
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="16" className="text-center text-gray-300 py-[10px]">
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
