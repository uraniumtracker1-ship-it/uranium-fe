import EssentialsCards from "../components/EssentialsCards";
import EssentialsHero from "../components/EssentialsHero";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import UraniumLiveSpotPrice from "../components/UraniumLiveSpotPrice";
import SEO from "../components/SEO";

const Essentials = () => {
  return (
    <div>
      <SEO
        title="Uranium 101 | Latest Insights, Market Data, and Key Information on Uranium"
        description="Learn everything about uranium – its history, occurrence, market trends, and key insights. Explore its role in nuclear energy and global supply dynamics."
        keywords="What is uranium, Uranium history, Uranium occurrence, Nuclear fuel, Uranium mining, Uranium supply, Uranium market trends, Nuclear energy"
        url="https://uranium-light.netlify.app/essentials"
      />

      <Navbar />
      <UraniumLiveSpotPrice />
      <EssentialsHero />
      <EssentialsCards />
      <Footer />
    </div>
  );
};

export default Essentials;
