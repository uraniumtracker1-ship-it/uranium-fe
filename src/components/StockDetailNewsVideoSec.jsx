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

  // Function to extract video ID from YouTube URL
  const getYouTubeThumbnail = (videoLink) => {
    const url = new URL(videoLink);
    const videoId = url.searchParams.get("v");
    return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
  };

  // Check if the data is available
  if (!data?.stock_videos || data?.stock_videos.length <= 1) {
    return <p>&nbsp; No videos available</p>;
  }

  return (
    <div className="news-section">
      <h2 className="flex frank items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/90 capitalize border-b border-black1/20 pb-2 mb-5">
        Stock Videos
      </h2>

      <ul className="gap-y-6 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {data?.stock_videos?.slice(1).map((video) => (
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
              <div className="video-thumbnail h-36 w-full rounded-md mb-2 overflow-hidden bg-transparent">
                <img
                  src={getYouTubeThumbnail(video.video_link)}
                  alt={`Thumbnail of ${video.title}`}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-[17px] font-semibold text-black1/90 mb-1 leading-5">
                {video.title}
              </h3>
            </a>
            <p className="text-[13.2px] text-date mb-">
              <span className="font-medium">{video.channel_name}</span>
            </p>
            <p className="text-[13px] text-date">
              <span className="font-medium">{formatDate(video.date)}</span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StockDetailNewsVideoSec;
