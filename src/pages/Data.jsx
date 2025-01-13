import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import DataNavbar from "../components/DataNavbar";
import Navbar from "../components/Navbar";
import DataHero from "../components/DataHero";
import DataPricePremiums from "../components/DataPricePremiums";
import Footer from "../components/Footer";
import DataDemandDatabase from "../components/DataDemandDatabase";
import DataMiscelaneous from "../components/DataMiscelaneous";
import DataSupply from "../components/DataSupply";
import DataSMR from "../components/DataSMR";
import DataCountry from "../components/DataCountry";
import UraniumLiveSpotPrice from "../components/UraniumLiveSpotPrice";
import DataUraniumLibrary from "../components/DataUraniumLibrary";
import DataReactor from "../components/DataReactor";

const Data = () => {
  const [selectedCategory, setSelectedCategory] = useState("pricepremium");
  const location = useLocation();

  useEffect(() => {
    const currentTab = location.hash.replace("#", "") || "pricepremium";
    setSelectedCategory(currentTab);
  }, [location.hash]);

  return (
    <div>
      <Navbar />
      <UraniumLiveSpotPrice />
      <DataHero />
      <DataNavbar onSelectCategory={setSelectedCategory} />

      <div className="md:pb-28 md:pt-7 grid gap-y-8">
        {/* Render components based on the selected category */}
        {selectedCategory === "pricepremium" && <DataPricePremiums />}
        {selectedCategory === "demanddatabase" && <DataDemandDatabase />}
        {selectedCategory === "supply" && <DataSupply />}
        {selectedCategory === "country" && <DataCountry />}
        {selectedCategory === "smr" && <DataSMR />}
        {selectedCategory === "reactor" && <DataReactor />}
        {selectedCategory === "miscelaneous" && <DataMiscelaneous />}
        {selectedCategory === "uraniumlibrary" && <DataUraniumLibrary />}
      </div>

      <Footer />
    </div>
  );
};

export default Data;
