import Navbar from "../components/Navbar";
// import NewsHero from "../components/NewsHero";
import NewsTrending from "../components/NewsTrending";
import NewsFissionFresh from "../components/NewsFissionFresh";
import NewsChainReaction from "../components/NewsChainReaction";
import Footer from "../components/Footer";
import { NewsContext } from "../context/NewsContext";
import Loader from "../components/Loader";
import { useContext } from "react";
import NewsPressRelease from "../components/NewsPressRelease";
import NewsStockNews from "../components/NewsStockNews";
import NewsHero2 from "../components/NewsHero2";
import NewsSecStockNews from "../components/NewsSecStockNews";
import NewsSecPressRelease from "../components/NewsSecPressRelease";
import NewsHeroArticle from "../components/NewsHeroArticle";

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
        <NewsHeroArticle />
      </div>

      {/* sec 1  */}
      <div className="flex bg-zinc-800/20 py-32 flex-col md:flex-row flex-wrap justify-between px-6 md:px-20 mt-10">
        {/* Trending News Section */}
        <div className="w-full md:w-[28%] mb-10 md:mb-0">
          <NewsTrending newsData={latestNewsData} />
          <a
            href="/news/uranium-latest-news"
            className="text-sm md:text-[15px] hover:text-lime1 w-fit text-white/70 font-light mt-4 block"
          >
            see more
          </a>
        </div>

        {/* press release news  */}
        <div className="w-full md:w-[29%] mb-10 md:mb-0">
          <NewsSecPressRelease />
          <a
            href="/news/uranium-companies-press-release"
            className="text-sm md:text-[15px] hover:text-lime1 w-fit text-white/70 font-light mt-4 block"
          >
            see more
          </a>
        </div>

        {/* Stock news  */}
        <div className="w-full md:w-[28%] mb-10 md:mb-0">
          <NewsSecStockNews />
          <a
            href="/news/uranium-stock-news"
            className="text-sm md:text-[15px] hover:text-lime1 w-fit text-white/70 font-light mt-4 block"
          >
            see more
          </a>
        </div>
      </div>

      {/* <NewsStockNews /> */}
      <NewsFissionFresh
        newsData={latestNewsData}
        northernMinerData={latestNewsData} //sending isNewsDataValid as northernMinerData
      />

      {/* <NewsChainReaction newsData={latestNewsData} /> */}
      <div className="mt-0">
        <Footer />
      </div>
    </div>
  );
};

export default News;
