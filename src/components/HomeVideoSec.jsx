import { useContext, useState } from "react";
import { VideoContext } from "../context/VideoContext";
import Loader from "../components/Loader";
import { FaPlay } from "react-icons/fa6";

const LiveIndicator = () => (
  <div className="inline-flex items-center bg-red-600 rounded-sm py-2 px-4 shadow-md">
    <span className="text-white font-semibold text-xs mr-1.5">LIVE</span>
    <span className="relative flex h-2 w-2">
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
      <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
    </span>
  </div>
);

const YouTubeVideos = () => {
  const { data, loading, error } = useContext(VideoContext);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState("");

  // If loading, show loader
  if (loading) {
    return <Loader />;
  }

  // If there's an error or no data, treat it as no data available
  if (
    error ||
    !data ||
    !data.videos ||
    !Array.isArray(data.videos) ||
    data.videos.length === 0
  ) {
    return (
      <div className="py-2 -mt-8 px-4 sm:px-6 md:px-8 lg:px-20 overflow-x-hidden">
        <p className="mt-3 text-white/70 font-normal">
          Video data is unavailable at the moment!
        </p>
      </div>
    );
  }

  const mainVideo = data.videos[0];
  const sideVideos = data.videos.slice(1, 5);

  // Helper function to generate YouTube embed link
  const getYouTubeEmbedLink = (link) => {
    const videoId = new URL(link).searchParams.get("v");
    return `https://www.youtube.com/embed/${videoId}`;
  };

  // Helper function to generate YouTube thumbnail link
  const getYouTubeThumbnailLink = (link) => {
    const videoId = new URL(link).searchParams.get("v");
    return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
  };

  // Handler to open modal
  const openModal = (link) => {
    setSelectedVideo(getYouTubeEmbedLink(link));
    setModalOpen(true);
  };

  // Handler to close modal
  const closeModal = () => {
    setModalOpen(false);
    setSelectedVideo("");
  };

  // Close modal when clicking outside of it
  const handleOutsideClick = (e) => {
    if (e.target.classList.contains("fixed")) {
      closeModal();
    }
  };

  // Function to check if the video is live
  const isLive = (publish_time, duration) => {
    return publish_time === 0 && duration === 0;
  };

  return (
    <div className=" bg-black1 py-12 -mt-8 sm:py-16 md:py-24 px-4 sm:px-6 md:px-8 lg:px-20 overflow-x-hidden">
      <div className="mb-8 py-4 lg:py-10 trending-section">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-5 sm:mb-10 title-section">
          <h2 className="ml-0 flex items-center text-base sm:text-lg md:text-xl lg:text-2xl frank mb-4 sm:mb-0 font-semibold text-white capitalize">
            <i className="ri-menu-4-fill text-lime2 font-bold text-xl mr-3"></i>
            Latest Uranium Videos
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row lg:space-x-6">
          {/* Main Video */}
          {mainVideo && (
            <div className="group rounded-lg block w-full lg:w-2/3 mb-6 lg:mb-0 relative cursor-pointer overflow-hidden main-video">
              <div className="relative">
                <img
                  className="w-full h-[320px] md:h-80 lg:h-[535px] rounded-lg object-cover"
                  src={getYouTubeThumbnailLink(mainVideo.link)}
                  alt={mainVideo.title}
                  onClick={() => openModal(mainVideo.link)}
                />
                <button
                  onClick={() => openModal(mainVideo.link)}
                  className="absolute inset-0 flex justify-center items-center bg-black1 bg-opacity-30"
                >
                  <span className="text-white text-4xl">
                    <FaPlay />
                  </span>
                </button>
                <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-black1/60 to-transparent pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-opacity-75 text-content">
                  <span className="bg-lime1 text-black font-semibold text-[10px] md:text-xs px-2 py-1 uppercase">
                    {mainVideo.channel}
                  </span>
                  <h2 className="text-xl md:text-2xl font-medium md:font-semibold pr-6 mt-4 leading-[22px] md:leading-[35px] hover:text-lime1 transition-colors duration-300">
                    {mainVideo.title}
                  </h2>

                  {/* Updated LIVE indicator for main video */}
                  {isLive(mainVideo.publish_time, mainVideo.duration) ? (
                    <div className="mt-4">
                      <LiveIndicator />
                    </div>
                  ) : (
                    <p className="text-[12.5px] md:text-[13.5px] lato text-white/80 mt-5 pointer-events-none">
                      {mainVideo.publish_time} | {mainVideo.views}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Side Videos */}
          <div className="w-full lg:w-1/3 space-y-4 sm:space-y-7 side-videos mt-5 md:mt-0 rounded-lg">
            {sideVideos?.map((vid, index) => (
              <div
                key={index}
                className="relative flex flex-col sm:flex-row items-start sm:items-center sm:space-x-4 rounded-lg cursor-pointer group side-video"
              >
                <div className="relative w-full sm:w-auto flex-shrink-0">
                  <img
                    className="w-full rounded-lg sm:w-24 sm:h-20 md:w-32 md:h-[112px] opacity-70 object-cover group-hover:opacity-40 transition-all duration-500"
                    src={getYouTubeThumbnailLink(vid.link)}
                    alt={vid.title}
                    onClick={() => openModal(vid.link)}
                  />
                  <button
                    onClick={() => openModal(vid.link)}
                    className="absolute inset-0 flex justify-center items-center bg-black1 bg-opacity-50"
                  >
                    <span className="text-white text-xl">
                      <FaPlay />
                    </span>
                  </button>
                </div>
                <div className="mt-2 sm:mt-0 sm:ml-4 flex-1 space-y-2">
                  <h4 className="text-[13px] sm:text-base md:text-[16px] font-medium md:font-semibold leading-tight line-clamp-2 frank text-white/90 hover:text-lime1 transition-colors duration-300">
                    {vid.title}
                  </h4>

                  {/* Updated LIVE indicator for side videos */}
                  {isLive(vid.publish_time, vid.duration) ? (
                    <LiveIndicator />
                  ) : (
                    <div className="flex items-center text-[10px] md:text-xs text-gray-500 space-x-2">
                      <span>{vid.channel}</span>
                      <span>|</span>
                      <span>{vid.publish_time}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Modal */}
        {modalOpen && (
          <div
            className="fixed inset-0 flex items-center justify-center z-50 bg-black1 bg-opacity-70"
            onClick={handleOutsideClick}
          >
            <div className="relative w-[90%] md:w-[60%] lg:w-[70%] h-[60%] md:h-[70%]">
              <button
                onClick={closeModal}
                className="absolute top-2 right-2 text-white text-2xl"
              >
                &times;
              </button>
              <iframe
                className="w-full h-full"
                src={selectedVideo}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default YouTubeVideos;
