import React, { useState, useEffect } from "react";
import HomeLAdBSD1 from "../components/HomeLAdBSD1";
import HomeLAdUraniumTracker from "../components/HomeLAdUraniumTracker";
import StocksNewsPage from "./StockNewsPage";
import NewsStocksRelatedArticles from "../components/NewsStocksRelatedArticles";
import Footer from "../components/Footer";
import UraniumLiveSpotPrice from "../components/UraniumLiveSpotPrice";
const StockNewsDetailPageWithAds = () => {
  const [currentNewsId, setCurrentNewsId] = useState(null);

  const handleIdAvailable = (id) => {
    setCurrentNewsId(id);
  };

  console.log(currentNewsId);

  return (
    <div className="flex flex-col min-h-screen">
      <UraniumLiveSpotPrice />
      {/* Main Section */}
      <div className="flex flex-col md:flex-row justify-between px-3 md:px-12 mt-8 relative">
        {/* Left Section */}
        <div className="w-full md:w-[65%] flex flex-col gap-y-12">
          <StocksNewsPage onIdAvailable={handleIdAvailable} />
        </div>

        {/* Right Section - Advertisement */}
        <div className="w-full md:w-[28%] md:sticky md:top-24 h-fit">
          <div className="flex flex-col gap-y-12">
            <HomeLAdBSD1 />
            <HomeLAdUraniumTracker />
          </div>
        </div>
      </div>
      {/* Related Articles Section */}
      <div className="mt-12 px-3 md:px-12">
        {currentNewsId && <NewsStocksRelatedArticles newsId={currentNewsId} />}
      </div>

      <Footer />
    </div>
  );
};

export default StockNewsDetailPageWithAds;
