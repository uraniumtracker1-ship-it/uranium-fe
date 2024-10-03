import Navbar from "../components/Navbar";
import InvestmentsTopPerformers from "../components/InvestmentsTopPerformers";
import InvestmentUraniumTable from "../components/InvestmentsUraniumTable";
import InvestmentsStocksList from "../components/InvestmentsStocksList";
import Footer from "../components/Footer";
import Loader from "../components/Loader";
import { InvestmentContext } from "../context/InvestmentContext";
import { useContext, useState } from "react";
import InvestmentsETFTable from "../components/InvestmentsETFTable";
import InvestmentTabs from "../components/InvestmentsTabs";
import InvestmentsInsiderTransaction from "../components/InvestmentsInsiderTransaction";

const Investments = () => {
  const {
    data,
    uraniumStocksTable,
    stocksInvestmentsTable,
    insiderTransactionsData,
    loading,
    error,
  } = useContext(InvestmentContext);
  const [activeTab, setActiveTab] = useState("all");

  const tabs = [
    { id: "all", label: "ALL" },
    { id: "performers", label: "TOP PERFORMERS" },
    { id: "insiderTransactions", label: "INSIDER TRANSACTIONS" },
    { id: "investment", label: "INVESTMENT STOCKS" },
    { id: "uranium", label: "URANIUM STOCKS" },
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
          {activeTab === "all" && (
            <>
              <InvestmentsTopPerformers stocksData={data} />
              <InvestmentsInsiderTransaction
                insiderTransactionsData={insiderTransactionsData}
              />
              <InvestmentsStocksList
                stocksInvestmentsTable={stocksInvestmentsTable}
              />
              <InvestmentUraniumTable
                uraniumStocksTableData={uraniumStocksTable}
              />
              <InvestmentsETFTable />
            </>
          )}
          {activeTab === "performers" && (
            <InvestmentsTopPerformers stocksData={data} />
          )}
          {activeTab === "insiderTransactions" && (
            <InvestmentsInsiderTransaction
              insiderTransactionsData={insiderTransactionsData}
            />
          )}
          {activeTab === "investment" && (
            <InvestmentsStocksList
              stocksInvestmentsTable={stocksInvestmentsTable}
            />
          )}
          {activeTab === "uranium" && (
            <InvestmentUraniumTable
              uraniumStocksTableData={uraniumStocksTable}
            />
          )}
          {activeTab === "etf" && <InvestmentsETFTable />}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Investments;
