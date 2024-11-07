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
import HomeUraniumMarketTable from "../components/HomeUraniumMarketTable";
import HomeHero2 from "../components/HomeHero2";
import HomeCardCarousel from "../components/HomeCardCarousel";
import HomeNewsCardCarousel2 from "../components/HomeNewsCardCarousel2";

import HomeTextSec from "../components/HomeGlobeTextSec";
import HomeGlobeTextSec from "../components/HomeGlobeTextSec";

import HomeNeedForCleanEnergy from "../components/HomeNeedForCleanEnergy";
import Home2BigTrendsDrivingNuclearDemand from "../components/Home2BigTrendsDrivingNuclearDemand";
import HomeBoxSection from "../components/HomeBoxSection";
import HomeNewsCardCarousel from "../components/HomeNewsCardCrousel";
const Home = () => {
  const { pricesData, uraniumStocksLatestData, loading, error } =
    useContext(HomeContext);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  return (
    <div>
      <Navbar />
      {/* <Marquee homeData={uraniumStocksLatestData} /> */}
      <HomeHero homeData={pricesData} />
      {/* <HomePriceChart homeData={pricesData} /> */}
      {/* <HomeUraniumMarketTable /> */}
      {/* <HomeTableNews /> */}
      {/* <HomeLosarsTableSec /> */}
      {/* <HomeInsiderTransactions /> */}
      {/* <UraniumElementOfOpp /> */}
      {/* <DidYouKnow /> */}
      {/* <HomeFeaturedNewsTweets /> */}
      {/* <HomeUraniumBlogs /> */}
      {/* <VideoProvider>
        <HomeVideoSec />
      </VideoProvider> */}

      {/* Home page 2  */}
      <div>
        {/* <Marquee homeData={uraniumStocksLatestData} /> */}
        {/* <HomeHero2 homeData={pricesData} /> */}
        {/* <HomeNewsCardCarousel /> */}
        <HomeNewsCardCarousel2 />
        <HomeBoxSection />
        <HomeCardCarousel />

        <HomeGlobeTextSec />

        <Home2BigTrendsDrivingNuclearDemand />
        <DidYouKnow />
        <HomeFeaturedNewsTweets />
        <VideoProvider>
          <HomeVideoSec />
        </VideoProvider>
      </div>

      <Footer />
    </div>
  );
};

export default Home;
