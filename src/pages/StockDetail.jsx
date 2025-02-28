import { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useAxiosPrivate from "../hooks/useAxiosPrivate";
import StockDetailNewsVideoSec from "../components/StockDetailNewsVideoSec";
import Footer from "../components/Footer";
import StockDetailChart2 from "../components/StockDetailChart2";
import MostFollowed from "../components/StockDetailMostFollowed";
import StockDetailSidebarVideo from "../components/StockDetailSidebarVideo";
import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import HomeLAdvertis from "../components/HomeLAdvertis";
import UraniumLiveSpotPrice from "../components/UraniumLiveSpotPrice";
import StockDetailInsiderTransaction from "../components/StockDetailInsiderTransaction";
import StockDetailInsiderTransactionUS from "../components/StockDetailInsiderTransactionUS";
import StockDetailsProfile from "../components/StockDetailsProfile";
import StockDetailsFinancials from "../components/StockDetailsFinancials";
import StockDetailsTechAnalysis from "../components/StockDetailsTechAnalysis";
import StockDetailsNewsTV from "../components/StockDetailsNewsTV";
import StockDetailInsiderTransactionCanada from "../components/StockDetailInsiderTransactionCanada";
import { FOLLOWED_STOCKS, STOCK_TICKER_DETAIL } from "../api/uraniumAPI";
import SEO from "../components/SEO";

const formatNumber = (value) => {
  if (value >= 1e9) {
    return (value / 1e9).toFixed(2) + "B";
  } else if (value >= 1e6) {
    return (value / 1e6).toFixed(2) + "M";
  } else if (value >= 1e3) {
    return (value / 1e3).toFixed(2) + "K";
  }
  return value.toString();
};

const TradingViewWidget = ({ ticker }) => {
  console.log(ticker);
  const containerRef = useRef(null);

  useEffect(() => {
    const script = document.createElement("script");
    script.type = "text/javascript";
    script.async = true;
    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-symbol-info.js";
    script.innerHTML = JSON.stringify({
      symbol: ticker, // Pass the ticker dynamically
      width: "100%",
      height: 200,
      locale: "en",
      colorTheme: "light",
      isTransparent: false,
    });

    if (containerRef.current) {
      // Clear previous widget and add the new one
      containerRef.current.innerHTML = "";
      containerRef.current.appendChild(script);
    }

    // Cleanup function to avoid multiple widgets
    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = "";
      }
    };
  }, [ticker]);

  return (
    <div className="tradingview-widget-container" ref={containerRef}>
      <div className="tradingview-widget-container__widget"></div>
      <div className="tradingview-widget-copyright">
        <a
          href="https://www.tradingview.com/"
          rel="noopener nofollow"
          target="_blank"
        >
          <span className="blue-text">Track all markets on TradingView</span>
        </a>
      </div>
    </div>
  );
};

