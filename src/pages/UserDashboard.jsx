import React, { useState, useEffect } from "react";
import Profile from "./Profile";
import DashboardStocksScreenerTable from "../components/DashboardStocksScreenerTable";
import WishlistTable from "../components/WishlistTable";
import useAxiosPrivate from "../hooks/useAxiosPrivate";
import DashboardWatchListNews from "../components/DashboardWatchListNews";

const UserDashboard = () => {
  const axiosPrivate = useAxiosPrivate();
  const [displayedData, setDisplayedData] = useState([]);
  const [followedStocks, setFollowedStocks] = useState([]);
  const [wishlistLoading, setWishlistLoading] = useState(true);

  const followApiUrl =
    "https://web-production-d96b.up.railway.app/api/followed-stocks/";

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

  console.log(followedStocks);

  // Handle follow/unfollow
  // const handleFollowToggle = async (stockTicker) => {
  //   try {
  //     if (followedStocks.some((stock) => stock.stock_ticker === stockTicker)) {
  //       // Unfollow
  //       const stockToUnfollow = followedStocks.find(
  //         (stock) => stock.stock_ticker === stockTicker
  //       );
  //       await axiosPrivate.delete(`${followApiUrl}${stockToUnfollow.id}/`);
  //       setFollowedStocks((prev) =>
  //         prev.filter((stock) => stock.stock_ticker !== stockTicker)
  //       );
  //     } else {
  //       // Follow
  //       const response = await axiosPrivate.post(followApiUrl, {
  //         stock_ticker: stockTicker,
  //       });
  //       setFollowedStocks((prev) => [...prev, response.data]);
  //     }
  //   } catch (err) {
  //     console.error("Error toggling follow status:", err);
  //   }
  // };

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

  return (
    <div className="">
      <Profile />

      <div className="px-3 md:px-20 pt-10 pb-20 bg-green/10 space-y-12">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl md:text-2xl font-bold mb-4">Watch List</h2>

          <WishlistTable
            followedStocks={followedStocks}
            displayedData={displayedData}
            wishlistLoading={wishlistLoading}
            handleFollowToggle={handleFollowToggle}
          />
        </div>
        {/* New section for Followed Stocks News */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl md:text-2xl font-bold mb-4">
            Watch List News
          </h2>

          <DashboardWatchListNews followedStocks={followedStocks} />
        </div>
        <div>
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl md:text-2xl font-bold mb-4">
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
