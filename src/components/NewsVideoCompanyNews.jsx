const NewsVideoCompanyNews = ({ videos }) => {
  // Helper function to convert a normal YouTube URL to an embeddable URL
  const getEmbedUrl = (url) => {
    let videoId;

    // Handle standard YouTube URL (e.g., https://www.youtube.com/watch?v=ExPyjYoWGyw)
    if (url.includes("youtube.com")) {
      videoId = url.split("v=")[1]?.split("&")[0];
    }

    // Handle shortened YouTube URL (e.g., https://youtu.be/ExPyjYoWGyw)
    else if (url.includes("youtu.be")) {
      videoId = url.split("youtu.be/")[1]?.split("?")[0];
    }

    // Return the embeddable URL or null if the videoId is not found
    return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
  };

  return (
    <div className="bg-zinc-800/30 p-8 rounded-md mb-7">
      <h2 className="frank text-[1rem] md:text-[1.25rem] lg:mb-6 font-semibold inter tracking-tight text-white">
        Uranium Company News
      </h2>

      <div className="mt-7 flex flex-wrap gap-x-6 gap-y-6">
        {videos && videos.length > 0 ? (
          videos.map((item) => (
            <div key={item.id} className="w-[225px]">
              <div className="w-full h-[150px] mb-3">
                {/* Check if video URL is valid and embed it */}
                {getEmbedUrl(item.video_link) ? (
                  <iframe
                    width="100%"
                    height="100%"
                    src={getEmbedUrl(item.video_link)}
                    title={item.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                ) : (
                  <div className="w-full h-full bg-gray-600 flex items-center justify-center">
                    <p className="text-white">Invalid Video URL</p>
                  </div>
                )}
              </div>
              <div className="flex gap-x-2 items-center -mt-1">
                <p className="text-[12px] text-white/30">
                  {item.channel || "Unknown Channel"}
                </p>
                <span className="mt-[-2px] text-white/30"> | </span>
                <p className="text-[12px] text-white/30">
                  {item.upload_date || "Unknown Date"}
                </p>
              </div>
              <h1 className="mt-1 text-[15px] leading-[24px] font-bold text-white/90">
                {item.title || "No Title Available"}
              </h1>
            </div>
          ))
        ) : (
          <p className="text-white/50">No Company News Videos Available</p>
        )}
      </div>
    </div>
  );
};

export default NewsVideoCompanyNews;
