import SEO from "../components/SEO";
import Navbar from "../components/Navbar";
import HomeLLatestUraniumNews from "../components/HomeLLatestUraniumNews";
import HomeLPressRelease from "../components/HomeLPressRelease";
import HomeLStockNews from "../components/HomeLStockNews";
import HomeLPopularTools from "../components/HomeLPopularTools";
import HomeLMoreInvestingTools from "../components/HomeLMoreInvestingTools";
import Footer from "../components/Footer";
import HomeLAdvertis from "../components/HomeLAdvertis";
import HomeLHero from "../components/HomeLHero";
import Marquee from "../components/Marquee";
import HomeLMostPopularIntradayReturn from "../components/HomeLMostPopularIntradayReturn";
import HomeLNorthAmericanIntradayReturn from "../components/HomeLNorthAmericanIntradayReturn";
import HomeLASXIntradayReturn from "../components/HomeLASXIntradayReturn";
import HomeLUraniumTrackerDashboard from "../components/HomeLUraniumTrackerDashboard";
import HomeLNewsCardCarousel from "../components/HomeLNewsCardCarousel";
import HomeLUraniumTrackerRecommends from "../components/HomeLUraniumTrackerRecommends";
import HomeLTableInsiderTransaction from "../components/HomeLTableInsiderTransaction";
import HomeLAdBSD1 from "../components/HomeLAdBSD1";
import HomeLMostActiveByDollarVolume from "../components/HomeLMostActiveByDollarVolume";
import HomeLMostPopular from "./HomeLMostPopular";
import HomeLUraniumSubstacks from "../components/HomeLUraniumSubstacks";
import HomeLAdBSD2 from "../components/HomeLAdBSD2";
import HomeLUraniumChart from "../components/HomeLUraniumChart";
import HomeLiveUraniumPrice from "../components/HomeLiveUraniumPrice";
import HomeLArticleCarousel from "../components/HomeLArticleCarousel";
import DownloadReport from "../components/DownloadReport";
import SkipNavigation from "../components/SkipNavigation";
import { SITE_URL } from "../api/uraniumAPI";

