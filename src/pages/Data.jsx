import { useState, useEffect, useContext } from "react";
import { useLocation } from "react-router-dom";
import DataNavbar from "../components/DataNavbar";
import Navbar from "../components/Navbar";
import DataHero from "../components/DataHero";
import DataPricePremiums from "../components/DataPricePremiums";
import Loader from "../components/Loader";
import Footer from "../components/Footer";
import DataDemandDatabase from "../components/DataDemandDatabase";
import DataMiscelaneous from "../components/DataMiscelaneous";
import DataETF from "../components/DataETF";
import { DataContext } from "../context/DataContext";
import DataSupply from "../components/DataSupply";
import DataSMR from "../components/DataSMR";
import DataCountry from "../components/DataCountry";
import UraniumLiveSpotPrice from "../components/UraniumLiveSpotPrice";
import DataUraniumLibrary from "../components/DataUraniumLibrary";
import DataReactor from "../components/DataReactor";

const Data = () => {
  const [selectedCategory, setSelectedCategory] = useState("pricepremium");
  const {
    pricesData,
    bullMarketData,
    swuData,
    pjmData,
    nuclearElectricityData,
    reactorNuclearData,
    reactorOperableData,
    electricityDemandData,
    nationsCommittingData,
    globalPolicyData,
    aiDataCenterData,
    nucleaReactorData,
    etfChartData,
    spotPriceData,
    loading,
    error,
  } = useContext(DataContext);

  const location = useLocation();

  useEffect(() => {
    const currentTab = location.hash.replace("#", "") || "pricepremium";
    setSelectedCategory(currentTab);
  }, [location.hash]);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  return (
    <div>
      <Navbar />
      <UraniumLiveSpotPrice />
      <DataHero />
      <DataNavbar onSelectCategory={setSelectedCategory} />

      <div className="md:pb-28 md:pt-7 grid gap-y-8">
        {/* Render components based on the selected category */}
        {selectedCategory === "pricepremium" && (
          <DataPricePremiums
            spotPriceData={spotPriceData}
            pricesData={pricesData}
            bullMarketData={bullMarketData}
            swuData={swuData}
            pjmData={pjmData}
            nuclearElectricityData={nuclearElectricityData}
          />
        )}

        {selectedCategory === "demanddatabase" && (
          <DataDemandDatabase
            reactorNuclearData={reactorNuclearData}
            reactorOperableData={reactorOperableData}
            electricityDemandData={electricityDemandData}
            nationsCommittingData={nationsCommittingData}
            globalPolicyData={globalPolicyData}
            aiDataCenterData={aiDataCenterData}
            nucleaReactorData={nucleaReactorData}
          />
        )}

        {selectedCategory === "supply" && <DataSupply />}
        {selectedCategory === "country" && <DataCountry />}
        {selectedCategory === "smr" && <DataSMR />}
        {selectedCategory === "reactor" && <DataReactor />}
        {selectedCategory === "etf" && <DataETF etfChartData={etfChartData} />}
        {selectedCategory === "miscelaneous" && (
          <DataMiscelaneous nationsCommittingData={nationsCommittingData} />
        )}
        {selectedCategory === "uraniumlibrary" && <DataUraniumLibrary />}
      </div>

      <Footer />
    </div>
  );
};

export default Data;
