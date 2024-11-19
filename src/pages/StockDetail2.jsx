import React from "react";
import StockDetailNewsSec from "../components/StockDetailNewsSec";
import Footer from "../components/Footer";
import TopGainers from "../components/StockDetailTopGainers";
import TopLosers from "../components/StockDetailTopLosers";
import MostFollowed from "../components/StockDetailMostFollowed";
const StockDetail = () => {
  return (
    <div>
      <div className="flex flex-col md:flex-row justify-between px-2 md:px-12 my-10 pb-20">
        {/* left sec */}
        <div className="w-full md:w-[77%] flex flex-col gap-y-8 border border-gray-200 rounded-md p-6">
          {/* Header with stock info */}
          <div className="flex flex-col gap-y-2 ">
            <div className="flex items-center gap-x-4 border-b border-black1/10 pb-2">
              <h1 className="text-2xl font-semibold text-black1/90">
                FREEPORT-MCMORAN STOCK QUOTE (NYSE:FCX)
              </h1>
              <span className="bg-green text-white px-2 py-1 rounded font-semibold text-[11px] mt-1">
                FOLLOWING
              </span>
            </div>
            <a
              href="www.fcx.com"
              className="text-blue-600 hover:underline border-b border-black1/20 pb-2 "
            >
              www.fcx.com
            </a>
          </div>

          {/* Price section */}
          <div className=" flex justify-between items-center border-date/20 pb-7 border-b ">
            <div className="flex items-center gap-x-4">
              <span className="text-6xl font-extrabold text-green">$43.27</span>
              <div className="flex flex-col items-center gap-x-2 text-green-600 font-light text-green">
                <span>0.15</span>
                <span>+0.35%</span>
              </div>
            </div>

            <div className="flex gap-x-14">
              <div className="flex gap-x-12">
                <ul className="flex flex-col text-start text-[13px] text-date">
                  <li>Volume</li>
                  <li>Open</li>
                  <li>52 Week Low</li>
                  <li>Shares Out</li>
                </ul>

                <ul className="flex flex-col text-end text-[13px] text-lightgray">
                  <li>11,448,534</li>
                  <li>$43.04</li>
                  <li>$36.04</li>
                  <li>1.44B</li>
                </ul>
              </div>

              <div className="flex gap-x-12">
                <ul className="flex flex-col text-start text-[13px] text-date">
                  <li>Day High</li>
                  <li>Day Low</li>
                  <li>52 Week High</li>
                  <li>Market Cap</li>
                </ul>

                <ul className="flex flex-col text-end text-[13px] text-lightgray">
                  <li>$63.04</li>
                  <li>$43.04</li>
                  <li>$36.04</li>
                  <li>$62.04B</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Time period buttons */}
          <div className="flex gap-x-2">
            {[
              "1 Mo",
              "3 Mo",
              "6 Mo",
              "1 Yr",
              "2 Yr",
              "5 Yr",
              "All",
              "Custom",
            ].map((period, index) => (
              <button
                key={period}
                className={`px-4 py-2 rounded ${
                  period === "1 Yr"
                    ? "bg-blue-900 text-white"
                    : "bg-gray-100 hover:bg-gray-200"
                }`}
              >
                {period}
              </button>
            ))}
          </div>

          {/* Chart */}
          <div className="h-[60vh] bg-green/40">chart</div>

          {/* news sec  */}
          <div className="my-10">
            <StockDetailNewsSec />
          </div>
        </div>

        {/* right sec */}
        <div className="w-full md:w-[19%] flex flex-col gap-y-[2rem]">
          <div className="bg-green/10 p-2 border border-date/20">
            <h2 className="flex frank items-center text-[0.9rem] md:text-[0.9rem] font-bold text-black1/80 capitalize border-b border-black1/20 pb-2 mb-6 lg:mb-4">
              Recent Stocks
            </h2>
          </div>

          <div className="p-2 border border-date/20">
            <h2 className="flex frank items-center text-[0.9rem] md:text-[0.9rem] font-bold text-black1/80 capitalize border-b border-black1/20 pb-2 mb-6 lg:mb-4">
              Most Followed Stocks
            </h2>
            <MostFollowed />
          </div>

          <div className="p-2 border border-date/20">
            <h2 className="flex frank items-center text-[0.9rem] md:text-[0.9rem] font-bold text-black1/80 capitalize border-b border-black1/20 pb-2 mb-6 lg:mb-4">
              Top Gainers
            </h2>
            <TopGainers />
          </div>

          <div className="p-2 border border-date/20">
            <h2 className="flex frank items-center text-[0.9rem] md:text-[0.9rem] font-bold text-black1/80 capitalize border-b border-black1/20 pb-2 mb-6 lg:mb-4">
              Top Losers
            </h2>
            <TopLosers />
          </div>
        </div>
      </div>

      {/* footer  */}
      <div>
        <Footer />
      </div>
    </div>
  );
};

export default StockDetail;