const HomeLight = () => {
  // Enhanced structured data for home page
  const homeStructuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        "url": SITE_URL,
        "name": "Uranium Tracker",
        "alternateName": "Uranium Market Analysis Platform",
        "description": "Real-time uranium market news, stock prices, and investment analysis platform",
        "publisher": {
          "@id": `${SITE_URL}/#organization`
        },
        "potentialAction": {
          "@type": "SearchAction",
          "target": {
            "@type": "EntryPoint",
            "urlTemplate": `${SITE_URL}/search?q={search_term_string}`
          },
          "query-input": "required name=search_term_string"
        },
        "inLanguage": "en-US"
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        "name": "Uranium Tracker",
        "alternateName": "Uranium Market Analysis Platform",
        "url": SITE_URL,
        "logo": {
          "@type": "ImageObject",
          "url": `${SITE_URL}/assets/logo.png`,
          "width": 200,
          "height": 60,
          "caption": "Uranium Tracker Logo"
        },
        "description": "Leading platform for uranium market analysis, real-time stock prices, and nuclear energy investment insights",
        "foundingDate": "2023",
        "sameAs": [
          "https://twitter.com/UraniumTracker",
          "https://linkedin.com/company/uranium-tracker"
        ],
        "contactPoint": {
          "@type": "ContactPoint",
          "contactType": "customer service",
          "availableLanguage": "English"
        }
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        "url": SITE_URL,
        "name": "Uranium Tracker | Real-time Uranium Market Analysis",
        "description": "Stay ahead with real-time uranium news, price analysis, and investment insights. Track uranium stocks, market trends, and nuclear energy developments.",
        "isPartOf": {
          "@id": `${SITE_URL}/#website`
        },
        "about": {
          "@type": "Thing",
          "name": "Uranium Market Analysis",
          "description": "Comprehensive uranium market data, stock analysis, and nuclear energy investment insights"
        },
        "primaryImageOfPage": {
          "@type": "ImageObject",
          "url": `${SITE_URL}/assets/hero-image.jpg`,
          "width": 1200,
          "height": 630
        },
        "datePublished": "2023-01-01T00:00:00+00:00",
        "dateModified": new Date().toISOString(),
        "inLanguage": "en-US"
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": SITE_URL
          }
        ]
      }
    ]
  };

  return (
    <div className="bg-white text-black1">
      <SkipNavigation />
      
      <SEO
        title="Uranium Tracker | Stay ahead with real-time uranium news, price and analysis"
        description="Get the latest uranium market news, stock updates, and investment tools on Uranium Tracker. Stay ahead with expert insights into nuclear energy investments and uranium stock analysis."
        keywords="Uranium news, Uranium stocks, Nuclear energy, Uranium investment, Uranium market analysis, Nuclear stocks, Uranium price tracking, Nuclear energy investment, Uranium mining stocks, Nuclear power stocks"
        path="/"
        structuredData={homeStructuredData}
        ogImage={`${SITE_URL}/assets/og-home-image.jpg`}
        twitterImage={`${SITE_URL}/assets/twitter-home-image.jpg`}
      />
      
      <nav id="navigation" role="navigation" aria-label="Main navigation">
        <Navbar />
      </nav>
      
      <header role="banner" aria-label="Site header with live market data">
        <Marquee />
        <HomeLHero />
      </header>

      <main role="main" id="main-content">
        {/* Main Content Section */}
        <section 
          className="flex flex-col lg:flex-row justify-between px-3 lg:px-12 mt-24"
          aria-labelledby="main-content-heading"
        >
          <div className="sr-only">
            <h2 id="main-content-heading">Main Content and Market Data</h2>
          </div>
          
          {/* Primary Content Area */}
          <div className="w-full lg:w-[65%]" role="main" aria-label="Primary content area">
            <div className="flex flex-col gap-y-24">
              <section aria-labelledby="latest-news-heading" role="region">
                <HomeLLatestUraniumNews />
              </section>

              <section aria-labelledby="press-releases-heading" role="region">
                <HomeLPressRelease />
              </section>

              <section aria-labelledby="insider-transactions-heading" role="region">
                <HomeLTableInsiderTransaction />
              </section>

              <section aria-labelledby="stock-news-heading" role="region">
                <HomeLStockNews />
              </section>

              <section aria-labelledby="most-popular-heading" role="region">
                <HomeLMostPopular />
              </section>
            </div>
          </div>

          {/* Sidebar - Complementary Content */}
          <aside 
            className="w-full lg:w-[28%]" 
            role="complementary" 
            aria-label="Market data, tools, and supplementary information"
          >
            <div className="flex flex-col gap-y-[3.8rem]">
              <section aria-labelledby="live-price-heading">
                <HomeLiveUraniumPrice />
              </section>

              <section aria-labelledby="uranium-futures-heading">
                <header>
                  <h2 
                    id="uranium-futures-heading"
                    className="flex frank items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/80 capitalize border-b border-black1/20 pb-2 mb-6 lg:mb-4"
                  >
                    UXC Uranium U308 Futures
                  </h2>
                </header>
                <HomeLUraniumChart />
              </section>

              <section aria-labelledby="download-report-heading">
                <DownloadReport />
              </section>

              <section aria-labelledby="popular-intraday-heading">
                <HomeLMostPopularIntradayReturn />
              </section>

              <section aria-labelledby="popular-tools-heading">
                <HomeLPopularTools />
              </section>

              <section aria-labelledby="ad-section-1" aria-label="Advertisement">
                <HomeLAdBSD1 />
              </section>

              <section aria-labelledby="investing-tools-heading">
                <HomeLMoreInvestingTools />
              </section>

              <section aria-labelledby="ad-section-2" aria-label="Advertisement">
                <HomeLAdvertis />
              </section>

              <section aria-labelledby="substacks-heading">
                <HomeLUraniumSubstacks />
              </section>
            </div>
          </aside>
        </section>

        {/* Stock Performance Tables Section */}
        <section 
          className="w-full px-3 lg:px-12 mt-24"
          aria-labelledby="stock-performance-heading"
          role="region"
        >
          <header className="sr-only">
            <h2 id="stock-performance-heading">Uranium Stock Performance Tables</h2>
          </header>
          
          <div className="w-full flex flex-wrap gap-4 justify-between bg-gradient-to-b from-green/10 to-green/5 p-3 md:p-8">
            <article 
              className="w-full lg:w-[32%] py-8 p-5 rounded-lg bg-white"
              aria-labelledby="most-popular-stocks-heading"
            >
              <header className="pb-2 mb-4">
                <h3 
                  id="most-popular-stocks-heading"
                  className="flex items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/80 capitalize frank"
                >
                  Most Popular Uranium Stocks Intraday %
                </h3>
                <div className="my-2 w-10 rounded-md h-1 bg-green/90" aria-hidden="true"></div>
              </header>
              <HomeLMostPopularIntradayReturn />
            </article>

            <article 
              className="w-full lg:w-[32%] py-8 p-5 rounded-lg bg-white"
              aria-labelledby="north-american-stocks-heading"
            >
              <header className="pb-2 mb-4">
                <h3 
                  id="north-american-stocks-heading"
                  className="flex items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/80 capitalize frank"
                >
                  North American Uranium Stocks Intraday %
                </h3>
                <div className="my-2 w-10 rounded-md h-1 bg-green/90" aria-hidden="true"></div>
              </header>
              <HomeLNorthAmericanIntradayReturn />
            </article>

            <article 
              className="w-full lg:w-[32%] py-8 p-5 rounded-lg bg-white"
              aria-labelledby="asx-stocks-heading"
            >
              <header className="pb-2 mb-4">
                <h3 
                  id="asx-stocks-heading"
                  className="flex items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/80 capitalize frank"
                >
                  ASX Uranium Stocks Intraday %
                </h3>
                <div className="my-2 w-10 rounded-md h-1 bg-green/90" aria-hidden="true"></div>
              </header>
              <HomeLASXIntradayReturn />
            </article>
          </div>
        </section>

        {/* Recommendations and Analysis Section */}
        <section 
          className="flex flex-col lg:flex-row justify-between px-3 md:px-12 mt-24 md:gap-y-5"
          aria-labelledby="recommendations-heading"
          role="region"
        >
          <article className="w-full lg:w-[63%]" aria-labelledby="tracker-recommends-heading">
            <header className="flex items-center space-x-4 mb-5 md:mb-0">
              <h2 
                id="tracker-recommends-heading"
                className="text-xl md:text-2xl w-[610px] font-bold text-black1/90 frank"
              >
                Uranium Tracker Recommends
              </h2>
              <div className="w-full h-[4px] rounded-lg bg-green/70" aria-hidden="true"></div>
            </header>
            <HomeLUraniumTrackerRecommends />
          </article>

          <aside className="w-full lg:w-[28%]" role="complementary" aria-label="Additional market data">
            <div className="flex flex-col gap-y-10 mt-7">
              <section aria-label="Advertisement">
                <HomeLAdBSD2 />
              </section>
              
              <section aria-labelledby="most-active-heading">
                <HomeLMostActiveByDollarVolume />
              </section>
            </div>
          </aside>
        </section>

        {/* Nuclear Revolution and Dashboard Section */}
        <section className="px-3 md:px-12 mt-20" role="region">
          <article className="mb-28" aria-labelledby="nuclear-revolution-heading">
            <header className="flex items-center space-x-4">
              <h2 
                id="nuclear-revolution-heading"
                className="text-xl md:text-2xl w-[340px] font-bold text-black1/90 frank"
              >
                The Nuclear Revolution
              </h2>
              <div className="w-full h-[4px] rounded-lg bg-green/70" aria-hidden="true"></div>
            </header>
            <HomeLNewsCardCarousel />
          </article>
          
          <section aria-labelledby="dashboard-heading">
            <HomeLUraniumTrackerDashboard />
          </section>
          
          <section className="mt-24" aria-labelledby="article-carousel-heading">
            <HomeLArticleCarousel />
          </section>
        </section>
      </main>

      <footer role="contentinfo" aria-label="Site footer">
        <div className="mt-24">
          <Footer />
        </div>
      </footer>
    </div>
  );
};

export default HomeLight;
