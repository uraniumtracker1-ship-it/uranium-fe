const InvestmentsTopPerformers = ({ stocksData }) => {
  console.log(stocksData); // Ensure to check the data in the console.

  return (
    <div
      id="performers"
      className="bg-zinc-800/30 p-2 py-4 md:p-8 rounded-md mb-7"
    >
      <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-6 font-medium text-white capitalize">
        Most Followed Stocks
        {/* <span className="text-base ml-2 text-white/40"> (Last 30 days)</span> */}
      </h2>

      {/* Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-2 md:gap-2 mt-4">
        {stocksData?.length > 0 ? (
          stocksData.slice(0, 20).map((stock, index) => (
            <div className="bg-black1 p-4 rounded-sm shadow-sm" key={index}>
              <p className="font-semibold text-[12px] mb-1 md:text-[13.5px] text-white/30">
                {stock.ticker}
              </p>
              <p className="text-white/90 text-[12px] md:text-[14px]">
                {/* {stock.name} */}
              </p>
              <p
                className={`text-[13px] md:text-[13.8px] ${
                  stock.intraday_percentage >= 0 ? "text-lime1" : "text-red-500"
                }`}
              > <span className="text-white/80">Intraday %: </span>
                {stock.intraday_percentage.toFixed(2)}%
              </p>
              <p
                className={`text-[13px] md:text-[13.8px] ${
                  stock.intraday_change >= 0 ? "text-lime1" : "text-red-500"
                }`}
              > <span className="text-white/80">Intraday Change: </span>
                {stock.intraday_change.toFixed(2)}%
              </p>
              <p className="text-white/90 mb-1 text-[14px] md:text-[14px]">Volume: {stock.volume.toLocaleString()}</p>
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
