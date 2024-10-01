import Navbar from "../components/Navbar";
import InvestmentsTopPerformers from "../components/InvestmentsTopPerformers";
import InvestmentsAtomicPortfolio from "../components/InvestmentsAtomicPortfolio";
import InvestmentUraniumTable from "../components/InvestmentsUraniumTable";
import InvestmentsStocksList from "../components/InvestmentsStocksList";
import Footer from "../components/Footer";
import Loader from "../components/Loader";
import { InvestmentContext } from "../context/InvestmentContext";
import { useContext, useState } from "react";

const Investments = () => {
  const { data, stocksInvestmentsTable, loading, error } =
    useContext(InvestmentContext);
  const [activeTab, setActiveTab] = useState("performers");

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
        <div className="flex flex-col md:flex-row justify-around bg-zinc-800/30 mb-6 rounded-md mt-24">
          {[
            {
              id: "performers",
              label: "Top Performers",
              icon: "ri-bar-chart-fill",
            },
            {
              id: "portfolio",
              label: "Atomic Portfolio",
              icon: "ri-pie-chart-line",
            },
            {
              id: "investment",
              label: "Investment Stocks",
              icon: "ri-money-dollar-circle-line",
            },
            {
              id: "uranium",
              label: "Uranium Stocks",
              icon: "ri-funds-line",
            },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`${
                activeTab === tab.id
                  ? "bg-lime1 text-black1"
                  : "hover:bg-lime2 hover:text-black1"
              } flex-grow md:flex-grow-0 py-4 px-4 text-white flex items-center justify-center text-sm transition-all group`}
            >
              <i
                className={`${
                  activeTab === tab.id
                    ? "text-black1"
                    : "text-lime1 group-hover:text-black1"
                } ${tab.icon} text-[18px] mr-2`}
              ></i>
              <span
                className={`${
                  activeTab === tab.id
                    ? "text-black1"
                    : "group-hover:text-black1"
                } frank`}
              >
                {tab.label}
              </span>
            </button>
          ))}
        </div>

        {/* Content below tabs */}
        <div className="w-full overflow-y-auto mt-6">
          {activeTab === "performers" && (
            <InvestmentsTopPerformers stocksData={data} />
          )}
          {activeTab === "portfolio" && (
            <InvestmentsAtomicPortfolio stocksData={data} />
          )}
          {activeTab === "investment" && (
            <InvestmentsStocksList
              stocksInvestmentsTable={stocksInvestmentsTable}
            />
          )}
          {activeTab === "uranium" && (
            <InvestmentUraniumTable stocksData={data} />
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Investments;
