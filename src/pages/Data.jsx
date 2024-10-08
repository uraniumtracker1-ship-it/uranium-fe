import { useState, useContext } from "react";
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
    etfData,
    etfChartData,
    spotPriceData,
    loading,
    error,
  } = useContext(DataContext); // Changed homeData to data

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  return (
    <div>
      <Navbar />
      <DataHero />
      <DataNavbar onSelectCategory={setSelectedCategory} />

      <div className=" md:pb-28 md:pt-7 grid gap-y-8">
        {/* Render components based on the selected category */}
        {/* {selectedCategory === "all" ? (
          <>
            <DataPricePremiums
              pricesData={pricesData}
              bullMarketData={bullMarketData}
              swuData={swuData}
              pjmData={pjmData}
              nuclearElectricityData={nuclearElectricityData}
            />
            <DataDemandDatabase
              reactorNuclearData={reactorNuclearData}
              reactorOperableData={reactorOperableData}
              electricityDemandData={electricityDemandData}
              nationsCommittingData={nationsCommittingData}
              globalPolicyData={globalPolicyData}
              aiDataCenterData={aiDataCenterData}
              nucleaReactorData={nucleaReactorData}
            />
            <DataSupply />

            <DataETF etfData={etfData} etfChartData={etfChartData} />
            <DataMiscelaneous nationsCommittingData={nationsCommittingData} />
          </>
        ) : null} */}

        {selectedCategory === "pricepremium" ? (
          <DataPricePremiums
            spotPriceData={spotPriceData}
            pricesData={pricesData}
            bullMarketData={bullMarketData}
            swuData={swuData}
            pjmData={pjmData}
            nuclearElectricityData={nuclearElectricityData}
          />
        ) : null}

        {selectedCategory === "demanddatabase" ? (
          <DataDemandDatabase
            reactorNuclearData={reactorNuclearData}
            reactorOperableData={reactorOperableData}
            electricityDemandData={electricityDemandData}
            nationsCommittingData={nationsCommittingData}
            globalPolicyData={globalPolicyData}
            aiDataCenterData={aiDataCenterData}
            nucleaReactorData={nucleaReactorData}
          />
        ) : null}

        {selectedCategory === "supply" ? <DataSupply /> : null}

        {selectedCategory === "etf" ? (
          <DataETF etfData={etfData} etfChartData={etfChartData} />
        ) : null}

        {selectedCategory === "miscelaneous" ? (
          <DataMiscelaneous nationsCommittingData={nationsCommittingData} />
        ) : null}
      </div>

      <Footer />
    </div>
  );
};

export default Data;
