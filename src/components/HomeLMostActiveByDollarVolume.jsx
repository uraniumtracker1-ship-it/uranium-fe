import React from "react";

const HomeLMostActiveByDollarVolume = () => {
  const stocks = [
    { symbol: "NVDA", change: "+0.38%" },
    { symbol: "TSLA", change: "+0.66%" },
    { symbol: "AMZN", change: "+0.1%" },
    { symbol: "MSFT", change: "+0.05%" },
    { symbol: "AAPL", change: "+0.05%" },
    { symbol: "ABNB", change: "-4.56%" },
    { symbol: "META", change: "+0.05%" },
    { symbol: "NFLX", change: "+0.05%" },
    { symbol: "AVGO", change: "-0.01%" },
    { symbol: "GOOGL", change: "+0.07%" },
  ];

  return (
    <div className="mt-3 bg-white">
      <div className="border-l-4 border-yellow-500 pl-2 mb-3">
        <div className="font-bold  text-gray-800">
          Most Active By Dollar Volume
        </div>
        <div className="text-[11px] text-gray-400 mt-0.5">
          Data as of Nov 7, 2024 7:59 PM ET
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {stocks.map((stock) => (
          <div
            key={stock.symbol}
            className={`flex items-center justify-between px-2 py-1.5 
              border border-gray-200 rounded
              border-l-[3px]
              ${
                stock.change.startsWith("+")
                  ? "border-l-green"
                  : "border-l-red-500"
              }`}
          >
            <span className="text-[13px] font-bold text-gray-900">
              {stock.symbol}
            </span>
            <span
              className={`text-[13px] ${
                stock.change.startsWith("+") ? "text-green" : "text-red-500"
              }`}
            >
              {stock.change}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomeLMostActiveByDollarVolume;
