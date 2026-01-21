import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import DataNavbar from "../components/DataNavbar";
import Navbar from "../components/Navbar";
import DataHero from "../components/DataHero";
import DataPricePremiums from "../components/DataPricePremiums";
import Footer from "../components/Footer";
import DataDemandDatabase from "../components/DataDemandDatabase";
import DataMiscelaneous from "../components/DataMiscelaneous";
import DataSupply from "../components/DataSupply";
import DataSMR from "../components/DataSMR";
import DataCountry from "../components/DataCountry";
import UraniumLiveSpotPrice from "../components/UraniumLiveSpotPrice";
import DataUraniumLibrary from "../components/DataUraniumLibrary";
import DataReactor from "../components/DataReactor";
import SEO from "../components/SEO";
import SkipNavigation from "../components/SkipNavigation";
import { SITE_URL } from "../api/uraniumAPI";

const Data = () => {
  const [selectedCategory, setSelectedCategory] = useState("pricepremium");
  const location = useLocation();

  useEffect(() => {
    const currentTab = location.hash.replace("#", "") || "pricepremium";
    setSelectedCategory(currentTab);
  }, [location.hash]);

  // Enhanced category mapping with SEO-optimized psychological triggers
  const categoryInfo = {
    pricepremium: {
      title: "Live Uranium Prices & Market Premiums",
      description: "Discover real-time uranium spot prices, exclusive futures data, and profit-driving market premiums that smart investors track daily",
      seoDescription: "Stay ahead of uranium price movements with live spot prices, futures contracts, and premium analysis. Make informed investment decisions with real-time market data.",
      psychologyTrigger: "exclusive insider data"
    },
    demanddatabase: {
      title: "Global Uranium Demand Intelligence", 
      description: "Unlock comprehensive uranium demand forecasts, reactor requirements, and consumption trends that reveal tomorrow's opportunities",
      seoDescription: "Access the world's most comprehensive uranium demand database. Track reactor requirements, consumption trends, and future demand projections.",
      psychologyTrigger: "tomorrow's opportunities"
    },
    supply: {
      title: "Uranium Supply Chain Analytics",
      description: "Master global uranium supply dynamics, production bottlenecks, and mining operations that control market prices",
      seoDescription: "Analyze global uranium supply chains, production statistics, and mining operations. Understand supply constraints driving market dynamics.",
      psychologyTrigger: "control market prices"
    },
    country: {
      title: "Country-by-Country Uranium Intelligence",
      description: "Explore uranium production and consumption by country - the geopolitical insights that drive strategic investment decisions",
      seoDescription: "Comprehensive uranium statistics by country and region. Track production, consumption, and reserves across global markets.",
      psychologyTrigger: "strategic investment decisions"
    },
    smr: {
      title: "Small Modular Reactors (SMR) Revolution",
      description: "Witness the SMR technology breakthrough, explosive market growth, and deployment opportunities reshaping nuclear energy",
      seoDescription: "Track Small Modular Reactor developments, market size projections, and deployment data. The future of nuclear energy technology.",
      psychologyTrigger: "reshaping nuclear energy"
    },
    reactor: {
      title: "Global Nuclear Reactor Intelligence",
      description: "Access the world's most complete nuclear reactor database - operational status, construction projects, and capacity insights",
      seoDescription: "Complete global nuclear reactor database with operational status, construction projects, and capacity data worldwide.",
      psychologyTrigger: "world's most complete"
    },
    miscelaneous: {
      title: "Advanced Uranium Market Intelligence",
      description: "Discover hidden uranium market patterns, specialized industry data, and exclusive statistics that others miss",
      seoDescription: "Additional uranium market data, specialized industry statistics, and comprehensive market intelligence tools.",
      psychologyTrigger: "exclusive statistics that others miss"
    },
    uraniumlibrary: {
      title: "Uranium Research Library & Reports",
      description: "Access premium research reports, industry publications, and educational resources trusted by uranium professionals worldwide",
      seoDescription: "Comprehensive uranium research library with industry reports, publications, and educational resources for investors and professionals.",
      psychologyTrigger: "trusted by professionals worldwide"
    }
  };

  const currentCategory = categoryInfo[selectedCategory] || categoryInfo.pricepremium;

  // Enhanced structured data for data page
  const dataStructuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/data#webpage`,
        "url": `${SITE_URL}/data`,
        "name": "Uranium Data Hub | Market Intelligence & Analytics Platform",
        "description": "Unlock uranium market opportunities with real-time data, exclusive insights, and professional-grade analytics trusted by industry leaders worldwide.",
        "isPartOf": {
          "@id": `${SITE_URL}/#website`
        },
        "about": {
          "@type": "Thing",
          "name": "Uranium Market Data",
          "description": "Comprehensive uranium market data, statistics, and analysis tools"
        },
        "primaryImageOfPage": {
          "@type": "ImageObject",
          "url": `${SITE_URL}/assets/data-hero-image.jpg`,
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
              "name": "Data",
              "item": `${SITE_URL}/data`
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": currentCategory.title,
              "item": `${SITE_URL}/data#${selectedCategory}`
            }
          ]
        }
      },
      {
        "@type": "Dataset",
        "@id": `${SITE_URL}/data#dataset`,
        "name": "Uranium Market Intelligence Dataset",
        "description": "Professional-grade uranium market data including live prices, supply-demand analytics, reactor intelligence, and exclusive market insights used by industry professionals",
        "url": `${SITE_URL}/data`,
        "keywords": [
          "uranium prices today",
          "live uranium market data", 
          "nuclear reactor intelligence",
          "uranium supply chain analytics",
          "uranium demand forecasting",
          "SMR market opportunities",
          "nuclear energy statistics",
          "uranium investment intelligence",
          "real-time market data",
          "professional uranium analytics"
        ],
        "creator": {
          "@id": `${SITE_URL}/#organization`
        },
        "publisher": {
          "@id": `${SITE_URL}/#organization`
        },
        "dateModified": new Date().toISOString(),
        "license": "https://creativecommons.org/licenses/by/4.0/",
        "distribution": {
          "@type": "DataDownload",
          "encodingFormat": "application/json",
          "contentUrl": `${SITE_URL}/api/uranium-data`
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
        title={`${currentCategory.title} | Uranium Data & Market Intelligence Hub`}
        description={`${currentCategory.seoDescription} Get the competitive edge with Uranium Tracker's comprehensive data platform.`}
        keywords="Uranium prices today, Uranium market data, Nuclear reactor database, Uranium supply analysis, SMR technology, Uranium demand forecast, Nuclear energy statistics, Uranium investment data, Market intelligence, Real-time uranium prices"
        path="/data"
        structuredData={dataStructuredData}
        ogImage={`${SITE_URL}/assets/og-data-image.jpg`}
        twitterImage={`${SITE_URL}/assets/twitter-data-image.jpg`}
        contentType="website"
      />

      <nav id="navigation" role="navigation" aria-label="Main navigation">
        <Navbar />
      </nav>
      
      <header role="banner" aria-label="Live uranium market data">
        <UraniumLiveSpotPrice />
        <DataHero />
      </header>

      <nav role="navigation" aria-label="Data category navigation">
        <DataNavbar onSelectCategory={setSelectedCategory} />
      </nav>

      <main role="main" id="main-content">
        <div className="sr-only">
          <h1>Uranium Market Data & Intelligence Platform</h1>
          <p>Unlock {currentCategory.description.toLowerCase()} - {currentCategory.psychologyTrigger}</p>
        </div>

        <div className="md:pb-28 md:pt-7 grid gap-y-8">
          {/* Render components based on the selected category */}
          {selectedCategory === "pricepremium" && (
            <section aria-labelledby="price-premiums-heading" role="region">
              <header className="sr-only">
                <h2 id="price-premiums-heading">Live Uranium Prices & Market Premiums Intelligence</h2>
                <p>Track real-time uranium spot prices and exclusive market premiums that drive investment decisions</p>
              </header>
              <DataPricePremiums />
            </section>
          )}
          
          {selectedCategory === "demanddatabase" && (
            <section aria-labelledby="demand-database-heading" role="region">
              <header className="sr-only">
                <h2 id="demand-database-heading">Global Uranium Demand Intelligence Database</h2>
                <p>Unlock comprehensive demand forecasts and reactor requirements shaping tomorrow's uranium market</p>
              </header>
              <DataDemandDatabase />
            </section>
          )}
          
          {selectedCategory === "supply" && (
            <section aria-labelledby="supply-heading" role="region">
              <header className="sr-only">
                <h2 id="supply-heading">Uranium Supply Chain Analytics & Production Intelligence</h2>
                <p>Master global supply dynamics and production bottlenecks that control uranium prices</p>
              </header>
              <DataSupply />
            </section>
          )}
          
          {selectedCategory === "country" && (
            <section aria-labelledby="country-heading" role="region">
              <header className="sr-only">
                <h2 id="country-heading">Country-by-Country Uranium Market Intelligence</h2>
                <p>Explore geopolitical uranium data and country-specific insights driving strategic decisions</p>
              </header>
              <DataCountry />
            </section>
          )}
          
          {selectedCategory === "smr" && (
            <section aria-labelledby="smr-heading" role="region">
              <header className="sr-only">
                <h2 id="smr-heading">Small Modular Reactors (SMR) Market Revolution Data</h2>
                <p>Witness the SMR technology breakthrough and explosive market opportunities reshaping nuclear energy</p>
              </header>
              <DataSMR />
            </section>
          )}
          
          {selectedCategory === "reactor" && (
            <section aria-labelledby="reactor-heading" role="region">
              <header className="sr-only">
                <h2 id="reactor-heading">Global Nuclear Reactor Intelligence Database</h2>
                <p>Access the world's most complete reactor database with operational status and construction insights</p>
              </header>
              <DataReactor />
            </section>
          )}
          
          {selectedCategory === "miscelaneous" && (
            <section aria-labelledby="miscellaneous-heading" role="region">
              <header className="sr-only">
                <h2 id="miscellaneous-heading">Advanced Uranium Market Intelligence & Hidden Data</h2>
                <p>Discover exclusive uranium market patterns and specialized data that others miss</p>
              </header>
              <DataMiscelaneous />
            </section>
          )}
          
          {selectedCategory === "uraniumlibrary" && (
            <section aria-labelledby="uranium-library-heading" role="region">
              <header className="sr-only">
                <h2 id="uranium-library-heading">Professional Uranium Research Library & Reports</h2>
                <p>Access premium research reports and educational resources trusted by uranium professionals worldwide</p>
              </header>
              <DataUraniumLibrary />
            </section>
          )}
        </div>
      </main>

      <footer role="contentinfo" aria-label="Site footer">
        <Footer />
      </footer>
    </div>
  );
};

export default Data;
