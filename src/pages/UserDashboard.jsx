import React, { useState, useEffect } from "react";
import Profile from "./Profile";
import DashboardStocksScreenerTable from "../components/DashboardStocksScreenerTable";
import WishlistTable from "../components/WishlistTable";
import useAxiosPrivate from "../hooks/useAxiosPrivate";
import DashboardWatchListNews from "../components/DashboardWatchListNews";
import DashboardWatchListPressReleaseNews from "../components/DashboardWatchListPressReleaseNews";
import { FOLLOWED_STOCKS } from "../api/uraniumAPI";
import SEO from "../components/SEO";

const UserDashboard = () => {
  const axiosPrivate = useAxiosPrivate();
  const [displayedData, setDisplayedData] = useState([]);
  const [followedStocks, setFollowedStocks] = useState([]);
  const [wishlistLoading, setWishlistLoading] = useState(true);

  const followApiUrl = FOLLOWED_STOCKS;

  // Fetch followed stocks
  const fetchFollowedStocks = async () => {
    try {
      const response = await axiosPrivate.get(followApiUrl);
      setFollowedStocks(response.data);
      setWishlistLoading(false);
    } catch (err) {
      console.error("Error fetching followed stocks:", err);
      setWishlistLoading(false);
    }
  };

  // console.log(followedStocks);

  const handleFollowToggle = async (stockTicker) => {
    try {
      // Determine if the stock is currently followed
      const isCurrentlyFollowed = followedStocks.some(
        (stock) => stock.stock_ticker === stockTicker
      );

      if (isCurrentlyFollowed) {
        // Find the stock to unfollow
        const stockToUnfollow = followedStocks.find(
          (stock) => stock.stock_ticker === stockTicker
        );

        if (stockToUnfollow) {
          // Optimistic UI update - remove stock immediately
          const updatedFollowedStocks = followedStocks.filter(
            (stock) => stock.stock_ticker !== stockTicker
          );

          // Update state immediately
          setFollowedStocks((prevStocks) =>
            prevStocks.filter((stock) => stock.stock_ticker !== stockTicker)
          );

          // Backend deletion
          await axiosPrivate.delete(`${followApiUrl}${stockToUnfollow.id}/`);
        }
      } else {
        // Follow logic
        const response = await axiosPrivate.post(followApiUrl, {
          stock_ticker: stockTicker,
        });

        // Add new followed stock to state
        setFollowedStocks((prevStocks) => [...prevStocks, response.data]);
      }
    } catch (err) {
      console.error("Error toggling follow status:", err);
      // Optional: Add user-friendly error handling or notification
    }
  };

  useEffect(() => {
    fetchFollowedStocks();
  }, []);

  console.log(displayedData);

  return (
    <div className="">
      <SEO
        title="Dashboard | Stock Screener, Watchlist, News & Press Releases"
        description="Access your personalized dashboard with a powerful stock screener, real-time watchlist, latest market news, and press releases. Stay informed and make smarter investment decisions."
        keywords="Stock screener, Watchlist, Market news, Press releases, Investment dashboard, Financial insights, Stock market updates"
        path="/profile"
      />

      <Profile />

      <div className="px-3 md:px-10 lg:px-20 pt-10 pb-20 bg-green/10 space-y-12">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg md:text-xl font-bold mb-4">Your Elite Watch List</h2>

          <WishlistTable
            followedStocks={followedStocks}
            displayedData={displayedData}
            wishlistLoading={wishlistLoading}
            handleFollowToggle={handleFollowToggle}
          />
        </div>
        {/* New section for Followed Stocks News */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg md:text-xl font-bold mb-4">Exclusive Watch List Intelligence</h2>

          <DashboardWatchListNews followedStocks={followedStocks} />
        </div>
        {/* Watchlist press release news */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg md:text-xl font-bold mb-4">
            Watch List Press Release News
          </h2>

          <DashboardWatchListPressReleaseNews followedStocks={followedStocks} />
        </div>
        <div>
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg md:text-xl font-bold mb-4">
              Stocks Screener
            </h2>
            <DashboardStocksScreenerTable
              followedStocks={followedStocks}
              handleFollowToggle={handleFollowToggle}
              onDataLoad={setDisplayedData}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
