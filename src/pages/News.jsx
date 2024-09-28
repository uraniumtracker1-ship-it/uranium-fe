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

const News = () => {
  const {
    iaeaData,
    nucnetData,
    worldNuclearData,
    miningComData,
    northernMinerData,
    pressReleaseData,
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
      <NewsHero newsData={iaeaData} />
      <NewsTrending newsData={nucnetData} />
      <NewsPressRelease newsData={pressReleaseData} />
      <NewsFissionFresh
        newsData={miningComData}
        northernMinerData={northernMinerData}
      />
      <NewsChainReaction newsData={worldNuclearData} />
      <Footer />
    </div>
  );
};

export default News;
