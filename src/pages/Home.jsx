import { useContext } from "react";
import Footer from "../components/Footer";
import DidYouKnow from "../components/HomeDidYouKnow";
import HomeFeaturedNewsTweets from "../components/HomeFeaturedNewsTweets";
import HomeHero from "../components/HomeHero";
import HomeLosarsTableSec from "../components/HomeLosersTableSec";
import HomePriceChart from "../components/HomePriceChart";
import HomeTableNews from "../components/HomeTableNews";
// import HomeUraniumBlogs from "../components/HomeUraniumBlogs";
import UraniumElementOfOpp from "../components/HomeUrElmOfOpportunity";
import HomeVideoSec from "../components/HomeVideoSec";
import Marquee from "../components/Marquee";
import Navbar from "../components/Navbar";
import { HomeContext } from "../context/HomeContext";
import Loader from "../components/Loader";
import HomeUraniumStocksLatest from "../components/HomeUraniumStocksLatest";
import { VideoProvider } from "../context/VideoContext";
import HomeInsiderTransactions from "../components/HomeInsiderTransactions";

const Home = () => {
  const {
    pricesData,
    gainersLosersData,
    marqueeData,
    latestCompanyNewsData,
    informKZNewsData, // Add informKZNewsData here
    newsArticlesData,
    uraniumStocksLatestData,
    insiderTransactionsData,homeInsiderTransactionsData,
    tweetsData,
    loading,
    error,
  } = useContext(HomeContext); // Changed homeData to data

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }
  console.log('homeInsiderTransactionsData: ', homeInsiderTransactionsData)

  return (
    <div>
      <Navbar />
      <Marquee homeData={marqueeData} />
      <HomeHero homeData={pricesData} />

      <HomePriceChart homeData={pricesData} />
      <HomeTableNews
        gainersLosersData={gainersLosersData}
        latestCompanyNewsData={latestCompanyNewsData}
      />
      <HomeLosarsTableSec
        gainersLosersData={gainersLosersData}
        informKZNewsData={informKZNewsData} // Pass the new data here
      />

      {/* <HomeUraniumStocksLatest
        uraniumStocksLatestData={uraniumStocksLatestData}
      /> */}
      <HomeInsiderTransactions
        insiderTransactionsData={homeInsiderTransactionsData}
      />
      <UraniumElementOfOpp />
      <DidYouKnow />
      <HomeFeaturedNewsTweets
        newsArticlesData={newsArticlesData}
        tweetsData={tweetsData} // change this to tweet data
      />
      {/* <HomeUraniumBlogs /> */}
      <VideoProvider>
        <HomeVideoSec />
      </VideoProvider>

      <Footer />
    </div>
  );
};

export default Home;
