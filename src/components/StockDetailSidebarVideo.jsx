import React from "react";

const StockDetailSidebarVideo = ({ data }) => {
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
  if (!data?.stock_videos || data?.stock_videos.length === 0) {
    return <p></p>;
  }

  return (
    <div className="news-section">
      <ul className="gap-y-6 grid grid-cols-1 gap-3">
        {data?.stock_videos?.slice(0, 1).map((video) => (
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
              <div className="video-thumbnail h-[11.8rem] border border-date/10 w-full rounded-md mb-3 overflow-hidden">
                <img
                  src={getYouTubeThumbnail(video.video_link)}
                  alt={`Thumbnail of ${video.title}`}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg font-semibold text-black1/90 mb-1 leading-6">
                {video.title}
              </h3>
            </a>
            <p className="text-sm text-date mb-1">
              <span className="font-medium">{video.channel_name}</span>
            </p>
            <p className="text-[13.16px] text-date">
              <span className="font-medium">{formatDate(video.date)}</span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StockDetailSidebarVideo;
