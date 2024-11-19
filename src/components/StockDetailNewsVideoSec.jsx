import React from "react";

const StockDetailNewsVideoSec = ({ data }) => {
  // Function to format the date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  // Check if the data is available
  if (!data?.stock_videos || data?.stock_videos.length === 0) {
    return <p> &nbsp; No videos available</p>;
  }

  return (
    <div className="news-section">
      <h2 className="flex frank items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/90 capitalize border-b border-black1/20 pb-2 mb-5">
        Stock Videos
      </h2>

      <ul className="gap-y-6 grid grid-cols-1 gap-3">
        {data?.stock_videos?.slice(0,1).map((video) => (
          <li
            key={video.id}
            className="video-card rounded-lg hover:opacity-90 transition-shadow duration-300"
          >
            <a
              href={video.video_link}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <div className="video-thumbnail h-64 w-full bg-gray-200 flex items-center justify-center rounded-md mb-4">
                {/* Placeholder for video thumbnail */}
                <span className="text-sm text-gray-500">Video Thumbnail</span>
              </div>
              <h3 className="text-lg font-semibold text-black1/90 mb-2">
                {video.title}
              </h3>
            </a>
            <p className="text-sm text-date mb-1">
              Channel: <span className="font-medium">{video.channel_name}</span>
            </p>
            <p className="text-sm text-date">
              Date:{" "}
              <span className="font-medium">{formatDate(video.date)}</span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StockDetailNewsVideoSec;
