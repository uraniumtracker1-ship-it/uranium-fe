import Navbar from "../components/Navbar";
import InvestmentsTopPerformers from "../components/InvestmentsTopPerformers";
// import InvestmentsAtomicPortfolio from "../components/InvestmentsAtomicPortfolio";
import InvestmentUraniumTable from "../components/InvestmentsUraniumTable";
import InvestmentsStocksList from "../components/InvestmentsStocksList";
import Footer from "../components/Footer";
import Loader from "../components/Loader";
import { InvestmentContext } from "../context/InvestmentContext";
import { useContext, useState } from "react";
// import TableETF from "../components/TableETF";
import DataETF from "../components/DataETF";

const Investments = () => {
  const { data, uraniumStocksTable, stocksInvestmentsTable, loading, error } =
    useContext(InvestmentContext);
  const [activeTab, setActiveTab] = useState("all"); // Set "all" as the initial tab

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
        <div className="flex flex-col md:flex-row justify-start gap-x-3 py-8 border-white/10 flex-wrap items-center text-[13.9px] font-light uppercase mb-6 rounded-md mt-24">
          {[
            {
              id: "all",
              label: "ALL",
            },
            {
              id: "performers",
              label: "TOP PERFORMERS",
            },
            {
              id: "investment",
              label: "INVESTMENT STOCKS",
            },
            {
              id: "uranium",
              label: "URANIUM STOCKS",
            },
            {
              id: "etf",
              label: "ETF/TRUST HOLDINGS",
            },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`border border-white/45 rounded-full px-5 py-2 text-[13.4px] lato w-full md:w-auto flex-grow md:flex-grow-0 text-center ${
                activeTab === tab.id
                  ? "bg-lime2 text-black1 font-semibold"
                  : "text-white/90 hover:bg-zinc-800/50 "
              } flex items-center justify-center text-sm transition-all mb-3 md:mb-0`}
            >
              <span
                className={`${
                  activeTab === tab.id ? "text-black1 " : ""
                } frank text-[13.4px}`}
              >
                {tab.label}
              </span>
            </button>
          ))}
        </div>

        {/* Content below tabs */}
        <div className="w-full overflow-y-auto mt-6">
          {/* Render all components when "all" is selected */}
          {activeTab === "all" && (
            <>
              <InvestmentsTopPerformers stocksData={data} />
              <InvestmentsStocksList
                stocksInvestmentsTable={stocksInvestmentsTable}
              />
              <InvestmentUraniumTable
                uraniumStocksTableData={uraniumStocksTable}
              />
              <DataETF />
            </>
          )}
          {activeTab === "performers" && (
            <InvestmentsTopPerformers stocksData={data} />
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
          {activeTab === "etf" && <DataETF />}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Investments;
