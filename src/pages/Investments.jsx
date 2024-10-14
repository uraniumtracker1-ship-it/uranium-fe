import Navbar from "../components/Navbar";
import InvestmentsTopPerformers from "../components/InvestmentsTopPerformers";
import InvestmentsTopLosers from "../components/InvesmentsTopLosers";
import InvestmentsMostFollowed from "../components/InvestmentsMostFollowed";
// import InvestmentUraniumTable from "../components/InvestmentsUraniumTable";
import InvestmentsStocksList from "../components/InvestmentsStocksList";
import Footer from "../components/Footer";
import Loader from "../components/Loader";
import { InvestmentContext } from "../context/InvestmentContext";
import { useContext, useState } from "react";
import InvestmentsETFTable from "../components/InvestmentsETFTable";
import InvestmentTabs from "../components/InvestmentsTabs";
import InvestmentsInsiderTransaction from "../components/InvestmentsInsiderTransaction";
import { DataContext } from "../context/DataContext";
import Data4ETFChart from "../components/Data4ETFChart";
import ETFCombineChart from "../components/ETFCombineChart";
import InvestmentsInsiderTransaction2 from "../components/InvestmentsInsiderTransaction2";
import PerformanceTableSPUT from "../components/PerformanceTableSPUT";
import PerformanceTableYCPT from "../components/PerformanceTableYCPT";

const Investments = () => {
  const {
    data,
    // uraniumStocksTable,
    stocksInvestmentsTable,
    insiderTransactionsData,
    insiderTransactions2Data,
    mostFollowedSrocksdata,
    loading,
    error,
  } = useContext(InvestmentContext);

  const { etfChartData, etfData } = useContext(DataContext);

  console.log(etfData);

  const [activeTab, setActiveTab] = useState("performers");

  const tabs = [
    { id: "performers", label: "PERFORMERS" },
    // { id: "topPerformers", label: "TOP PERFORMERS" },
    // { id: "topLosers", label: "TOP LOSERS" },
    // { id: "mostFollowed", label: "MOST FOLLOWED" },
    { id: "investment", label: "INVESTMENT STOCKS" },
    { id: "insiderTransactions", label: "INSIDER TRANSACTIONS" },
    // { id: "uranium", label: "URANIUM STOCKS" },
    { id: "etf", label: "ETF/TRUST HOLDINGS" },
    // { id: "sputTracker", label: "SPUT TRACKER" },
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
          {/* {activeTab === "all" && (
            <>
              <InvestmentsTopPerformers stocksData={data} />
              <PerformanceTable />
              <div className="mt-9">
                <InvestmentsTopLosers stocksData={data} />
              </div>
              <InvestmentsMostFollowed stocksData={data} />
              <InvestmentsStocksList
                stocksInvestmentsTable={stocksInvestmentsTable}
              />
              <InvestmentsInsiderTransaction
                insiderTransactionsData={insiderTransactionsData}
              />

              <ETFCombineChart data={etfChartData} />
              <Data4ETFChart data={etfData} />
            </>
          )} */}
          {activeTab === "performers" && (
            <div className="mb-40">
              {/* <InvestmentsTopPerformers stocksData={data} /> */}
              {/* <InvestmentsTopLosers stocksData={data} /> */}
              <InvestmentsMostFollowed stocksData={mostFollowedSrocksdata} />
            </div>
          )}
          {/* {activeTab === "topLosers" && (
            <InvestmentsTopLosers stocksData={data} />
          )} */}
          {/* {activeTab === "mostFollowed" && (
            <InvestmentsMostFollowed stocksData={data} />
          )} */}
          {activeTab === "investment" && (
            <div className="mb-40">
              <InvestmentsStocksList
                stocksInvestmentsTable={stocksInvestmentsTable}
              />
            </div>
          )}

          {activeTab === "insiderTransactions" && (
            <div className="mb-40">
              {/* <InvestmentsInsiderTransaction
                insiderTransactionsData={insiderTransactionsData}
              /> */}

              <InvestmentsInsiderTransaction2
                insiderTransactionsData={insiderTransactions2Data}
                insiderTransactions2Data={insiderTransactionsData}
              />
            </div>
          )}

          {/* {activeTab === "uranium" && (
            <InvestmentUraniumTable
              uraniumStocksTableData={uraniumStocksTable}
            />
          )} */}
          {/* {activeTab === "etf" && <InvestmentsETFTable />} */}
          {activeTab === "etf" && (
            <div className="mb-20">
              <ETFCombineChart data={etfChartData} />

              <div className="bg-zinc-800/20 mt-24 p-1 md:p-5">
                <Data4ETFChart data={etfData} />
              </div>
              {/* <InvestmentsETFTable /> */}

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
