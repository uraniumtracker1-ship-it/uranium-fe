import Navbar from "../components/Navbar";
// import NewsHero from "../components/NewsHero";
import NewsTrending from "../components/NewsTrending";
import NewsFissionFresh from "../components/NewsFissionFresh";
import Footer from "../components/Footer";
import { NewsContext } from "../context/NewsContext";
import Loader from "../components/Loader";
import { useContext } from "react";
import NewsSecStockNews from "../components/NewsSecStockNews";
import NewsSecPressRelease from "../components/NewsSecPressRelease";
import HomeLLatestUraniumNews from "../components/HomeLLatestUraniumNews";
import HomeLPressRelease from "../components/HomeLPressRelease";
import HomeLAdBSD2 from "../components/HomeLAdBSD2";
import HomeLAdvertis from "../components/HomeLAdvertis";
import HomeLUraniumSubstacks from "../components/HomeLUraniumSubstacks";
import HomeLStockNews from "../components/HomeLStockNews";
import HomeLAdUraniumTracker from "../components/HomeLAdUraniumTracker";
import NewsMoreNews from "../components/NewsMoreNews";
import NewsFeaturedVideos from "../components/NewsFeaturedVideos";

const News = () => {
  const { latestNewsData, newsHero2Data, loading, error } =
    useContext(NewsContext); // Correct context usage

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  return (
    <div>
      <Navbar />
      {/* <NewsHero newsData={latestNewsData} /> */}
      <div className="">
        {/* <NewsHero2 newsData={latestNewsData} /> */}
        {/* <NewsHeroArticle /> */}
      </div>

      {/* sec 1 new  */}

      <div className="flex flex-col md:flex-row justify-between px-3 md:px-12 my-28">
        {/* left sec */}
        <div className="w-full md:w-[65%] flex flex-col gap-y-24">
          <HomeLLatestUraniumNews />
          <HomeLPressRelease />
          <HomeLStockNews />
          <NewsFeaturedVideos />
        </div>

        {/* right sec  */}
        <div className="w-full md:w-[28%] flex flex-col gap-y-[3.8rem]">
          <HomeLAdUraniumTracker />

          <HomeLUraniumSubstacks />
          <HomeLAdBSD2 />
          <HomeLAdvertis />
        </div>
      </div>

      {/* sec 1 : 3 cols  */}
      {/* <div className="flex bg-green/5 py-32 flex-col md:flex-row flex-wrap justify-between px-6 md:px-20"> */}
      {/* Trending News Section */}
      {/* <div className="w-full md:w-[28%] mb-10 md:mb-0">
          <NewsTrending newsData={latestNewsData} />
          <a
            href="/news/uranium-latest-news"
            className="text-sm md:text-[15px] hover:text-green2 w-fit text-green font-normal mt-4 block"
          >
            view more
          </a>
        </div> */}

      {/* press release news  */}
      {/* <div className="w-full md:w-[29%] mb-10 md:mb-0">
          <NewsSecPressRelease />
          <a
            href="/news/uranium-companies-press-release"
            className="text-sm md:text-[15px] hover:text-green2 w-fit text-green font-normal mt-4 block"
          >
            view more
          </a>
        </div> */}

      {/* Stock news  */}
      {/* <div className="w-full md:w-[28%] mb-10 md:mb-0">
          <NewsSecStockNews />
          <a
            href="/news/uranium-stock-news"
            className="text-sm md:text-[15px] hover:text-green2 w-fit text-green font-normal mt-4 block"
          >
            view more
          </a>
        </div> */}
      {/* </div> */}

      {/* sec 2 new  */}
      <div className="flex bg-green/5">
        <NewsMoreNews />
      </div>

      {/* <NewsStockNews /> */}
      {/* <NewsFissionFresh
        newsData={latestNewsData}
        northernMinerData={latestNewsData} //sending isNewsDataValid as northernMinerData
      /> */}

      {/* <NewsChainReaction newsData={latestNewsData} /> */}
      <div className="mt-0">
        <Footer />
      </div>
    </div>
  );
};

export default News;
