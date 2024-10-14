import { useContext } from "react";
import Footer from "../components/Footer";
import DidYouKnow from "../components/HomeDidYouKnow";
import HomeFeaturedNewsTweets from "../components/HomeFeaturedNewsTweets";
import HomeHero from "../components/HomeHero";
import HomeLosarsTableSec from "../components/HomeLosersTableSec";
import HomePriceChart from "../components/HomePriceChart";
import HomeTableNews from "../components/HomeTableNews";
import UraniumElementOfOpp from "../components/HomeUrElmOfOpportunity";
import HomeVideoSec from "../components/HomeVideoSec";
import Marquee from "../components/Marquee";
import Navbar from "../components/Navbar";
import { HomeContext } from "../context/HomeContext";
import Loader from "../components/Loader";
import { VideoProvider } from "../context/VideoContext";
import HomeInsiderTransactions from "../components/HomeInsiderTransactions";

const Home = () => {
  const {
    pricesData,
    marqueeData,
    homeInsiderTransactionsData,
    tweetsData,
    loading,
    error,
  } = useContext(HomeContext); 

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }
  console.log("homeInsiderTransactionsData: ", homeInsiderTransactionsData);

  return (
    <div>
      <Navbar />
      <Marquee homeData={marqueeData} />
      <HomeHero homeData={pricesData} />

      <HomePriceChart homeData={pricesData} />
      <HomeTableNews />
      <HomeLosarsTableSec />
      <HomeInsiderTransactions
        insiderTransactionsData={homeInsiderTransactionsData}
      />
      <UraniumElementOfOpp />
      <DidYouKnow />
      <HomeFeaturedNewsTweets
        tweetsData={tweetsData} 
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
