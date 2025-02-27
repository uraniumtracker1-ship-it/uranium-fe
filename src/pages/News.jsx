import SEO from "../components/SEO";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import HomeLLatestUraniumNews from "../components/HomeLLatestUraniumNews";
import HomeLPressRelease from "../components/HomeLPressRelease";
import HomeLAdBSD2 from "../components/HomeLAdBSD2";
import HomeLAdvertis from "../components/HomeLAdvertis";
import HomeLUraniumSubstacks from "../components/HomeLUraniumSubstacks";
import HomeLStockNews from "../components/HomeLStockNews";
import HomeLAdUraniumTracker from "../components/HomeLAdUraniumTracker";
import NewsMoreNews from "../components/NewsMoreNews";
import NewsFeaturedVideos from "../components/NewsFeaturedVideos";
import MostFollowed from "../components/StockDetailMostFollowed";
import UraniumLiveSpotPrice from "../components/UraniumLiveSpotPrice";
import DownloadReport from "../components/DownloadReport";

const News = () => {
  return (
    <div>
      <SEO
        title="Uranium News | Stay ahead with real-time uranium news, price And analysis"
        description="Get the latest uranium market news, stock updates, and investment tools on Uranium Tracker. Stay ahead with expert insights."
        keywords="Uranium news, Uranium stocks, Nuclear energy, Uranium investment,Press releases ,Stock news,Latest news"
        url="https://uranium-light.netlify.app/news"
      />
      <Navbar />
      <UraniumLiveSpotPrice />

      {/* sec 1 new  */}

      <div className="flex flex-col lg:flex-row justify-between px-3 md:px-12 my-10">
        {/* left sec */}
        <div className="w-full  lg:w-[65%]  flex flex-col gap-y-24">
          <HomeLLatestUraniumNews />
          <HomeLPressRelease />
          <HomeLStockNews />
          <NewsFeaturedVideos />
        </div>

        {/* right sec  */}
        <div className="w-full  lg:w-[28%] flex flex-col gap-y-[3.8rem]">
          <HomeLAdUraniumTracker />
          <DownloadReport />
          <HomeLUraniumSubstacks />
          <HomeLAdBSD2 />
          <HomeLAdvertis />
          <div className="p-2 border border-date/20">
            <h2 className="text-[0.9rem] font-bold text-black1/80 border-b pb-2 mb-6">
              Most Followed Stocks
            </h2>
            <MostFollowed />
          </div>
        </div>
      </div>

      {/* sec 2 new  */}
      <div className="flex bg-green/5">
        <NewsMoreNews />
      </div>

      {/* <NewsChainReaction newsData={latestNewsData} /> */}
      <div className="mt-0">
        <Footer />
      </div>
    </div>
  );
};

export default News;
