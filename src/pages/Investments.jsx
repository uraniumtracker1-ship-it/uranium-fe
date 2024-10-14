import Navbar from "../components/Navbar";
import InvestmentsMostFollowed from "../components/InvestmentsMostFollowed";
// import InvestmentUraniumTable from "../components/InvestmentsUraniumTable";
import InvestmentsStocksList from "../components/InvestmentsStocksList";
import Footer from "../components/Footer";
import Loader from "../components/Loader";
import { InvestmentContext } from "../context/InvestmentContext";
import { useContext, useState } from "react";
import InvestmentTabs from "../components/InvestmentsTabs";
import { DataContext } from "../context/DataContext";
import Data4ETFChart from "../components/Data4ETFChart";
import ETFCombineChart from "../components/ETFCombineChart";
import InvestmentsInsiderTransaction2 from "../components/InvestmentsInsiderTransaction2";
import PerformanceTableSPUT from "../components/PerformanceTableSPUT";
import PerformanceTableYCPT from "../components/PerformanceTableYCPT";

const Investments = () => {
  const { mostFollowedSrocksdata, loading, error } =
    useContext(InvestmentContext);

  const { etfChartData } = useContext(DataContext);

  // console.log(etfData);

  const [activeTab, setActiveTab] = useState("performers");

  const tabs = [
    { id: "performers", label: "PERFORMERS" },
    { id: "investment", label: "INVESTMENT STOCKS" },
    { id: "insiderTransactions", label: "INSIDER TRANSACTIONS" },
    { id: "etf", label: "ETF/TRUST HOLDINGS" },
  ];

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  return (
    <div>
      <Navbar />
      <div className="w-full mx-auto px-6 md:px-20">
        {/* Tabs Navigation */}
        <InvestmentTabs
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          tabs={tabs}
        />

        {/* Content below tabs */}
        <div className="w-full overflow-y-auto mt-6">
          {activeTab === "performers" && (
            <div className="mb-40">
              <InvestmentsMostFollowed stocksData={mostFollowedSrocksdata} />
            </div>
          )}

          {activeTab === "investment" && (
            <div className="mb-40">
              <InvestmentsStocksList />
            </div>
          )}

          {activeTab === "insiderTransactions" && (
            <div className="mb-40">
              <InvestmentsInsiderTransaction2 />
            </div>
          )}

          {activeTab === "etf" && (
            <div className="mb-20">
              <ETFCombineChart data={etfChartData} />

              <div className="bg-zinc-800/20 mt-24 p-1 md:p-5">
                <Data4ETFChart />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <PerformanceTableSPUT />
                <PerformanceTableYCPT />
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Investments;