const StockDetail = () => {
  const { stockTicker } = useParams();
  const navigate = useNavigate();
  const axiosPrivate = useAxiosPrivate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [isFollowed, setIsFollowed] = useState(false);
  const [followedStockId, setFollowedStockId] = useState(null);

  const dailyTradingData =
    data?.stock_chart?.stock_data?.daily_trading_data || [];
  const lastDailyReturn =
    dailyTradingData.length > 0
      ? dailyTradingData[dailyTradingData.length - 1]?.daily_return
      : "N/A";

  const followApiUrl = FOLLOWED_STOCKS;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`${STOCK_TICKER_DETAIL}${stockTicker}`);
        if (!response.ok) {
          throw new Error("Stock data not found");
        }
        const result = await response.json();
        setData(result);
        setError(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [stockTicker]);

  useEffect(() => {
    const checkFollowStatus = async () => {
      try {
        const response = await axiosPrivate.get(followApiUrl);
        const followedStock = response.data.find(
          (stock) => stock.stock_ticker === stockTicker
        );
        setIsFollowed(!!followedStock);
        if (followedStock) {
          setFollowedStockId(followedStock.id);
        }
      } catch (error) {
        if (error?.response?.status === 401) {
          setIsFollowed(false);
          setFollowedStockId(null);
        } else {
          console.error("Error checking follow status:", error);
        }
      }
    };

    checkFollowStatus();
  }, [stockTicker, axiosPrivate]);

  const handleFollowToggle = async () => {
    try {
      const response = await axiosPrivate.get(followApiUrl);

      if (!response.data) {
        navigate("/login");
        return;
      }

      if (isFollowed) {
        await axiosPrivate.delete(`${followApiUrl}${followedStockId}/`);
        setIsFollowed(false);
        setFollowedStockId(null);
      } else {
        const response = await axiosPrivate.post(followApiUrl, {
          stock_ticker: stockTicker,
        });
        setIsFollowed(true);
        setFollowedStockId(response.data.id);
      }
    } catch (error) {
      if (error?.response?.status === 401) {
        navigate("/login");
      } else {
        console.error("Error toggling follow status:", error);
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div>
        <Navbar />
        <div className="min-h-screen flex flex-col items-center justify-center gap-4 px-4">
          <div className="text-center">
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">
              Stock Not Found
            </h2>
            <p className="text-gray-600">
              We couldn't find any data for the stock ticker "{stockTicker}"
            </p>
          </div>
          <button
            onClick={() => navigate(-1)}
            className="px-4 py-2 bg-green text-white rounded-md hover:bg-green2 transition-colors"
          >
            Go Back
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div>
      <SEO
        title={`Stock Details - ${data.stock_chart.stock_data.symbol} (${data.stock_chart.stock_data.company_info.name})`}
        description={`Get the latest details on ${data.stock_chart.stock_data.symbol}, including market trends, price movements, and expert analysis on uranium investments.`}
        keywords={`Uranium stock news, ${data.stock_chart.stock_data.symbol} analysis, Uranium market trends, Uranium investment insights, Nuclear energy stocks, Uranium price updates, Uranium trading analysis`}
        path={`/stock-details/${data.stock_chart.stock_data.symbol}`}
      />

      <Navbar />
      <UraniumLiveSpotPrice />
      <div className="flex flex-col lg:flex-row justify-between px-2 lg:px-12 my-10 pb-20 mt-[1.2rem]">
        <div className="w-full  lg:w-[75%] flex flex-col gap-y-8 border border-gray-200 rounded-md p-6">
          <div className="flex flex-col gap-y-2">
            <p className="text-[12.5px] text-date">
              {data.stock_detail.stock_exchange} ·{" "}
              {data.stock_detail.stock_country}
            </p>
            <div className="flex items-center gap-x-4 border-b border-black1/10 pb-2">
              <h1 className="text-2xl font-semibold text-black1/90">
                {data.stock_chart.stock_data.company_info.name} (
                {data.stock_chart.stock_data.symbol})
              </h1>
              <button
                onClick={handleFollowToggle}
                className={`px-3 py-1 rounded-md text-sm font-medium ${
                  isFollowed
                    ? "bg-green hover:bg-green2 text-white"
                    : "bg-gray-200 hover:bg-gray-300 text-gray-700"
                }`}
              >
                {isFollowed ? "Following" : "Follow"}
              </button>
            </div>
          </div>

          <div className="flex justify-between items-center border-date/20 pb-7 border-b">
            <TradingViewWidget
              ticker={`${data.stock_detail.tv_exchange}:${data.stock_detail.tv_ticker}`}
            />
          </div>

          <div className="-my-1">
            <StockDetailChart2
              ticker={`${data.stock_detail.tv_exchange}:${data.stock_detail.tv_ticker}`}
            />
          </div>
          <div className="my-1">
            <StockDetailsProfile
              ticker={`${data.stock_detail.tv_exchange}:${data.stock_detail.tv_ticker}`}
            />
          </div>
          <div className="my-1">
            <StockDetailsFinancials
              ticker={`${data.stock_detail.tv_exchange}:${data.stock_detail.tv_ticker}`}
            />
          </div>

          <div className="my-3">
            {(() => {
              const transactions = data.insider_transactions || [];
              const country =
                transactions.length > 0 ? transactions[0]?.country : null;

              return country === "US" ? (
                <StockDetailInsiderTransactionUS
                  data={data.insider_transactions}
                />
              ) : country === "Canada" ? (
                <StockDetailInsiderTransactionCanada
                  // ticker={data.stock_chart.stock_data.symbol}
                  data={data.insider_transactions}
                />
              ) : (
                <StockDetailInsiderTransaction
                  data={data.insider_transactions}
                />
              );
            })()}
          </div>

          <div className="my-3">
            <StockDetailNewsVideoSec data={data} />
          </div>
        </div>

        <div className="w-full  lg:w-[23%] flex flex-col gap-y-[2rem]">
          <div className="-mt-4">
            <HomeLAdvertis />
          </div>
          <StockDetailsTechAnalysis
            ticker={`${data.stock_detail.tv_exchange}:${data.stock_detail.tv_ticker}`}
          />

          <StockDetailSidebarVideo data={data} />

          <div className="p-2 border border-date/20">
            <h2 className="text-[0.9rem] font-bold text-black1/80 border-b pb-2 mb-6">
              Most Followed Stocks
            </h2>
            <MostFollowed />
          </div>
          <StockDetailsNewsTV />
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default StockDetail;
