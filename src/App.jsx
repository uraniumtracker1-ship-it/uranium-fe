import { Suspense, lazy, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home"; // Home is excluded from lazy loading
import Loader from "./components/Loader";
import { AuthProvider } from "./context/AuthContext"; // Ensure this is imported

// Lazy loading all other components
const Main = lazy(() => import("./pages/Main"));
const News = lazy(() => import("./pages/News"));
const Investments = lazy(() => import("./pages/Investments"));
const Essentials = lazy(() => import("./pages/Essentials"));
const Forum = lazy(() => import("./pages/Forum"));
const NewsPage = lazy(() => import("./pages/NewsPage"));
const Eone = lazy(() => import("./pages/essential_subpages/Eone"));
const Etwo = lazy(() => import("./pages/essential_subpages/Etwo"));
const Ethree = lazy(() => import("./pages/essential_subpages/Ethree"));
const Efour = lazy(() => import("./pages/essential_subpages/Efour"));
const Efive = lazy(() => import("./pages/essential_subpages/Efive"));
const Esix = lazy(() => import("./pages/essential_subpages/Esix"));
const Eseven = lazy(() => import("./pages/essential_subpages/Eseven"));
const Eeight = lazy(() => import("./pages/essential_subpages/Eeight"));
const Data = lazy(() => import("./pages/Data"));
const Calendar = lazy(() => import("./pages/Calendar"));
const SignUp = lazy(() => import("./pages/SignUp"));
const LogIn = lazy(() => import("./pages/LogIn"));
const ForgotPassword = lazy(() => import("./pages/ForgetPassword"));
const VerifyEmail = lazy(() => import("./pages/VerifyEmail"));
const ForumCategory = lazy(() => import("./pages/ForumCategory"));
const NewsVideo = lazy(() => import("./pages/NewsVideo"));
const PressReleasePage = lazy(() => import("./pages/PressReleasePage"));
const PersistLogin = lazy(() => import("./components/PersistLogin"));
const RequireAuth = lazy(() => import("./components/RequireAuth"));
const UserDashboard = lazy(() => import("./pages/UserDashboard"));

// Context Providers
import { HomeProvider } from "./context/HomeContext";
import { NewsProvider } from "./context/NewsContext";
import { InvestmentProvider } from "./context/InvestmentContext";
import { DataProvider } from "./context/DataContext";
import { CalendarProvider } from "./context/CalendarContext";
import { GlossaryProvider } from "./context/GlossaryContext";
import { NewsVideoProvider } from "./context/NewsVideoContext";
import { SidebarLatestNewsProvider } from "./context/SidebarLatestNewsContext";
import Data1USP from "./pages/data_subpages/Data1USP";
import Data1BM from "./pages/data_subpages/Data1BM";
import Data1PJM from "./pages/data_subpages/Data1PJM";
import Data1SWU from "./pages/data_subpages/Data1SWU";
import Data1NE from "./pages/data_subpages/Data1NE";
import Data2NElectricity from "./pages/data_subpages/Data2NElectricity";
import Data2NReactor from "./pages/data_subpages/Data2NReactor";
import Data2GridConnections from "./pages/data_subpages/Data2GridConnections";
import Data2CountryVoltage from "./pages/data_subpages/Data2CountryVoltage";
import Data2TopGeneration from "./pages/data_subpages/Data2TopGeneration";
import Data2UpcomingR from "./pages/data_subpages/Data2UpcomingR";
import Data2ODFProjectedElectricity from "./pages/data_subpages/Data2ODFProjectedElectricity";
import Data2ODFGlobalP from "./pages/data_subpages/Data2ODFGlobalP";
import Data2ODFAiData from "./pages/data_subpages/Data2ODFAiData";
import Data2AgeOfR from "./pages/data_subpages/Data2AgeOfR";
import Data1EC from "./pages/data_subpages/Data1EC";
// import StockNewsPage from "./pages/StockNewsPage";
import UraniumCompanyNewsPage from "./pages/news_subpage/UraniumCompanyNewsPage";
import UraniumStockNewsPage from "./pages/news_subpage/UraniumStockNewsPage";
import UraniumPressReleaseNewsPage from "./pages/news_subpage/UraniumPressReleaseNewsPage";
import SputTracker from "./pages/investments_subpage/SputTracker";
import Data1ForwardUrnm from "./pages/data_subpages/Data1ForwardUrnm";
import HomeLight from "./pages/HomeLight";
import ThankYou from "./pages/ThankYou";
import EmailSent from "./pages/EmailSent";
import SubstackPage from "./pages/SubstackDetailPage";
import NewsPageWithAds from "./pages/NewspageWithAds";
import StockNewsDetailPageWithAds from "./pages/StockNewsDetailPageWithAds";
import PressReleaseDetailPageWithAds from "./pages/PressReleaseDetailPageWithAds";
import StockDetail from "./pages/StockDetail";
import StockDetailNewsPageWithAds from "./pages/StockDetailNewsPageWithAds";
import NotFound from "./pages/NotFound";
import Data5SupplyPower from "./pages/data_subpages/Data5SupplyPower";
import Data5SupplyUProduction from "./pages/data_subpages/Data5SupplyUProduction";
import Data2ReactorUConstruction from "./pages/data_subpages/Data2ReactorUConstruction";
import Data2ReactorGNuclearGen from "./pages/data_subpages/Data2ReactorGNuclerGen";
import Data6SMRMarketSize from "./pages/data_subpages/DataSMRMarketSize";
import DataUTrendDrivers from "./pages/data_subpages/DataUTrendDrivers";
import Data2ReactorRecentGridConnectionsT from "./pages/tables_subpages/Data2ReactorRecentGridConnectionsT";
import Data2ReactorRecentConstructionStartsT from "./pages/tables_subpages/Data2ReactorRecentConstructionStartsT";
import Data2ReactorTopLoadFactorT from "./pages/tables_subpages/Data2ReactorTopLoadFactorT";
import Data2ReactorTopGenerationT from "./pages/tables_subpages/Data2ReactorTopGenerationT";
import Data2ReactorTopLifetimeGenerationT from "./pages/tables_subpages/Data2ReactorTopLifetimeGenerationT";
import Data3NuclearGenByCountryT from "./pages/tables_subpages/Data3NuclearGenByCountryT";
import Data5UraniumProductionT from "./pages/tables_subpages/Data5UraniumProuductionT";
import Data5CitiBaseT from "./pages/tables_subpages/Data5CitiBaseT";
import UraniumMarketsTableT from "./pages/tables_subpages/UraniumMarketsTableT";
import DataCountrySubpage from "./pages/data_subpages/DataCountrySubpage";
import Enine from "./pages/essential_subpages/Enine";
import Data5SupplyAvlMap from "./pages/data_subpages/Data5SupplyAvlMap";
import Data2AiDataCenter from "./pages/data_subpages/Data2AiDataCenter";
import { CommunityPostUtilsProvider } from "./context/CommunityPostUtilsContext";
import NewPassword from "./pages/NewPassword";
import Data1UraniumSPAPI from "./pages/data_subpages/Data1UraniumSPAPI";

const App = () => {
  useEffect(() => {
    // Prefetch other pages after Home is loaded
    const prefetchRoutes = () => {
      Main.preload();
      News.preload();
      Investments.preload();
      Essentials.preload();
      Forum.preload();
      NewsPage.preload();
      Eone.preload();
      Etwo.preload();
      Ethree.preload();
      Efour.preload();
      Efive.preload();
      Esix.preload();
      Eseven.preload();
      Eeight.preload();
      Enine.preload();
      Data.preload();
      Calender.preload();
      SignUp.preload();
      LogIn.preload();
      ForgotPassword.preload();
      ForumCategory.preload();
      NewsVideo.preload();
      PressReleasePage.preload();
      PersistLogin.preload();
      RequireAuth.preload();
    };

    // Prefetch routes once the Home component has been loaded
    setTimeout(prefetchRoutes, 5000); // Prefetch after 5 seconds to not block the Home page load
  }, []);

  return (
    <AuthProvider>
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<Main />}>
            <Route
              index
              element={
                <HomeProvider>
                  <HomeLight />
                </HomeProvider>
              }
            />
            <Route
              path="/news"
              element={
                <NewsProvider>
                  <News />
                </NewsProvider>
              }
            />
            <Route
              path="/news/uranium-latest-news"
              element={<UraniumCompanyNewsPage />}
            />
            <Route
              path="/news/uranium-stock-news"
              element={<UraniumStockNewsPage />}
            />
            <Route
              path="/news/uranium-companies-press-release"
              element={<UraniumPressReleaseNewsPage />}
            />

            {/* <Route path="/news/:siteName/:id" element={<NewsPage />} /> */}
            <Route path="/news/:siteName/:id" element={<NewsPageWithAds />} />
            {/* <Route
            path="/news/related-news/:siteName/:id"
            element={<NewsPage />}
          /> */}
            <Route
              path="/news/related-news/:siteName/:id"
              element={<NewsPageWithAds />}
            />

            <Route
              path="/news/press-release/:id"
              element={<PressReleaseDetailPageWithAds />}
            />
            <Route
              path="/news/press-release-related-news/:id"
              element={<PressReleaseDetailPageWithAds />}
            />
            <Route
              path="/news/stocknews/:id"
              element={<StockNewsDetailPageWithAds />}
            />
            <Route
              path="/news/stocks-related-news/:id"
              element={<StockNewsDetailPageWithAds />}
            />

            <Route path="/substacks/:id" element={<SubstackPage />} />
            {/* <Route
            path="/investments"
            element={
              <InvestmentProvider>
                <Investments />
              </InvestmentProvider>
            } */}
            <Route
              path="/investments"
              element={
                <DataProvider>
                  <InvestmentProvider>
                    <Investments />
                  </InvestmentProvider>
                </DataProvider>
              }
            />
            <Route path="/investments/sput-tracker" element={<SputTracker />} />
            <Route path="/essentials" element={<Essentials />} />
            <Route path="/essentials/e1" element={<Eone />} />
            <Route path="/essentials/e2" element={<Etwo />} />
            <Route path="/essentials/e3" element={<Ethree />} />
            <Route path="/essentials/e4" element={<Efour />} />
            <Route path="/essentials/e5" element={<Efive />} />
            <Route path="/essentials/e6" element={<Esix />} />
            <Route path="/essentials/e7" element={<Eseven />} />
            <Route
              path="/essentials/e8"
              element={
                <GlossaryProvider>
                  <Eeight />
                </GlossaryProvider>
              }
            />
            <Route path="/essentials/e9" element={<Enine />} />
            <Route
              path="/data"
              element={
                <DataProvider>
                  <InvestmentProvider>
                    <Data />
                  </InvestmentProvider>
                </DataProvider>
              }
            />
            {/* <Route
              path="/uranium-spot-price"
              element={
                <DataProvider>
                  <Data1USP />
                </DataProvider>
              }
            /> */}
            <Route path="/uranium-spot-price" element={<Data1UraniumSPAPI />} />
            <Route
              path="/bull-market"
              element={
                <DataProvider>
                  <Data1BM />
                </DataProvider>
              }
            />
            <Route
              path="/pjm"
              element={
                <DataProvider>
                  <Data1PJM />
                </DataProvider>
              }
            />
            <Route path="/forward-uranium" element={<Data1ForwardUrnm />} />
            <Route
              path="/supply-sources-of-uranium-us-power-plants"
              element={<Data5SupplyPower />}
            />
            <Route
              path="/supply-uranium-production"
              element={<Data5SupplyUProduction />}
            />
            <Route
              path="/supply-availability-map"
              element={<Data5SupplyAvlMap />}
            />
            <Route
              path="/ai-datacenter-demand"
              element={<Data2AiDataCenter />}
            />

            <Route
              path="/swu"
              element={
                <DataProvider>
                  <Data1SWU />
                </DataProvider>
              }
            />
            <Route
              path="/enrichment-conversion"
              element={
                <DataProvider>
                  <Data1EC />
                </DataProvider>
              }
            />

            {/* Demand database graphs  */}
            <Route
              path="/demand-nuclear-electricity"
              element={
                <DataProvider>
                  <Data2NElectricity />
                </DataProvider>
              }
            />
            <Route
              path="/reactor-under-construction"
              element={<Data2ReactorUConstruction />}
            />
            <Route
              path="/reactor-global-nuclear-generation"
              element={<Data2ReactorGNuclearGen />}
            />
            <Route
              path="/demand-nuclear-reactor"
              element={
                <DataProvider>
                  <Data2NReactor />
                </DataProvider>
              }
            />
            <Route
              path="/reactor-grid-connections"
              element={
                <DataProvider>
                  <Data2GridConnections />
                </DataProvider>
              }
            />
            <Route
              path="/reactor-country-voltage"
              element={
                <DataProvider>
                  <Data2CountryVoltage />
                </DataProvider>
              }
            />
            <Route
              path="/reactor-top-generation"
              element={
                <DataProvider>
                  <Data2TopGeneration />
                </DataProvider>
              }
            />
            <Route
              path="/upcoming-reactor"
              element={
                <DataProvider>
                  <Data2UpcomingR />
                </DataProvider>
              }
            />
            <Route
              path="/projected-electricity-demand"
              element={
                <DataProvider>
                  <Data2ODFProjectedElectricity />
                </DataProvider>
              }
            />
            <Route
              path="/global-policy-initiatives"
              element={
                <DataProvider>
                  <Data2ODFGlobalP />
                </DataProvider>
              }
            />
            <Route
              path="/ai-data-center"
              element={
                <DataProvider>
                  <Data2ODFAiData />
                </DataProvider>
              }
            />
            <Route
              path="/age-of-reactors"
              element={
                <DataProvider>
                  <Data2AgeOfR />
                </DataProvider>
              }
            />
            <Route
              path="/smr-market-size-chart"
              element={<Data6SMRMarketSize />}
            />
            <Route
              path="/uranium-trend-drivers-clean-energy"
              element={<DataUTrendDrivers />}
            />

            {/* calendar  */}
            <Route
              path="/calendar"
              element={
                <CalendarProvider>
                  <Calendar />
                </CalendarProvider>
              }
            />

            <Route
              path="/stock-details/:stockTicker"
              element={<StockDetail />}
            />

            <Route path="/signup" element={<SignUp />} />
            <Route path="/emailsent" element={<EmailSent />} />
            <Route path="/thankyou" element={<ThankYou />} />
            <Route path="/login" element={<LogIn />} />
            <Route path="/forgetpassword" element={<ForgotPassword />} />
            <Route path="/reset-password/:uid/:token" element={<NewPassword />} />

            {/* <Route path="/stock-detail" element={<StockDetail />} /> */}

            <Route
              path="/verify-email/:uidb64/:token"
              element={<VerifyEmail />}
            />
            {/* <Route path="/profile" element={<Profile />} /> */}
            {/* <Route path="/profile" element={<UserDashboard />} /> */}
            <Route
              path="/videos"
              element={
                <NewsVideoProvider>
                  <NewsVideo />
                </NewsVideoProvider>
              }
            />
            <Route
              path="/forum"
              element={
                <CommunityPostUtilsProvider>
                  <SidebarLatestNewsProvider>
                    <Forum />
                  </SidebarLatestNewsProvider>
                </CommunityPostUtilsProvider>
              }
            />
            <Route
              path="/forum/category/:id"
              element={
                <CommunityPostUtilsProvider>
                  <SidebarLatestNewsProvider>
                    <ForumCategory />
                  </SidebarLatestNewsProvider>
                </CommunityPostUtilsProvider>
              }
            />

            <Route
              path="/stock-details/:stockTicker/news/:slug/:newsIndex"
              element={<StockDetailNewsPageWithAds />}
            />
          </Route>

          {/* Protected Routes Wrapper */}
          <Route element={<PersistLogin />}>
            <Route element={<RequireAuth />}>
              <Route path="/profile" element={<UserDashboard />} />
              {/* Add any other protected routes here */}
            </Route>
          </Route>

          <Route path="*" element={<NotFound />} />
          <Route path="/country/:id" element={<DataCountrySubpage />} />

          {/* tables subpages routes  */}
          <Route
            path="/table/recent-grid-connections"
            element={<Data2ReactorRecentGridConnectionsT />}
          />
          <Route
            path="/table/recent-construction-starts"
            element={<Data2ReactorRecentConstructionStartsT />}
          />
          <Route
            path="/table/top-load-factor"
            element={<Data2ReactorTopLoadFactorT />}
          />
          <Route
            path="/table/top-reactor-generation"
            element={<Data2ReactorTopGenerationT />}
          />
          <Route
            path="/table/top-lifetime-generation"
            element={<Data2ReactorTopLifetimeGenerationT />}
          />
          <Route
            path="/table/nuclear-gen-country"
            element={<Data3NuclearGenByCountryT />}
          />
          <Route
            path="/table/uranium-production"
            element={<Data5UraniumProductionT />}
          />
          <Route path="/table/citi-base-table" element={<Data5CitiBaseT />} />

          <Route
            path="/table/uranium-market-table"
            element={<UraniumMarketsTableT />}
          />
        </Routes>
      </Suspense>
    </AuthProvider>
  );
};

export default App;
