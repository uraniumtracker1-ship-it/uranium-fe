// import Main from "./pages/Main";
// import { Routes, Route } from "react-router-dom";
// import Home from "./pages/Home";
// import News from "./pages/News";
// import Investments from "./pages/Investments";
// import Essentials from "./pages/Essentials";
// import Forum from "./pages/Forum";
// import NewsPage from "./pages/NewsPage";
// import Eone from "./pages/essential_subpages/Eone";
// import Etwo from "./pages/essential_subpages/Etwo";
// import Ethree from "./pages/essential_subpages/Ethree";
// import Efour from "./pages/essential_subpages/Efour";
// import Efive from "./pages/essential_subpages/Efive";
// import Esix from "./pages/essential_subpages/Esix";
// import Eseven from "./pages/essential_subpages/Eseven";
// import Eeight from "./pages/essential_subpages/Eeight";
// import Data from "./pages/Data";
// import Calender from "./pages/Calender";
// import SignUp from "./pages/SignUp";
// import LogIn from "./pages/LogIn";
// import ForgotPassword from "./pages/ForgetPassword";
// import { HomeProvider } from "./context/HomeContext";
// import { NewsProvider } from "./context/NewsContext";
// import { InvestmentProvider } from "./context/InvestmentContext";
// import { DataProvider } from "./context/DataContext";
// import { CalendarProvider } from "./context/CalendarContext";
// import { GlossaryProvider } from "./context/GlossaryContext";
// import RequireAuth from "./components/RequireAuth";
// import PersistLogin from "./components/PersistLogin";
// import { useLoader } from "./hooks/useLoader";
// import Loader from "./components/Loader";
// import ForumCategory from "./pages/ForumCategory";
// import NewsVideo from "./pages/NewsVideo";
// import PressReleasePage from "./pages/PressReleasePage";
// import { NewsVideoProvider } from "./context/NewsVideoContext";

// const App = () => {
//   const { loading } = useLoader();

//   if (loading) {
//     return <Loader />;
//   }

//   return (
//     <div>
//       <Routes>
//         <Route path="/" element={<Main />}>
//           <Route
//             index
//             element={
//               <HomeProvider>
//                 <Home />
//               </HomeProvider>
//             }
//           />
//           <Route
//             path="/news"
//             element={
//               <NewsProvider>
//                 <News />
//               </NewsProvider>
//             }
//           />
//           <Route path="/news/:siteName/:id" element={<NewsPage />} />
//           <Route
//             path="/news/press-release/:id"
//             element={<PressReleasePage />}
//           />
//           <Route
//             path="/investments"
//             element={
//               <InvestmentProvider>
//                 <Investments />
//               </InvestmentProvider>
//             }
//           />
//           <Route
//             path="/essentials"
//             element={
//               <div>
//                 <Essentials />
//               </div>
//             }
//           />
//           <Route path="/essentials/e1" element={<Eone />} />
//           <Route path="/essentials/e2" element={<Etwo />} />
//           <Route path="/essentials/e3" element={<Ethree />} />
//           <Route path="/essentials/e4" element={<Efour />} />
//           <Route path="/essentials/e5" element={<Efive />} />
//           <Route path="/essentials/e6" element={<Esix />} />
//           <Route path="/essentials/e7" element={<Eseven />} />
//           <Route
//             path="/essentials/e8"
//             element={
//               <GlossaryProvider>
//                 {" "}
//                 <Eeight />
//               </GlossaryProvider>
//             }
//           />

//           <Route
//             path="/data"
//             element={
//               <DataProvider>
//                 <Data />
//               </DataProvider>
//             }
//           />
//           <Route
//             path="/calender"
//             element={
//               <CalendarProvider>
//                 <Calender />
//               </CalendarProvider>
//             }
//           />
//           <Route
//             path="/signup"
//             element={
//               <div>
//                 <SignUp />
//               </div>
//             }
//           />
//           <Route
//             path="/login"
//             element={
//               <div>
//                 <LogIn />
//               </div>
//             }
//           />
//           <Route
//             path="/forgetpassword"
//             element={
//               <div>
//                 <ForgotPassword />
//               </div>
//             }
//           />
//           <Route
//             path="/videos"
//             element={
//               <NewsVideoProvider>
//                 <NewsVideo />
//               </NewsVideoProvider>
//             }
//           />

