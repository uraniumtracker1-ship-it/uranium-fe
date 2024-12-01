// import React from "react";
// import HomeLAdBSD1 from "../components/HomeLAdBSD1";
// import HomeLAdUraniumTracker from "../components/HomeLAdUraniumTracker";
// import NewsPage from "./NewsPage";

// const NewsPageWithAds = () => {
//   return (
//     <div className="flex flex-col md:flex-row justify-between px-3 md:px-12 mt-24">
//       {/* Left Section */}
//       <div className="w-full md:w-[65%]">
//         <NewsPage />
//       </div>

//       {/* Right Section */}
//       <div className="w-full md:w-[28%] flex flex-col gap-y-6">
//         <HomeLAdBSD1 />
//         <HomeLAdUraniumTracker />
//       </div>
//     </div>
//   );
// };

// export default NewsPageWithAds;
import React, { useState } from "react";
import HomeLAdBSD1 from "../components/HomeLAdBSD1";
import HomeLAdUraniumTracker from "../components/HomeLAdUraniumTracker";
import NewsPage from "./NewsPage";
import NewsLatestNewsRelatedArticles from "../components/NewsLatestNewsRelatedArticles";
import Footer from "../components/Footer";
import UraniumLiveSpotPrice from "../components/UraniumLiveSpotPrice";

const NewsPageWithAds = () => {
  const [currentNewsId, setCurrentNewsId] = useState(null);

  const handleIdAvailable = (id) => {
    setCurrentNewsId(id);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <UraniumLiveSpotPrice />
      {/* Main Section */}
      <div className="flex flex-col md:flex-row justify-between px-3 md:px-12 mt-8 relative">
        {/* Left Section */}
        <div className="w-full md:w-[65%] flex flex-col gap-y-12">
          <NewsPage onIdAvailable={handleIdAvailable} />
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
        {currentNewsId && (
          <NewsLatestNewsRelatedArticles newsId={currentNewsId} />
        )}
      </div>

      <Footer />
    </div>
  );
};

export default NewsPageWithAds;
