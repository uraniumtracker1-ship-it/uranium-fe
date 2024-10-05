const InvestmentsTopPerformers = ({ stocksData }) => {
  console.log(stocksData); // Make sure to check the data in the console.

  return (
    <div id="performers" className="bg-zinc-800/30 p-8 rounded-md mb-7">
      <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-6 font-medium text-white capitalize">
        Most Followed
        {/* <span className="text-base ml-2 text-white/40"> (Last 30 days)</span> */}
      </h2>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
        {stocksData?.most_followed_stocks?.length > 0 ? (
          stocksData?.most_followed_stocks?.map((stock, index) => (
            <div className="bg-black1 p-4 rounded-sm shadow-sm" key={index}>
              <p className="font-normal text-[14.5px] text-white/50 mb-1">
                {stock.ticker_name}
              </p>
              <p className="text-white/90 mb-1 text-[16px]">
                {stock.company_name}
              </p>
              <p
                className={`text-lg ${
                  stock.change_1m >= 0 ? "text-green-500" : "text-red-500"
                }`}
              >
                {stock.change_1m.toFixed(2)}%
              </p>
              {/* Optional fields */}
              {/* <p className="text-white/50 text-sm">
                    Volume: {stock.volume?.toLocaleString()}
                  </p> */}
              {/* <p className="text-white/50 text-sm">
                    Market Cap: ${stock.market_cap?.toLocaleString()}
                  </p> */}
              {/* <p className="text-white/50 text-sm">
                    P/E Ratio: {stock.pe_ratio}
                  </p> */}
            </div>
          ))
        ) : (
          <p className="text-white/50">No most-followed stocks available.</p>
        )}
      </div>
    </div>
  );
};

export default InvestmentsTopPerformers;