//           <Route path="/forum" element={<Forum />} />

//           <Route path="/category/:id" element={<ForumCategory />} />
//         </Route>

//         {/* to persist login when user hard refreshes */}
//         <Route element={<PersistLogin />}>
//           {/* to protect routes that need authentication */}
//           <Route element={<RequireAuth />}>
//             {/* put protected routes in here and implement role based access in require auth if any */}

//           </Route>
//         </Route>
//       </Routes>
//     </div>
//   );
// };

// export default App;

import { Suspense, lazy, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home"; // Home is excluded from lazy loading
import Loader from "./components/Loader";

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
const ForumCategory = lazy(() => import("./pages/ForumCategory"));
const NewsVideo = lazy(() => import("./pages/NewsVideo"));
const PressReleasePage = lazy(() => import("./pages/PressReleasePage"));
const PersistLogin = lazy(() => import("./components/PersistLogin"));
const RequireAuth = lazy(() => import("./components/RequireAuth"));

// Context Providers
import { HomeProvider } from "./context/HomeContext";
import { NewsProvider } from "./context/NewsContext";
import { InvestmentProvider } from "./context/InvestmentContext";
import { DataProvider } from "./context/DataContext";
import { CalendarProvider } from "./context/CalendarContext";
import { GlossaryProvider } from "./context/GlossaryContext";
import { NewsVideoProvider } from "./context/NewsVideoContext";
import Data1USP from "./pages/data_subpages/Data1USP";
import Data1BM from "./pages/data_subpages/Data1BM";
import Data1PJM from "./pages/data_subpages/Data1PJM";
import Data1SWU from "./pages/data_subpages/Data1SWU";
import Data1NE from "./pages/data_subpages/Data1NE";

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
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route path="/" element={<Main />}>
          <Route
            index
            element={
              <HomeProvider>
                <Home />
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
          <Route path="/news/:siteName/:id" element={<NewsPage />} />
          <Route
            path="/news/press-release/:id"
            element={<PressReleasePage />}
          />
          <Route
            path="/investments"
            element={
              <InvestmentProvider>
                <Investments />
              </InvestmentProvider>
            }
          />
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
          <Route
            path="/data"
            element={
              <DataProvider>
                <Data />
              </DataProvider>
            }
          />
          <Route
            path="/uranium-spot-price"
            element={
              <DataProvider>
                <Data1USP />
              </DataProvider>
            }
          />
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
          <Route
            path="/swu"
            element={
              <DataProvider>
                <Data1SWU />
              </DataProvider>
            }
          />
          <Route
            path="/nuclear-electricity"
            element={
              <DataProvider>
                <Data1NE />
              </DataProvider>
            }
          />
          <Route
            path="/calendar"
            element={
              <CalendarProvider>
                <Calendar />
              </CalendarProvider>
            }
          />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<LogIn />} />
          <Route path="/forgetpassword" element={<ForgotPassword />} />
          <Route
            path="/videos"
            element={
              <NewsVideoProvider>
                <NewsVideo />
              </NewsVideoProvider>
            }
          />
          <Route path="/forum" element={<Forum />} />
          <Route path="/category/:id" element={<ForumCategory />} />
        </Route>

        {/* to persist login when user hard refreshes */}
        <Route element={<PersistLogin />}>
          {/* to protect routes that need authentication */}
          <Route element={<RequireAuth />}>
            {/* Protected routes go here */}
          </Route>
        </Route>
      </Routes>
    </Suspense>
  );
};

export default App;
