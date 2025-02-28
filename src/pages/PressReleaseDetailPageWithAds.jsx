import React, { useState, useEffect } from "react";
import HomeLAdBSD1 from "../components/HomeLAdBSD1";
import HomeLAdUraniumTracker from "../components/HomeLAdUraniumTracker";
import Footer from "../components/Footer";
import NewsPressRRelatedArticles from "../components/NewsPressRRelatedArticles";
import PressReleasePage from "./PressReleasePage";
import UraniumLiveSpotPrice from "../components/UraniumLiveSpotPrice";
import SEO from "../components/SEO";

const PressReleaseDetailPageWithAds = () => {
  const [currentNewsId, setCurrentNewsId] = useState(null);

  const handleIdAvailable = (id) => {
    setCurrentNewsId(id);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <SEO
        title=" Press Releases | Official Announcements & Updates"
        description="Stay updated with the latest press releases from uranium companies, including corporate announcements, financial reports, regulatory updates, and industry developments."
        keywords="Uranium companies press releases, Corporate uranium news, Uranium industry announcements, Financial reports, Nuclear energy updates, Uranium market insights"
        path="/news/uranium-companies-press-releases"
      />

      <UraniumLiveSpotPrice />
      {/* Main Section */}
      <div className="flex flex-col lg:flex-row justify-between px-3 md:px-12 mt-8 relative">
        {/* Left Section */}
        <div className="w-full lg:w-[65%] flex flex-col gap-y-12">
          <PressReleasePage onIdAvailable={handleIdAvailable} />
        </div>

        {/* Right Section - Advertisement */}
        <div className="w-full lg:w-[28%] lg:sticky lg:top-24 h-fit">
          <div className="flex flex-col gap-y-12">
            <HomeLAdBSD1 />
            <HomeLAdUraniumTracker />
          </div>
        </div>
      </div>
      {/* Related Articles Section */}
      <div className="mt-12 px-3 lg:px-12">
        {currentNewsId && <NewsPressRRelatedArticles newsId={currentNewsId} />}
      </div>

      <Footer />
    </div>
  );
};

export default PressReleaseDetailPageWithAds;
