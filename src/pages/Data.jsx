import DataNavbar from "../components/DataNavbar";
import Navbar from "../components/Navbar";
import DataHero from "../components/DataHero";
import DataPricePremiums from "../components/DataPricePremiums";
import { useContext } from "react";
import { DataContext } from "../context/DataContext";
import Loader from "../components/Loader";
import Footer from "../components/Footer";
import DataDemandDatabase from "../components/DataDemandDatabase";
import DataMiscelaneous from "../components/DataMiscelaneous";
import DataETF from "../components/DataETF";

const Data = () => {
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
      <DataNavbar />

      <div className="py-16 px-1 md:px-20 md:pb-28 md:pt-7">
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

        <DataETF etfData={etfData} />

        <DataMiscelaneous nationsCommittingData={nationsCommittingData} />
      </div>

      <Footer />
    </div>
  );
};

export default Data;
