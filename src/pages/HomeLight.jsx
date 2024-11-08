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

const HomeLight = () => {
  const { pricesData, loading, error } = useContext(HomeContext);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }
  return (
    <div className="bg-white text-black1">
      <Navbar />
      {/* <Marquee homeData={uraniumStocksLatestData} /> */}
      <HomeHero homeData={pricesData} />

      {/* 2 divs  */}
      <div className="flex justify-between px-3 md:px-12 mt-24">
        {/* news sec */}
        <div className="w-full min-h-[80vh] md:w-[64%] flex flex-col gap-y-24">
          <HomeLLatestUraniumNews />
          <HomeLPressRelease />
          <HomeLStockNews />
        </div>

        {/* cards sec  */}
        <div className="w-full min-h-[70vh] md:w-[30%] flex flex-col gap-y-20">
          <HomeLPopularTools />
          <HomeLMoreInvestingTools />
          <HomeLAdvertis />
        </div>
      </div>

      {/* footer  */}
      <div className="mt-32">
        <Footer />
      </div>
    </div>
  );
};

export default HomeLight;
