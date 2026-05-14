import SEO from "../components/SEO";
import PageHeading from "../components/PageHeading";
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
import { homeSEO } from "../config/seoConfig";

const HomeLight = () => {
  // Enhanced structured data for home page
  const homeStructuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Uranium Tracker",
        alternateName: "Uranium Market Analysis Platform",
        description:
          "Real-time uranium market news, stock prices, and investment analysis platform",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${SITE_URL}/search?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
        inLanguage: "en-US",
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Uranium Tracker",
        alternateName: "Uranium Market Analysis Platform",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/assets/logo.png`,
          width: 200,
          height: 60,
          caption: "Uranium Tracker Logo",
        },
        description:
          "Leading platform for uranium market analysis, real-time stock prices, and nuclear energy investment insights",
        foundingDate: "2023",
        sameAs: [
          "https://twitter.com/UraniumTracker",
          "https://linkedin.com/company/uranium-tracker",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer service",
          availableLanguage: "English",
        },
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: "Uranium Tracker | Real-time Uranium Market Analysis",
        description:
          "Stay ahead with real-time uranium news, price analysis, and investment insights. Track uranium stocks, market trends, and nuclear energy developments.",
        isPartOf: {
          "@id": `${SITE_URL}/#website`,
        },
        about: {
          "@type": "Thing",
          name: "Uranium Market Analysis",
          description:
            "Comprehensive uranium market data, stock analysis, and nuclear energy investment insights",
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${SITE_URL}/assets/hero-image.jpg`,
          width: 1200,
          height: 630,
        },
        datePublished: "2023-01-01T00:00:00+00:00",
        dateModified: new Date().toISOString(),
        inLanguage: "en-US",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
        ],
      },
    ],
  };

  return (
    <div className="bg-white text-black1">
      <SkipNavigation />

      <SEO
        title={homeSEO.title}
        description={homeSEO.description}
        keywords={homeSEO.keywords}
        path={homeSEO.path}
        h1={homeSEO.h1}
        contentType={homeSEO.contentType}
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
        {/* Main Page Heading - H1 */}
        <header className="sr-only">
          <h1>
            Uranium Market Intelligence | Real-Time News, Prices & Investment
            Analysis
          </h1>
          <p>
            Professional uranium market platform with live prices, breaking
            news, stock analysis, and exclusive investment intelligence trusted
            by serious investors worldwide.
          </p>
        </header>

        {/* Main Content Section */}
        <section
          className="flex flex-col lg:flex-row justify-between px-3 lg:px-12 mt-24"
          aria-labelledby="main-content-heading"
        >
          <div className="sr-only">
            <h2 id="main-content-heading">Main Content and Market Data</h2>
          </div>

          {/* content part1 */}
          <div className="w-full grid grid-cols-1 md:grid-cols-10 gap-8 gap-x-14">
            {/* right side  */}
            <div className="md:col-span-7 flex flex-col gap-y-10">
              <section aria-labelledby="latest-news-heading" role="region">
                <header className="sr-only">
                  <h2 id="latest-news-heading">
                    Breaking Uranium Market News & Analysis
                  </h2>
                </header>
                <div className="border border-black/10 p-3 rounded-lg">
                  <HomeLLatestUraniumNews />
                </div>
              </section>

              <section
                aria-labelledby="press-releases-heading"
                role="region"
                className="border border-black/10 p-3 rounded-lg"
              >
                <header className="sr-only">
                  <h2 id="press-releases-heading">
                    Exclusive Uranium Company Press Release Intelligence
                  </h2>
                </header>
                <HomeLPressRelease />
              </section>

              <section
                aria-labelledby="insider-transactions-heading"
                role="region"
                className="border border-black/10 p-3 rounded-lg"
              >
                <header className="sr-only">
                  <h2 id="insider-transactions-heading">
                    Uranium Insider Trading Activity & Smart Money Moves
                  </h2>
                </header>
                <HomeLTableInsiderTransaction />
              </section>

              <section
                aria-labelledby="stock-news-heading"
                role="region"
                className="border border-black/10 p-3 rounded-lg"
              >
                <header className="sr-only">
                  <h2 id="stock-news-heading">
                    Professional Uranium Stock Market Intelligence
                  </h2>
                </header>
                <HomeLStockNews slice={5} />
              </section>

              <section
                aria-labelledby="most-popular-heading"
                role="region"
                className="border border-black/10 p-3 rounded-lg"
              >
                <header className="sr-only">
                  <h2 id="most-popular-heading">
                    Trending Uranium Market Stories & Investment Opportunities
                  </h2>
                </header>
                <HomeLMostPopular />
              </section>
            </div>

            {/* left side */}
            <div className="md:col-span-3">
              <aside
                className=""
                role="complementary"
                aria-label="Market data, tools, and supplementary information"
              >
                <div className="flex flex-col gap-y-6">
                  <section aria-labelledby="live-price-heading">
                    <header className="sr-only">
                      <h2 id="live-price-heading">
                        Live Uranium Spot Prices & Market Data
                      </h2>
                    </header>
                    <div className="border border-black/10 p-3 rounded-lg">
                      <HomeLiveUraniumPrice />
                    </div>
                  </section>

                  <section
                    aria-labelledby="uranium-futures-heading"
                    className="border border-black/10 p-3 rounded-lg"
                  >
                    <header>
                      <h2
                        id="uranium-futures-heading"
                        className="flex frank items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/80 capitalize border-b border-black1/20 pb-2 mb-6 lg:mb-4"
                      >
                        UXC Uranium U308 Futures Intelligence
                      </h2>
                    </header>
                    <HomeLUraniumChart />
                  </section>

                  <section aria-labelledby="download-report-heading">
                    <header className="sr-only">
                      <h2 id="download-report-heading">
                        Exclusive Uranium Market Research Reports
                      </h2>
                    </header>
                    <DownloadReport />
                  </section>

                  <section
                    aria-labelledby="popular-intraday-heading"
                    className="border border-black/10 p-3 rounded-lg"
                  >
                    <header className="sr-only">
                      <h2 id="popular-intraday-heading">
                        Most Watched Uranium Stocks Performance
                      </h2>
                    </header>
                    <HomeLMostPopularIntradayReturn />
                  </section>

                  <section aria-labelledby="popular-tools-heading">
                    <header className="sr-only">
                      <h2 id="popular-tools-heading">
                        Professional Uranium Investment Tools
                      </h2>
                    </header>
                    <HomeLPopularTools />
                  </section>

                  <section
                    aria-labelledby="ad-section-1"
                    aria-label="Advertisement"
                  >
                    <HomeLAdBSD1 />
                  </section>

                  <section aria-labelledby="investing-tools-heading">
                    <header className="sr-only">
                      <h2 id="investing-tools-heading">
                        Advanced Uranium Market Analysis Tools
                      </h2>
                    </header>
                    <HomeLMoreInvestingTools />
                  </section>

                  <section
                    aria-labelledby="ad-section-2"
                    aria-label="Advertisement"
                  >
                    <HomeLAdvertis />
                  </section>

                  <section
                    aria-labelledby="substacks-heading"
                    className="border border-black/10 p-3 rounded-lg"
                  >
                    <header className="sr-only">
                      <h2 id="substacks-heading">
                        Premium Uranium Market Research & Analysis
                      </h2>
                    </header>
                    <HomeLUraniumSubstacks />
                  </section>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Stock Performance Tables Section part2 */}
        <section
          className="w-full px-3 lg:px-12 mt-16"
          aria-labelledby="stock-performance-heading"
          role="region"
        >
          <header className="sr-only">
            <h2 id="stock-performance-heading">
              Elite Uranium Stock Performance & Market Leaders
            </h2>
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
                  Most Watched Uranium Stocks - Live Performance
                </h3>
                <div
                  className="my-2 w-10 rounded-md h-1 bg-green/90"
                  aria-hidden="true"
                ></div>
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
                  North American Uranium Leaders - Market Performance
                </h3>
                <div
                  className="my-2 w-10 rounded-md h-1 bg-green/90"
                  aria-hidden="true"
                ></div>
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
                  ASX Uranium Market Leaders - Live Tracking
                </h3>
                <div
                  className="my-2 w-10 rounded-md h-1 bg-green/90"
                  aria-hidden="true"
                ></div>
              </header>
              <HomeLASXIntradayReturn />
            </article>
          </div>
        </section>

        {/* Recommendations and Analysis Section part3 */}
        <section
          className="flex flex-col lg:flex-row justify-between px-3 md:px-12 mt-16 md:gap-y-5"
          aria-labelledby="recommendations-heading"
          role="region"
        >
          <div className="grid grid-cols-1 md:grid-cols-9 gap-10">
            <article
              className="md:col-span-6 w-full border border-black/10 p-3 rounded-lg"
              aria-labelledby="tracker-recommends-heading"
            >
              <header className="flex items-center space-x-4 mb-5 md:mb-0">
                <h2
                  id="tracker-recommends-heading"
                  className="text-xl md:text-2xl font-bold text-black1/90 frank"
                >
                  Uranium Tracker Elite Investment Recommendations
                </h2>
                <div
                  className="w-full h-[4px] rounded-lg bg-green/70 "
                  aria-hidden="true"
                ></div>
              </header>
              <HomeLUraniumTrackerRecommends />
            </article>

            <aside
              className="md:col-span-3 w-full border border-black/10 p-3 rounded-lg"
              role="complementary"
              aria-label="Additional market data"
            >
              <div className="flex flex-col gap-y-10 mt-7">
                <section aria-label="Advertisement" className="pt-3">
                  <HomeLAdBSD2 />
                </section>

                <section aria-labelledby="most-active-heading">
                  <HomeLMostActiveByDollarVolume />
                </section>
              </div>
            </aside>
          </div>
        </section>

        {/* Nuclear Revolution and Dashboard Section */}
        <section className="px-3 md:px-12 mt-20" role="region">
          <article
            className="mb-28"
            aria-labelledby="nuclear-revolution-heading"
          >
            <header className="flex items-center space-x-4">
              <h2
                id="nuclear-revolution-heading"
                className="text-xl md:text-2xl w-[340px] font-bold text-black1/90 frank"
              >
                The Nuclear Energy Revolution - Market Intelligence
              </h2>
              <div
                className="w-full h-[4px] rounded-lg bg-green/70"
                aria-hidden="true"
              ></div>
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
