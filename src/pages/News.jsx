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

const News = () => {
  const { latestNewsData, loading, error } = useContext(NewsContext); // Correct context usage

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
      <div className="px-5 md:px-16">
        <NewsHero2 newsData={latestNewsData} />
      </div>

      {/* sec 1  */}
      <div className="flex flex-col md:flex-row flex-wrap justify-between px-6 md:px-20 mt-10">
        {/* Trending News Section */}
        <div className="w-full md:w-[31%] mb-10 md:mb-0 md:sticky md:top-24 h-auto md:h-[calc(100vh-10px)]">
          <NewsTrending newsData={latestNewsData} />
        </div>

        {/* Press Release Section */}
        <div className="w-full md:w-[65%] md:ml-4 overflow-auto -mt-20 md:mt-0">
          <NewsPressRelease />
        </div>
      </div>

      <NewsStockNews />
      <NewsFissionFresh
        newsData={latestNewsData}
        northernMinerData={latestNewsData} //sending isNewsDataValid as northernMinerData
      />

      <NewsChainReaction newsData={latestNewsData} />
      <Footer />
    </div>
  );
};

export default News;
