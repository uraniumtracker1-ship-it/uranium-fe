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
import PageHeading from "../components/PageHeading";
import SkipNavigation from "../components/SkipNavigation";
import { SITE_URL } from "../api/uraniumAPI";
import { dataSEO } from "../config/seoConfig";
import Breadcrumb from "../components/BreadCrumbs";
import SectionNav from "../components/sectionNav";
import PriceSection from "../components/PriceSection";
import FuelCycleSection from "../components/NuclearSection";
import KazakhstanSection from "../components/KazakhstanSection";
import PipelineSection from "../components/ProjectPipeline";
import UtilitiesSection from "../components/UtilitySection";
import ReactorsSection from "../components/ReactorSection";
import SecondarySection from "../components/SecondrySection";
import BalanceSection from "../components/DemandSection";
import ProducersSection from "../components/MajorProducers";
import HistorySection from "../components/PriceHistory";
import GeopoliticsSection from "../components/geoPloitics";
import DashboardSection from "../components/DriverDashboard";
import InstrumentsSection from "../components/ETF";
import UraniumCalculator from "../components/Calculator";
import FAQSection from "../components/FAQ";
import EditorialNote from "../components/Note";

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
      description:
        "Discover real-time uranium spot prices, exclusive futures data, and profit-driving market premiums that smart investors track daily",
      seoDescription:
        "Stay ahead of uranium price movements with live spot prices, futures contracts, and premium analysis. Make informed investment decisions with real-time market data.",
      psychologyTrigger: "exclusive insider data",
    },
    demanddatabase: {
      title: "Global Uranium Demand Intelligence",
      description:
        "Unlock comprehensive uranium demand forecasts, reactor requirements, and consumption trends that reveal tomorrow's opportunities",
      seoDescription:
        "Access the world's most comprehensive uranium demand database. Track reactor requirements, consumption trends, and future demand projections.",
      psychologyTrigger: "tomorrow's opportunities",
    },
    supply: {
      title: "Uranium Supply Chain Analytics",
      description:
        "Master global uranium supply dynamics, production bottlenecks, and mining operations that control market prices",
      seoDescription:
        "Analyze global uranium supply chains, production statistics, and mining operations. Understand supply constraints driving market dynamics.",
      psychologyTrigger: "control market prices",
    },
    country: {
      title: "Country-by-Country Uranium Intelligence",
      description:
        "Explore uranium production and consumption by country - the geopolitical insights that drive strategic investment decisions",
      seoDescription:
        "Comprehensive uranium statistics by country and region. Track production, consumption, and reserves across global markets.",
      psychologyTrigger: "strategic investment decisions",
    },
    smr: {
      title: "Small Modular Reactors (SMR) Revolution",
      description:
        "Witness the SMR technology breakthrough, explosive market growth, and deployment opportunities reshaping nuclear energy",
      seoDescription:
        "Track Small Modular Reactor developments, market size projections, and deployment data. The future of nuclear energy technology.",
      psychologyTrigger: "reshaping nuclear energy",
    },
    reactor: {
      title: "Global Nuclear Reactor Intelligence",
      description:
        "Access the world's most complete nuclear reactor database - operational status, construction projects, and capacity insights",
      seoDescription:
        "Complete global nuclear reactor database with operational status, construction projects, and capacity data worldwide.",
      psychologyTrigger: "world's most complete",
    },
    miscelaneous: {
      title: "Advanced Uranium Market Intelligence",
      description:
        "Discover hidden uranium market patterns, specialized industry data, and exclusive statistics that others miss",
      seoDescription:
        "Additional uranium market data, specialized industry statistics, and comprehensive market intelligence tools.",
      psychologyTrigger: "exclusive statistics that others miss",
    },
    uraniumlibrary: {
      title: "Uranium Research Library & Reports",
      description:
        "Access premium research reports, industry publications, and educational resources trusted by uranium professionals worldwide",
      seoDescription:
        "Comprehensive uranium research library with industry reports, publications, and educational resources for investors and professionals.",
      psychologyTrigger: "trusted by professionals worldwide",
    },
  };

  const currentCategory =
    categoryInfo[selectedCategory] || categoryInfo.pricepremium;

  // Enhanced structured data for data page
  const dataStructuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/data#webpage`,
        url: `${SITE_URL}/data`,
        name: "Uranium Data Hub | Market Intelligence & Analytics Platform",
        description:
          "Unlock uranium market opportunities with real-time data, exclusive insights, and professional-grade analytics trusted by industry leaders worldwide.",
        isPartOf: {
          "@id": `${SITE_URL}/#website`,
        },
        about: {
          "@type": "Thing",
          name: "Uranium Market Data",
          description:
            "Comprehensive uranium market data, statistics, and analysis tools",
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${SITE_URL}/assets/data-hero-image.jpg`,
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
              name: "Data",
              item: `${SITE_URL}/data`,
            },
            {
              "@type": "ListItem",
              position: 3,
              name: currentCategory.title,
              item: `${SITE_URL}/data#${selectedCategory}`,
            },
          ],
        },
      },
      {
        "@type": "Dataset",
        "@id": `${SITE_URL}/data#dataset`,
        name: "Uranium Market Intelligence Dataset",
        description:
          "Professional-grade uranium market data including live prices, supply-demand analytics, reactor intelligence, and exclusive market insights used by industry professionals",
        url: `${SITE_URL}/data`,
        keywords: [
          "uranium prices today",
          "live uranium market data",
          "nuclear reactor intelligence",
          "uranium supply chain analytics",
          "uranium demand forecasting",
          "SMR market opportunities",
          "nuclear energy statistics",
          "uranium investment intelligence",
          "real-time market data",
          "professional uranium analytics",
        ],
        creator: {
          "@id": `${SITE_URL}/#organization`,
        },
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
        dateModified: new Date().toISOString(),
        license: "https://creativecommons.org/licenses/by/4.0/",
        distribution: {
          "@type": "DataDownload",
          encodingFormat: "application/json",
          contentUrl: `${SITE_URL}/api/uranium-data`,
        },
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

  return (
    <div>
      <SkipNavigation />
      <SEO
        title={dataSEO.title}
        description={dataSEO.description}
        keywords={dataSEO.keywords}
        path={dataSEO.path}
        h1={dataSEO.h1}
        contentType={dataSEO.contentType}
        structuredData={dataStructuredData}
        ogImage={`${SITE_URL}/assets/og-data-image.jpg`}
        twitterImage={`${SITE_URL}/assets/twitter-data-image.jpg`}
      />
      <nav id="navigation" role="navigation" aria-label="Main navigation">
        <Navbar />
      </nav>
      <Breadcrumb />
      <DataHero />
      <SectionNav />
      <PriceSection />
      <FuelCycleSection />
      <KazakhstanSection />
      <PipelineSection />
      <UtilitiesSection />
      <ReactorsSection />
      <SecondarySection />
      <BalanceSection />
      <ProducersSection />
      <HistorySection />
      <GeopoliticsSection />
      <DashboardSection />
      <InstrumentsSection />
      <UraniumCalculator />
      <FAQSection />
      <EditorialNote />

      <footer role="contentinfo" aria-label="Site footer">
        <Footer />
      </footer>
    </div>
  );
};

export default Data;
