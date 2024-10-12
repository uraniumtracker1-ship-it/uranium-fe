import Navbar from "../components/Navbar";
import NewsHero from "../components/NewsHero";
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
  const {
    iaeaData,
    nucnetData,
    worldNuclearData,
    miningComData,
    northernMinerData,
    pressReleaseData,
    informKzData,
    latestNewsData,
    stockNews,
    loading,
    error,
  } = useContext(NewsContext); // Correct context usage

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
      <NewsHero2 newsData={latestNewsData} />
      {/* sec 1  */}
      <div className="flex flex-wrap justify-between px-6 md:px-20 mt-10">
        <div className="w-full md:w-[31%] md:sticky md:top-24 h-[calc(100vh-10px)]">
          <NewsTrending newsData={latestNewsData} />
        </div>
        <div className="w-full md:w-[60%] overflow-auto -mt-20 md:mt-0">
          <NewsPressRelease newsData={pressReleaseData} />
        </div>
      </div>
      <NewsStockNews newsData={stockNews} />
      <NewsFissionFresh
        newsData={latestNewsData}
        northernMinerData={latestNewsData} //sending isNewsDataValid as northernMinerData
      />

      <NewsChainReaction
        newsData={latestNewsData}
        // northernMinerData={northernMinerData}
        // informKzData={informKzData}
        // iaeaData={iaeaData}
      />
      <Footer />
    </div>
  );
};

export default News;
