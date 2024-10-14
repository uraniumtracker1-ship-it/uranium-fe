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
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-2 md:gap-4 mt-4">
        {stocksData?.length > 0 ? (
          stocksData.map((stock, index) => (
            <div className="bg-black1 p-4 rounded-sm shadow-sm" key={index}>
              <p className="font-normal text-[13px] md:text-[14.5px] text-white/50 mb-1">
                {stock.ticker}
              </p>
              <p className="text-white/90 mb-1 text-[14px] md:text-[16px]">
                {stock.name}
              </p>
              <p
                className={`text-md md:text-lg ${
                  stock.intraday_percentage >= 0 ? "text-lime1" : "text-red-500"
                }`}
              >
                {stock.intraday_percentage.toFixed(2)}%
              </p>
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
