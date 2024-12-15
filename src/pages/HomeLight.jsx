import React from "react";
import { useContext } from "react";
import Navbar from "../components/Navbar";
import { HomeContext } from "../context/HomeContext";
import Loader from "../components/Loader";
import HomeHero from "../components/HomeHero";
import HomeLLatestUraniumNews from "../components/HomeLLatestUraniumNews";
import HomeLPressRelease from "../components/HomeLPressRelease";
import HomeLStockNews from "../components/HomeLStockNews";
import HomeLPopularTools from "../components/HomeLPopularTools";
import HomeLMoreInvestingTools from "../components/HomeLMoreInvestingTools";
import Footer from "../components/Footer";
import HomeLAdvertis from "../components/HomeLAdvertis";
import HomeLHero from "../components/HomeLHero";
import Marquee from "../components/Marquee";
import HomeLMostPopularIntradayReturn from "../components/HomeLMostPopularIntradayReturn";
import HomeLNorthAmericanIntradayReturn from "../components/HomeLNorthAmericanIntradayReturn";
import HomeLASXIntradayReturn from "../components/HomeLASXIntradayReturn";
import HomeLUraniumTrackerDashboard from "../components/HomeLUraniumTrackerDashboard";
import HomeLNewsCardCarousel from "../components/HomeLNewsCardCarousel";
import HomeLUraniumTrackerRecommends from "../components/HomeLUraniumTrackerRecommends";
import HomeLTableInsiderTransaction from "../components/HomeLTableInsiderTransaction";
import HomeInsiderTransactions from "../components/HomeInsiderTransactions";
import HomeLAdBSD1 from "../components/HomeLAdBSD1";
import HomeLMostActiveByDollarVolume from "../components/HomeLMostActiveByDollarVolume";
import HomeLMostPopular from "./HomeLMostPopular";
import HomeLUraniumSubstacks from "../components/HomeLUraniumSubstacks";
import HomeLAdUraniumTracker from "../components/HomeLAdUraniumTracker";
import HomeLAdBSD2 from "../components/HomeLAdBSD2";
import HomeLUraniumChart from "../components/HomeLUraniumChart";
import HomeLiveUraniumPrice from "../components/HomeLiveUraniumPrice";
import HomeLUraniumPriceChart from "../components/HomeLUraniumPriceChart";
import Data1UraniumSpotPrice from "../components/Data1UraniumSpotPrice";
import HomeLUraniumSpotPrice from "../components/HomeLUraniumSpotPrice";
import HomeLArticleCarousel from "../components/HomeLArticleCarousel";
import DownloadReport from "../components/DownloadReport";

