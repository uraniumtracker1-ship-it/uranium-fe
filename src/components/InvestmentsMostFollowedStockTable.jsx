import React from "react";

const InvestmentsMostFollowedStockTable = ({ stocksData }) => {
  return (
    <div id="performers" className="bg-zinc-800/30 p-2 py-4 md:p-8 rounded-md">
      <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-6 font-medium text-white capitalize">
        Most Followed Stocks
      </h2>

      {/* Table */}
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[600px] bg-black1">
          <thead className="bg-bg text-white/30 border-b border-white/10">
            <tr className="px-4 py-[15px] text-left text-[11px] font-medium uppercase tracking-wider">
              <th className="px-4 py-[15px] text-left text-[11px] font-medium uppercase tracking-wider">
                Ticker
              </th>
              <th className="px-4 py-[15px] text-left text-[11px] font-medium uppercase tracking-wider">
                Name
              </th>
              <th className="px-4 py-[15px] text-left text-[11px] font-medium uppercase tracking-wider">
                Open Price
              </th>
              <th className="px-4 py-[15px] text-left text-[11px] font-medium uppercase tracking-wider">
                Close Price
              </th>
              <th className="px-4 py-[15px] text-left text-[11px] font-medium uppercase tracking-wider">
                Intraday %
              </th>
            </tr>
          </thead>
          <tbody className="bg-bg text-gray-300">
            {stocksData.map((stock) => (
              <tr
                key={stock.id}
                className="hover:bg-zinc-800/30 border-b border-white/10 text-[13px]"
              >
                <td className="px-4 py-[16px]">{stock.ticker}</td>
                <td className="px-4 py-[16px]">{stock.name}</td>
                <td className="px-4 py-[16px]">
                  ${stock.open_price.toFixed(2)}
                </td>
                <td className="px-4 py-[16px]">
                  ${stock.close_price.toFixed(2)}
                </td>
                <td
                  className={`px-4 py-[16px] ${
                    stock.intraday_percentage >= 0
                      ? "text-green-500"
                      : "text-red-500"
                  }`}
                >
                  {stock.intraday_percentage}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InvestmentsMostFollowedStockTable;
