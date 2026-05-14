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
import PageHeading from "../components/PageHeading";
import SkipNavigation from "../components/SkipNavigation";
import { SITE_URL } from "../api/uraniumAPI";
import { investmentsSEO } from "../config/seoConfig";
import UraniumAssets from "../components/UraniumAssets";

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
    { id: "performers", label: "Market Leaders" },
    { id: "investment", label: "Stock Intelligence" },
    // { id: "uraniumTrackerIndexes", label: "UTracker Indexes" },
    { id: "insiderTransactions", label: "Insider Moves" },
    { id: "etf", label: "Elite ETF Holdings" },
    { id: "uraniumAssets", label: "Uranium Assets" },

    // { id: "sput", label: "SPUT Tracker" }, // Hidden from navbar
  ];

  // Enhanced tab information with psychological triggers for better SEO
  const tabInfo = {
    performers: {
      title: "Uranium Market Leaders & Elite Performers",
      description:
        "Discover top-performing uranium stocks, market leaders, and exclusive investment opportunities that smart money follows",
    },
    investment: {
      title: "Professional Uranium Stock Intelligence",
      description:
        "Advanced screening tools with insider-level filtering and analysis capabilities for serious uranium investors",
    },
    insiderTransactions: {
      title: "Uranium Insider Trading Intelligence",
      description:
        "Track exclusive insider trading activity and smart money moves in uranium companies across US, Canada, and Australia",
    },
    etf: {
      title: "Elite Uranium ETF Holdings & Trust Analysis",
      description:
        "Professional-grade analysis of uranium ETFs, trust holdings, and fund performance data trusted by institutions",
    },
    uraniumAssets: {
      title: "Elite Uranium ETF Holdings & Trust Analysis",
      description:
        "Professional-grade analysis of uranium ETFs, trust holdings, and fund performance data trusted by institutions",
    },
    sput: {
      title: "SPUT Tracker - Professional Analysis",
      description:
        "Advanced Sprott Physical Uranium Trust tracking and analysis tools for serious uranium investors",
    },
  };

  const currentTab = tabInfo[activeTab] || tabInfo.performers;

  // Update URL when tab changes
  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    navigate(`/investments?tab=${tabId}`, { replace: true });
  };

  // Enhanced structured data for investments page
  const investmentsStructuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/investments#webpage`,
        url: `${SITE_URL}/investments`,
        name: "Uranium Investments | Stock Analysis & Investment Tools",
        description:
          "Comprehensive uranium investment tools including stock screener, ETF analysis, insider transactions, and market snapshots for nuclear energy investments.",
        isPartOf: {
          "@id": `${SITE_URL}/#website`,
        },
        about: {
          "@type": "Thing",
          name: "Uranium Investment Tools",
          description:
            "Investment analysis tools for uranium stocks, ETFs, and nuclear energy sector",
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${SITE_URL}/assets/investments-hero-image.jpg`,
          width: 1200,
          height: 630,
        },
        datePublished: "2023-01-01T00:00:00+00:00",
        dateModified: new Date().toISOString(),
        inLanguage: "en-US",
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: SITE_URL,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Investments",
              item: `${SITE_URL}/investments`,
            },
            {
              "@type": "ListItem",
              position: 3,
              name: currentTab.title,
              item: `${SITE_URL}/investments?tab=${activeTab}`,
            },
          ],
        },
      },
      {
        "@type": "FinancialProduct",
        "@id": `${SITE_URL}/investments#financial-product`,
        name: "Uranium Investment Platform",
        description:
          "Comprehensive platform for uranium stock analysis, ETF tracking, and nuclear energy investment research",
        url: `${SITE_URL}/investments`,
        provider: {
          "@id": `${SITE_URL}/#organization`,
        },
        category: "Investment Analysis Tools",
        feesAndCommissionsSpecification: "Free access to basic tools and data",
        interestRate: {
          "@type": "QuantitativeValue",
          value: 0,
          unitText: "Percent",
        },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/investments#software`,
        name: "Uranium Stock Screener",
        description:
          "Advanced stock screening tool for uranium and nuclear energy investments",
        url: `${SITE_URL}/investments?tab=investment`,
        applicationCategory: "FinanceApplication",
        operatingSystem: "Web Browser",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        featureList: [
          "Stock filtering and screening",
          "Performance analysis",
          "Market cap sorting",
          "Volume analysis",
          "Price tracking",
        ],
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Uranium Tracker",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/assets/logo.png`,
          width: 200,
          height: 60,
        },
      },
    ],
  };

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  return (
    <div>
      <SkipNavigation />

      <SEO
        title={investmentsSEO.title}
        description={investmentsSEO.description}
        keywords={investmentsSEO.keywords}
        path={investmentsSEO.path}
        h1={investmentsSEO.h1}
        contentType={investmentsSEO.contentType}
        structuredData={investmentsStructuredData}
        ogImage={`${SITE_URL}/assets/og-investments-image.jpg`}
        twitterImage={`${SITE_URL}/assets/twitter-investments-image.jpg`}
      />

      <nav id="navigation" role="navigation" aria-label="Main navigation">
        <Navbar />
      </nav>

      <header
        role="banner"
        aria-label="Live uranium market data and investment overview"
      >
        <UraniumLiveSpotPrice />
        <InvestmentsHero />
      </header>

      <main role="main" id="main-content">
        <div className="w-full mx-auto px-2 md:px-20">
          <PageHeading text={investmentsSEO.h1} visuallyHidden={true} />
          <div className="sr-only">
            <p>
              Professional-grade uranium investment platform with{" "}
              {currentTab.description.toLowerCase()}
            </p>
          </div>

          <nav role="navigation" aria-label="Investment tools navigation">
            <InvestmentTabs
              activeTab={activeTab}
              setActiveTab={handleTabChange}
              tabs={tabs}
            />
          </nav>

          <div className="w-full overflow-y-auto mt-6">
            {activeTab === "performers" && (
              <section
                className="mb-28"
                aria-labelledby="performers-heading"
                role="region"
              >
                <header className="sr-only">
                  <h2 id="performers-heading">
                    Uranium Investment Snapshot and Top Performers
                  </h2>
                </header>
                <InvestmentsMostFollowed />
              </section>
            )}

            {activeTab === "investment" && (
              <section
                className="mb-40"
                aria-labelledby="stock-screener-heading"
                role="region"
              >
                <header className="sr-only">
                  <h2 id="stock-screener-heading">
                    Uranium Stocks Screener and Analysis Tool
                  </h2>
                </header>
                <InvestmentsStocksList />
              </section>
            )}

            {activeTab === "insiderTransactions" && (
              <section
                aria-labelledby="insider-transactions-heading"
                role="region"
              >
                <header className="sr-only">
                  <h2 id="insider-transactions-heading">
                    Uranium Company Insider Transactions
                  </h2>
                </header>
                <nav
                  role="navigation"
                  aria-label="Insider transactions by region"
                >
                  <InsiderTransactionsNav />
                </nav>
                <div className="mt-8">
                  <section
                    id="us-transactions"
                    aria-labelledby="us-transactions-heading"
                  >
                    <header className="sr-only">
                      <h3 id="us-transactions-heading">
                        US Insider Transactions
                      </h3>
                    </header>
                    <InvestmentsInsiderTransaction2 />
                  </section>

                  <section
                    id="canada-transactions"
                    aria-labelledby="canada-transactions-heading"
                  >
                    <header className="sr-only">
                      <h3 id="canada-transactions-heading">
                        Canada Insider Transactions
                      </h3>
                    </header>
                    <InvestmentsCanadaInsiderTransactions />
                  </section>

                  <section
                    id="aus-transactions"
                    aria-labelledby="aus-transactions-heading"
                  >
                    <header className="sr-only">
                      <h3 id="aus-transactions-heading">
                        Australia Insider Transactions
                      </h3>
                    </header>
                    <InvestmentsAusInsiderTransactions />
                  </section>
                </div>
              </section>
            )}

            {activeTab === "etf" && (
              <section
                className="mb-20"
                aria-labelledby="etf-holdings-heading"
                role="region"
              >
                <header className="sr-only">
                  <h2 id="etf-holdings-heading">
                    Uranium ETF Holdings and Trust Analysis
                  </h2>
                </header>

                <section aria-labelledby="etf-tickers-heading">
                  <InvestmentsETFIntradayReturnTickers />
                </section>

                <section className="mt-14" aria-labelledby="etf-charts-heading">
                  <ETFEmbeddedChart />
                </section>

                <section
                  className="mt-10"
                  aria-labelledby="etf-detailed-charts-heading"
                >
                  <Data4ETFChart />
                </section>
              </section>
            )}

            {activeTab === "sput" && (
              <section
                className="mb-40"
                aria-labelledby="sput-tracker-heading"
                role="region"
              >
                <header className="sr-only">
                  <h2 id="sput-tracker-heading">
                    Sprott Physical Uranium Trust (SPUT) Tracker
                  </h2>
                </header>
                <SputTracker />
              </section>
            )}

            {activeTab === "uraniumAssets" && (
              <section
                className="mb-28"
                aria-labelledby="uranium assets"
                role="region"
              >
                <header className="sr-only">
                  <h2 id="uraniumAssets-heading" className="text-black">
                    Uranium Assets Database
                  </h2>
                </header>
                <UraniumAssets />
              </section>
            )}
          </div>
        </div>
      </main>

      {/* Investment Disclaimer Section */}
      <section
        className="bg-gray-50 border-t border-gray-200 py-8 px-4 md:px-20"
        role="complementary"
        aria-labelledby="investment-disclaimer-heading"
      >
        <div className="max-w-4xl mx-auto">
          <header className="mb-4">
            <h2
              id="investment-disclaimer-heading"
              className="text-lg font-semibold text-gray-800 mb-3"
            >
              Investment Disclaimer
            </h2>
          </header>

          <div className="text-sm text-gray-600 space-y-3">
            <p>
              This information is for educational purposes only and does not
              constitute financial advice. Uranium investments carry significant
              risks. Always conduct your own research and consult with a
              qualified financial advisor.
            </p>

            <p className="font-medium text-gray-700">
              Uranium Tracker - Investment research and market intelligence
            </p>
          </div>
        </div>
      </section>

      <footer role="contentinfo" aria-label="Site footer">
        <Footer />
      </footer>
    </div>
  );
};

export default Investments;
