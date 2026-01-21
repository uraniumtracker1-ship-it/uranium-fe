import EssentialsCards from "../components/EssentialsCards";
import EssentialsHero from "../components/EssentialsHero";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import UraniumLiveSpotPrice from "../components/UraniumLiveSpotPrice";
import SEO from "../components/SEO";
import PageHeading from "../components/PageHeading";
import { essentialsSEO } from "../config/seoConfig";

const Essentials = () => {
  return (
    <div>
      <SEO
        title={essentialsSEO.title}
        description={essentialsSEO.description}
        keywords={essentialsSEO.keywords}
        path={essentialsSEO.path}
        h1={essentialsSEO.h1}
        contentType={essentialsSEO.contentType}
      />

      <Navbar />
      <UraniumLiveSpotPrice />
      <PageHeading 
        text={essentialsSEO.h1}
        visuallyHidden={true}
      />
      <EssentialsHero />
      <EssentialsCards />
      <Footer />
    </div>
  );
};

export default Essentials;
