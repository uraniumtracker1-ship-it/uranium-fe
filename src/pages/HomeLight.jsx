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
import HomeLIntradayReturn from "../components/HomeLIntradayReturn";
import HomeLUraniumTrackerDashboard from "../components/HomeLUraniumTrackerDashboard";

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

      {/* 2 divs  */}
      <div className="flex flex-col md:flex-row justify-between px-3 md:px-12 mt-24">
        {/* news sec */}
        <div className="w-full md:w-[63%] flex flex-col gap-y-24">
          <HomeLLatestUraniumNews />
          <HomeLPressRelease />
          <HomeLStockNews />
        </div>

        {/* cards sec  */}
        <div className="w-full md:w-[27%] flex flex-col gap-y-20">
          <HomeLIntradayReturn />
          <HomeLPopularTools />
          <HomeLMoreInvestingTools />
          <HomeLAdvertis />
        </div>
      </div>

      <div className="px-3 md:px-12 mt-20">
        <HomeLUraniumTrackerDashboard />
      </div>

      {/* footer  */}
      <div className="mt-32">
        <Footer />
      </div>
    </div>
  );
};

export default HomeLight;
