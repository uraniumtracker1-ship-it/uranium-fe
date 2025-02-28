import { useState, useRef, useEffect } from "react";
import { FaPlay } from "react-icons/fa6";
import SEO from "./SEO";

const NewsVideoFeatured = ({ videos }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentVideoUrl, setCurrentVideoUrl] = useState(null);
  const modalRef = useRef(null);

  // Helper function to convert a normal YouTube URL to an embeddable URL
  const getEmbedUrl = (url) => {
    const videoId = url.split("v=")[1]?.split("&")[0];
    return `https://www.youtube.com/embed/${videoId}`;
  };

  // Helper function to get YouTube thumbnail URL
  const getThumbnailUrl = (url) => {
    const videoId = url.split("v=")[1]?.split("&")[0];
    return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
  };

  // Open modal and set current video URL
  const openModal = (videoUrl) => {
    setCurrentVideoUrl(videoUrl);
    setIsModalOpen(true);
  };

  // Close modal
  const closeModal = () => {
    setIsModalOpen(false);
    setCurrentVideoUrl(null);
  };

  // Close modal if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        closeModal();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="bg-green2/10 p-8 rounded-md mb-7">
      {/* <SEO
        title="Featured Uranium Videos | Expert Insights & Market Analysis"
        description="Watch featured uranium videos covering expert insights, industry analysis, and exclusive market updates from top professionals in the nuclear sector."
        keywords="Featured uranium videos, Uranium market analysis, Nuclear industry insights, Expert discussions, Uranium investment, Market trends"
        path="/videos/featured"
      /> */}

      <h2 className="text-[1rem] md:text-[1.25rem] lg:mb-6 font-semibold tracking-tight text-black1/90">
        Featured
      </h2>

      <div className="mt-7 flex justify-center sm:justify-between flex-wrap gap-x-6 gap-y-8">
        {videos && videos.length > 0 ? (
          videos.map((item) => (
            <div
              key={item.id}
              className="w-[241px] cursor-pointer"
              onClick={() => openModal(item.video_link)}
            >
              <div
                className="w-full h-[133px] mb-3 bg-cover bg-center rounded-lg"
                style={{
                  backgroundImage: `url(${getThumbnailUrl(item.video_link)})`,
                }}
              >
                {/* Optional overlay play icon */}
                <div className="flex items-center justify-center w-full h-full bg-black1 bg-opacity-30 rounded-lg">
                  <span className="text-white text-xl">
                    <FaPlay />
                  </span>
                </div>
              </div>
              <div className="flex gap-x-2 items-center -mt-1">
                <p className="text-[12px] text-date">
                  {item.channel_name || ""}
                </p>
                <span className="mt-[-6px] text-date"> | </span>
                <p className="text-[12px] text-date">{item.date || ""}</p>
              </div>
              <h1 className="mt-[3px] text-[15px] leading-[24px] font-medium text-black1/90">
                {item.title || ""}
              </h1>
            </div>
          ))
        ) : (
          <p className="text-black1/90">No Featured Videos Available</p>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black1 bg-opacity-70 z-50">
          <div
            ref={modalRef}
            className="relative w-[70vw] h-[70vh] bg-white p-1 rounded-lg"
          >
            <iframe
              width="100%"
              height="100%"
              src={getEmbedUrl(currentVideoUrl)}
              title="Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
            <button
              onClick={closeModal}
              className="absolute top-4 right-3 text-white text-sm font-bold"
            >
              ✕
            </button>
            <button
              onClick={() =>
                document.fullscreenElement
                  ? document.exitFullscreen()
                  : modalRef.current.requestFullscreen()
              }
              className="absolute top-2 left-2 text-black1 text-xl font-bold"
            >
              ⛶
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default NewsVideoFeatured;
