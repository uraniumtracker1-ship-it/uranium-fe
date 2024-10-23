import Navbar from "../components/Navbar";
import InvestmentsMostFollowed from "../components/InvestmentsMostFollowed";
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
// import InvestmentsETFPerformanceTable from "../components/InvestmentsETFPerformanceTable";
import { FaArrowRight } from "react-icons/fa6";
import TableETF from "../components/TableETF";
import InvestmentsMostFollowedStockTable from "../components/InvestmentsMostFollowedStockTable";
import UtrackerIndexesChart from "../components/UtrackerIndexesChart";
const Investments = () => {
  const { mostFollowedSrocksdata, loading, error } =
    useContext(InvestmentContext);

  const { etfChartData } = useContext(DataContext);

  const [activeTab, setActiveTab] = useState("performers");

  const tabs = [
    { id: "performers", label: "PERFORMERS" },
    { id: "investment", label: "INVESTMENT STOCKS" },
    { id: "uraniumTrackerIndexes", label: "URANIUM TRACKER INDEXES" },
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
      <div className="w-full mx-auto px-2 md:px-20">
        {/* Tabs Navigation */}
        <InvestmentTabs
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          tabs={tabs}
        />

        {/* Content below tabs */}
        <div className="w-full overflow-y-auto mt-6">
          {activeTab === "performers" && (
            <div className="mb-28">
              {/* <InvestmentsMostFollowed stocksData={mostFollowedSrocksdata} /> */}

              {/* <InvestmentsMostFollowedStockTable stocksData={mostFollowedSrocksdata}/> */}
              <InvestmentsMostFollowed stocksData={mostFollowedSrocksdata} />
            </div>
          )}

          {activeTab === "investment" && (
            <div className="mb-40">
              <InvestmentsStocksList />
            </div>
          )}
          {activeTab === "uraniumTrackerIndexes" && (
            <div className="mb-40">
              <div className="mb-20">
                <UtrackerIndexesChart />
              </div>

              <TableETF />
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

              {/* sput btn  */}
              <a
                href="/investments/sput-tracker"
                className="mt-10 bg-lime1 text-black1 w-fit px-4 py-2 text-[13.9px] rounded-full font-semibold flex gap-x-2 items-center hover:bg-lime2 transition-all duration-200"
              >
                SPUT Tracker{" "}
                <span className="mt-[1.3px] text-[14px] font-normal text-black1/90">
                  <FaArrowRight />
                </span>
              </a>

              {/* <InvestmentsETFPerformanceTable /> */}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Investments;
