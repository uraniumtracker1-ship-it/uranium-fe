import { useState, useEffect } from "react";

const HomeTweets = () => {
  const [tweetsData, setTweetsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Function to format the date from API
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  // Fetch data from API
  useEffect(() => {
    const fetchTweets = async () => {
      try {
        const response = await fetch(
          "https://web-production-d96b.up.railway.app/api/twitter-data/"
        ); // Replace with your API endpoint
        if (!response.ok) {
          throw new Error("Failed to fetch tweets data");
        }
        const data = await response.json();
        setTweetsData(data);
      } catch (error) {
        console.error("Error fetching tweets data:", error);
        setError("Failed to load tweets. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchTweets();
  }, []);

  return (
    <div className="w-full lg:w-[42%] h-full tweets overflow-hidden">
      <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-6 lg:mb-12 font-medium text-white capitalize">
        <i className="ri-menu-4-fill text-lime1 text-bold text-xl mr-2"></i>
        Latest Uranium Tweets
      </h2>

      <div className="flex flex-col gap-y-4">
        {loading ? (
          <p className="text-white">Loading...</p>
        ) : error ? (
          <p className="text-red-500">{error}</p>
        ) : Array.isArray(tweetsData) && tweetsData.length > 0 ? (
          tweetsData.slice(0, 5).map((tweet) => (
            <div
              key={tweet.id}
              className="bg-zinc-800/30 rounded-lg p-5 w-full h-fit"
            >
              <div className="flex items-center gap-x-2">
                <img
                  src={
                    tweet.images == null
                      ? "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQNvWDvQb_rCtRL-p_w329CtzHmfzfWP0FIw&s"
                      : tweet.images
                  }
                  className="w-8 h-8 object-cover rounded-full"
                  alt=""
                />
                <p className="text-[13px] text-white/60">@{tweet.user_id}</p>
              </div>
              <h1 className="mt-3 text-[16px] lato text-white/95">
                {tweet.tweet}
              </h1>
              <p className="mt-3 text-white/30 text-[12px]">
                {formatDate(tweet.post_date)}
              </p>
            </div>
          ))
        ) : (
          <p className="text-white">No data available</p>
        )}
      </div>
    </div>
  );
};

export default HomeTweets;
