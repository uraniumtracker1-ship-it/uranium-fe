const NewsVideoPodcasts = ({ videos }) => {
  console.log(videos);
  // Helper function to convert a normal YouTube URL to an embeddable URL
  const getEmbedUrl = (url) => {
    const videoId = url.split("v=")[1]?.split("&")[0];
    return videoId ? `https://www.youtube.com/embed/${videoId}` : null; // Return null if videoId is not found
  };

  return (
    <div className="bg-zinc-800/30 p-8 rounded-md mb-7">
      <h2 className="frank text-[1rem] md:text-[1.25rem] lg:mb-6 font-semibold inter tracking-tight text-white">
        Podcasts
      </h2>

      <div className="mt-7 flex flex-wrap gap-x-6 gap-y-6">
        {videos && videos.length > 0 ? (
          videos.map((item) => (
            <div key={item.id} className="w-[225px]">
              <div className="w-full h-[150px] mb-3">
                {/* Embed YouTube video */}
                <iframe
                  width="100%"
                  height="100%"
                  src={getEmbedUrl(item.video_link)} // Convert URL to embeddable YouTube link
                  title={item.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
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
          <p className="text-white/50">No Podcasts Available</p>
        )}
      </div>
    </div>
  );
};

export default NewsVideoPodcasts;
