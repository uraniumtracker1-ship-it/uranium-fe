import SEO from "../components/SEO";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import HomeLLatestUraniumNews from "../components/HomeLLatestUraniumNews";
import HomeLPressRelease from "../components/HomeLPressRelease";
import HomeLAdBSD2 from "../components/HomeLAdBSD2";
import HomeLAdvertis from "../components/HomeLAdvertis";
import HomeLUraniumSubstacks from "../components/HomeLUraniumSubstacks";
import HomeLStockNews from "../components/HomeLStockNews";
import HomeLAdUraniumTracker from "../components/HomeLAdUraniumTracker";
import NewsMoreNews from "../components/NewsMoreNews";
import NewsFeaturedVideos from "../components/NewsFeaturedVideos";
import MostFollowed from "../components/StockDetailMostFollowed";
import UraniumLiveSpotPrice from "../components/UraniumLiveSpotPrice";
import DownloadReport from "../components/DownloadReport";
import SkipNavigation from "../components/SkipNavigation";
import { SITE_URL } from "../api/uraniumAPI";

const News = () => {
  // Enhanced structured data for news page
  const newsStructuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/news#webpage`,
        "url": `${SITE_URL}/news`,
        "name": "Uranium News | Latest Market Updates & Analysis",
        "description": "Stay updated with the latest uranium market news, stock updates, press releases, and expert analysis. Real-time coverage of nuclear energy developments.",
        "isPartOf": {
          "@id": `${SITE_URL}/#website`
        },
        "about": {
          "@type": "Thing",
          "name": "Uranium Market News",
          "description": "Latest news, press releases, and market analysis for the uranium and nuclear energy sector"
        },
        "primaryImageOfPage": {
          "@type": "ImageObject",
          "url": `${SITE_URL}/assets/news-hero-image.jpg`,
          "width": 1200,
          "height": 630
        },
        "datePublished": "2023-01-01T00:00:00+00:00",
        "dateModified": new Date().toISOString(),
        "inLanguage": "en-US",
        "breadcrumb": {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": SITE_URL
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "News",
              "item": `${SITE_URL}/news`
            }
          ]
        }
      },
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/news#collection`,
        "url": `${SITE_URL}/news`,
        "name": "Uranium News Collection",
        "description": "Comprehensive collection of uranium market news, press releases, stock updates, and industry analysis",
        "about": [
          {
            "@type": "Thing",
            "name": "Uranium Market News"
          },
          {
            "@type": "Thing", 
            "name": "Nuclear Energy News"
          },
          {
            "@type": "Thing",
            "name": "Uranium Stock Updates"
          }
        ],
        "mainEntity": {
          "@type": "ItemList",
          "name": "Latest Uranium News Articles",
          "description": "Current uranium market news and analysis"
        }
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        "name": "Uranium Tracker",
        "url": SITE_URL,
        "logo": {
          "@type": "ImageObject",
          "url": `${SITE_URL}/assets/logo.png`,
          "width": 200,
          "height": 60
        }
      }
    ]
  };

  return (
    <div>
      <SkipNavigation />
      
      <SEO
        title="Uranium News | Stay ahead with real-time uranium news, price and analysis"
        description="Get the latest uranium market news, stock updates, press releases, and investment insights on Uranium Tracker. Stay ahead with expert analysis of nuclear energy developments and uranium stock performance."
        keywords="Uranium news, Uranium stocks, Nuclear energy, Uranium investment, Press releases, Stock news, Latest news, Nuclear energy news, Uranium market analysis, Nuclear power updates, Uranium mining news, Nuclear reactor news"
        path="/news"
        structuredData={newsStructuredData}
        ogImage={`${SITE_URL}/assets/og-news-image.jpg`}
        twitterImage={`${SITE_URL}/assets/twitter-news-image.jpg`}
        contentType="website"
      />
      
      <nav id="navigation" role="navigation" aria-label="Main navigation">
        <Navbar />
      </nav>
      
      <header role="banner" aria-label="Live uranium market data">
        <UraniumLiveSpotPrice />
      </header>

      <main role="main" id="main-content">
        {/* Main News Content Section */}
        <section 
          className="flex flex-col lg:flex-row justify-between px-3 md:px-12 my-10"
          aria-labelledby="main-news-heading"
        >
          <div className="sr-only">
            <h1 id="main-news-heading">Uranium Market News and Analysis</h1>
          </div>

          {/* Primary News Content */}
          <div className="w-full lg:w-[65%]" role="main" aria-label="Primary news content">
            <div className="flex flex-col gap-y-24">
              <section aria-labelledby="latest-uranium-news-heading" role="region">
                <HomeLLatestUraniumNews />
              </section>

              <section aria-labelledby="press-releases-heading" role="region">
                <HomeLPressRelease />
              </section>

              <section aria-labelledby="stock-news-heading" role="region">
                <HomeLStockNews />
              </section>

              <section aria-labelledby="featured-videos-heading" role="region">
                <header className="sr-only">
                  <h2 id="featured-videos-heading">Featured Uranium Industry Videos</h2>
                </header>
                <NewsFeaturedVideos />
              </section>
            </div>
          </div>

          {/* News Sidebar */}
          <aside 
            className="w-full lg:w-[28%]" 
            role="complementary" 
            aria-label="Additional news resources and market data"
          >
            <div className="flex flex-col gap-y-[3.8rem]">
              <section aria-labelledby="uranium-tracker-ad-heading">
                <HomeLAdUraniumTracker />
              </section>

              <section aria-labelledby="download-report-heading">
                <DownloadReport />
              </section>

              <section aria-labelledby="uranium-substacks-heading">
                <HomeLUraniumSubstacks />
              </section>

              <section aria-labelledby="bsd-ad-heading" aria-label="Advertisement">
                <HomeLAdBSD2 />
              </section>

              <section aria-labelledby="general-ad-heading" aria-label="Advertisement">
                <HomeLAdvertis />
              </section>

              <section aria-labelledby="most-followed-stocks-heading">
                <div className="p-2 border border-date/20">
                  <header>
                    <h2 
                      id="most-followed-stocks-heading"
                      className="text-[0.9rem] font-bold text-black1/80 border-b pb-2 mb-6"
                    >
                      Most Followed Stocks
                    </h2>
                  </header>
                  <MostFollowed />
                </div>
              </section>
            </div>
          </aside>
        </section>

        {/* Additional News Section */}
        <section 
          className="flex bg-green/5"
          aria-labelledby="more-news-heading"
          role="region"
        >
          <header className="sr-only">
            <h2 id="more-news-heading">Additional Uranium Market News</h2>
          </header>
          <NewsMoreNews />
        </section>
      </main>

      <footer role="contentinfo" aria-label="Site footer">
        <div className="mt-0">
          <Footer />
        </div>
      </footer>
    </div>
  );
};

export default News;
