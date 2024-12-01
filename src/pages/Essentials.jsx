import EssentialsCards from "../components/EssentialsCards";
import EssentialsHero from "../components/EssentialsHero";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import UraniumLiveSpotPrice from "../components/UraniumLiveSpotPrice";

const Essentials = () => {
  return (
    <div>
      <Navbar />
      <UraniumLiveSpotPrice />
      <EssentialsHero />
      <EssentialsCards />
      <Footer />
    </div>
  );
};

export default Essentials;
