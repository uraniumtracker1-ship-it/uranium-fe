import { useContext, useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import InvestmentsMostFollowed from "../components/InvestmentsMostFollowed";
import InvestmentsStocksList from "../components/InvestmentsStocksList";
import Footer from "../components/Footer";
import Loader from "../components/Loader";
import { InvestmentContext } from "../context/InvestmentContext";
import InvestmentTabs from "../components/InvestmentsTabs";
import Data4ETFChart from "../components/Data4ETFChart";
import InvestmentsInsiderTransaction2 from "../components/InvestmentsInsiderTransaction2";
import TableETF from "../components/TableETF";
import UtrackerIndexesChart from "../components/UtrackerIndexesChart";
import InvestmentsHero from "../components/InvestmentsHero";
import SputTracker from "./investments_subpage/SputTracker";
import ETFEmbeddedChart from "../components/ETFEmbeddedChart";
import InvestmentsAusInsiderTransactions from "../components/InvestmentsAusInsiderTransactions";
import UraniumLiveSpotPrice from "../components/UraniumLiveSpotPrice";
import InvestmentsCanadaInsiderTransactions from "../components/InvestmentsCanadaInsiderTransactions";
import InvestmentsETFIntradayReturnTickers from "../components/InvestmentsETFIntradayReturnTickers";
import InsiderTransactionsNav from "../components/InsiderTransactionsNav";
import SEO from "../components/SEO";

const Investments = () => {
  const { loading, error } = useContext(InvestmentContext);
  const location = useLocation();
  const navigate = useNavigate();

  // Get tab from URL search params
  const searchParams = new URLSearchParams(location.search);
  const tabFromUrl = searchParams.get("tab");

  // Initialize activeTab from URL or default to "performers"
  const [activeTab, setActiveTab] = useState(tabFromUrl || "performers");

  // Update activeTab when URL changes
  useEffect(() => {
    if (tabFromUrl) {
      setActiveTab(tabFromUrl);
    }
  }, [tabFromUrl]);

  const tabs = [
    { id: "performers", label: "Snapshot" },
    { id: "investment", label: "Stocks Screener" },
    // { id: "uraniumTrackerIndexes", label: "UTracker Indexes" },
    { id: "insiderTransactions", label: "Insider Transactions" },
    { id: "etf", label: "ETF/Trust Holdings" },
    { id: "sput", label: "SPUT Tracker" },
  ];

  // Update URL when tab changes
  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    navigate(`/investments?tab=${tabId}`, { replace: true });
  };

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  return (
    <div>
      <SEO
        title="Uranium Investments | Stay ahead with real-time uranium news, price And analysis"
        description="Get the stock updates, and investment tools on Uranium Tracker. Stay ahead with expert insights."
        keywords="Uranium investment, Uranium stocks, snapshots,Most followed stocks,ETF,holdings,Stock screener,Transactions, Uranium investment"
        url="https://uranium-light.netlify.app/investments"
      />
      <Navbar />
      <UraniumLiveSpotPrice />
      <InvestmentsHero />
      <div className="w-full mx-auto px-2 md:px-20">
        <InvestmentTabs
          activeTab={activeTab}
          setActiveTab={handleTabChange}
          tabs={tabs}
        />

        <div className="w-full overflow-y-auto mt-6">
          {activeTab === "performers" && (
            <div className="mb-28">
              <InvestmentsMostFollowed />
            </div>
          )}

          {activeTab === "investment" && (
            <div className="mb-40">
              <InvestmentsStocksList />
            </div>
          )}

          {/* {activeTab === "uraniumTrackerIndexes" && (
            <div className="mb-40">
              <div className="mb-20">
                <UtrackerIndexesChart />
              </div>
              <TableETF />
            </div>
          )} */}

          {activeTab === "insiderTransactions" && (
            <div>
              <InsiderTransactionsNav />
              <div className="mt-8">
                {" "}
                {/* Add top margin for spacing */}
                <div id="us-transactions">
                  <InvestmentsInsiderTransaction2 />
                </div>
                <div id="canada-transactions">
                  <InvestmentsCanadaInsiderTransactions />
                </div>
                <div id="aus-transactions">
                  <InvestmentsAusInsiderTransactions />
                </div>
              </div>
            </div>
          )}

          {activeTab === "etf" && (
            <div className="mb-20">
              <InvestmentsETFIntradayReturnTickers />
              <div className="mt-14">
                <ETFEmbeddedChart />
              </div>

              <div className=" mt-10 ">
                <Data4ETFChart />
              </div>
            </div>
          )}

          {activeTab === "sput" && (
            <div className="mb-40">
              <SputTracker />
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Investments;