const HomeLight = () => {
  const { pricesData, uraniumStocksLatestData, loading, error } =
    useContext(HomeContext);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }
  return (
    <div className="bg-white text-black1">
      <Navbar />
      <Marquee homeData={uraniumStocksLatestData} />
      <HomeLHero homeData={pricesData} />

      {/* 2 charts  */}
      {/* <div className="px-3 lg:px-12 h-full grid grid-cols-1 lg:grid-cols-2 gap-x-12">
        <div>
          <h2 className="flex frank items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/80 capitalize border-b border-black1/20 pb-2 mb-6 lg:mb-4">
            Uranium Price Chart
          </h2>
          <HomeLUraniumSpotPrice />
        </div>

        <div>
          <h2 className="flex frank items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/80 capitalize border-b border-black1/20 pb-2 mb-6 lg:mb-4">
            UXC Uranium U308 Futures
          </h2>
          <HomeLUraniumChart />
        </div>
      </div> */}

      {/* 2 divs  */}
      <div className="flex flex-col lg:flex-row justify-between px-3 lg:px-12 mt-24">
        {/* left sec */}
        <div className="w-full lg:w-[65%] flex flex-col gap-y-24">
          <HomeLLatestUraniumNews />
          <HomeLPressRelease />
          <HomeLTableInsiderTransaction />
          <HomeLStockNews />
          <HomeLMostPopular />
        </div>

        {/* right sec  */}
        <div className="w-full lg:w-[28%] flex flex-col gap-y-[3.8rem]">
          <HomeLiveUraniumPrice />

          <div>
            <h2 className="flex frank items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/80 capitalize border-b border-black1/20 pb-2 mb-6 lg:mb-4">
              UXC Uranium U308 Futures
            </h2>
            <HomeLUraniumChart />
          </div>
          <DownloadReport />

          <HomeLMostPopularIntradayReturn />
          <HomeLPopularTools />
          <HomeLAdBSD1 />
          <HomeLMoreInvestingTools />
          <HomeLAdvertis />
          {/* <div className="w-full h-[3px] bg-green rounded-md -mb-3"></div> */}
          <HomeLUraniumSubstacks />
          {/* <HomeLAdUraniumTracker /> */}
        </div>
      </div>

      {/* 3 tables sec */}
      <div className="w-full px-3 lg:px-12 mt-24">
        <div className="w-full flex flex-wrap gap-4 justify-between bg-gradient-to-b from-green/10 to-green/5 p-3 md:p-8">
          {/* table 1 */}
          <div className="w-full lg:w-[32%] py-8 p-5 rounded-lg bg-white">
            <div className="pb-2 mb-4">
              <h2 className="flex items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/80 capitalize">
                Most Popular Uranium Stocks Intraday %
              </h2>
              <p className="my-2 w-10 rounded-md h-1 bg-green/90"></p>
            </div>
            <HomeLMostPopularIntradayReturn />
          </div>

          {/* table 2 */}
          <div className="w-full lg:w-[32%] py-8 p-5 rounded-lg bg-white">
            <div className="pb-2 mb-4">
              <h2 className="flex items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/80 capitalize">
                North American Uranium Stocks Intraday %
              </h2>
              <p className="my-2 w-10 rounded-md h-1 bg-green/90"></p>
            </div>
            <HomeLNorthAmericanIntradayReturn />
          </div>

          {/* table 3 */}
          <div className="w-full lg:w-[32%] py-8 p-5 rounded-lg bg-white">
            <div className="pb-2 mb-4">
              <h2 className="flex items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/80 capitalize">
                ASX Uranium Stocks Intraday %
              </h2>
              <p className="my-2 w-10 rounded-md h-1 bg-green/90"></p>
            </div>
            <HomeLASXIntradayReturn />
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row justify-between px-3 md:px-12 mt-24">
        {/* news sec */}
        <div className="w-full lg:w-[63%] flex flex-col">
          <div className="flex items-center space-x-4">
            <h2 className="text-xl md:text-2xl w-[610px] font-bold text-black1/90 frank">
              Uranium Tracker Recommends
            </h2>
            <div className="w-full h-[4px] rounded-lg bg-green/70"></div>{" "}
            {/* Green Border Line with 50% width */}
          </div>
          <HomeLUraniumTrackerRecommends />
        </div>

        <div className="w-full lg:w-[28%] flex flex-col gap-y-10">
          <HomeLAdBSD2 />
          <HomeLMostActiveByDollarVolume />
        </div>
      </div>

      <div className="px-3 md:px-12 mt-20">
        <div className="mb-28">
          <div className="flex items-center space-x-4">
            <h2 className="text-xl md:text-2xl w-[340px] font-bold text-black1/90 frank">
              The Nuclear Revolution
            </h2>
            <div className="w-full h-[4px] rounded-lg bg-green/70"></div>{" "}
            {/* Green Border Line with 50% width */}
          </div>
          <HomeLNewsCardCarousel />
        </div>
        <HomeLUraniumTrackerDashboard />
        {/* carousel  */}
        <div className="mt-24">
          <HomeLArticleCarousel />
        </div>
      </div>

      {/* footer  */}
      <div className="mt-24">
        <Footer />
      </div>
    </div>
  );
};

export default HomeLight;
