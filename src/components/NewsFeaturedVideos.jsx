import { useEffect, useState } from "react";
import Loader from "./Loader";
import { FaPlay } from "react-icons/fa6";
import { VIDEOS } from "../api/uraniumAPI";

const FeaturedVideos = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState("");

  // Fetch data from API
  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const response = await fetch(VIDEOS);
        const result = await response.json();
        const filteredVideos = result.filter(
          (video) =>
            video.video_category === "Featured" ||
            video.video_category === "featured",
        );

        setData(filteredVideos);
      } catch (err) {
        setError(err.message || "An error occurred while fetching videos.");
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, []);

  // Helper functions
  const getYouTubeEmbedLink = (link) => {
    const videoId = new URL(link).searchParams.get("v");
    return `https://www.youtube.com/embed/${videoId}`;
  };

  const getYouTubeThumbnailLink = (link) => {
    const videoId = new URL(link).searchParams.get("v");
    return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
  };

  const openModal = (link) => {
    setSelectedVideo(getYouTubeEmbedLink(link));
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedVideo("");
  };

  const handleOutsideClick = (e) => {
    if (e.target.classList.contains("fixed")) {
      closeModal();
    }
  };

  // If loading, show loader
  if (loading) return <Loader />;

  // If error or no data
  if (error || !data.length) {
    return (
      <div className="py-2 -mt-8 px-4 sm:px-6 md:px-8 lg:px-20 overflow-x-hidden">
        <p className="mt-3 text-white/70 font-normal">
          Video data is unavailable at the moment!
        </p>
      </div>
    );
  }

  const mainVideo = data[0];
  const sideVideos = data.slice(1, 5);

  return (
    <div className="overflow-x-hidden border pl-3 pr-3 border-black/10 rounded-lg ">
      <div className=" py-4 lg:py-10 trending-section">
        <div className="flex justify-between border-b border-black/20 pb-2 mb-6 lg:mb-6">
          <h2 className="flex frank items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/80 capitalize">
            Featured Videos
          </h2>
          <a
            href="/videos"
            className="text-green hover:text-green2 text-sm font-bold "
          >
            view all &nbsp; &gt;
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-8 gap-6 ">
          {/* Main Video */}
          {mainVideo && (
            <div className="col-span-4 rounded-md">
              <div className="relative">
                <img
                  className="w-full h-[380px] object-cover rounded-md"
                  src={getYouTubeThumbnailLink(mainVideo.video_link)}
                  alt={mainVideo.title}
                  onClick={() => openModal(mainVideo.video_link)}
                />
                <button
                  className="absolute inset-0 flex justify-center items-center bg-black1/50 text-white text-5xl rounded-md"
                  onClick={() => openModal(mainVideo.video_link)}
                >
                  <FaPlay />
                </button>
              </div>
              <div className="mt-4">
                <h3 className="text-[18px] font-medium leading-tight hover:underline">
                  {mainVideo.title}
                </h3>
                <div className="text-[14px] text-black1/60 space-x-2  mt-2">
                  <span>{mainVideo.channel_name}</span>
                </div>
              </div>
            </div>
          )}

          {/* Side Videos */}

          <div className="col-span-4 flex flex-col">
            {sideVideos.map((video, index) => (
              <div
                key={index}
                className="flex items-center space-x-4 mb-4 overflow-hidden hover:underline cursor-pointer  border-b border-gray-300 pb-4" // Added border-b and padding-bottom
                onClick={() => openModal(video.video_link)}
              >
                <div className="relative w-28 h-18 flex-shrink-0 rounded-md">
                  <img
                    className="w-full h-full object-cover rounded-md"
                    src={getYouTubeThumbnailLink(video.video_link)}
                    alt={video.title}
                  />
                  <button
                    className="absolute inset-0 flex justify-center items-center bg-black1/50 text-white text-2xl rounded-md"
                    onClick={() => openModal(video.video_link)}
                  >
                    <FaPlay />
                  </button>
                </div>
                <div className="flex-grow">
                  <h3 className="text-[15px] leading-tight mb-1  font-medium group-hover:text-lime1 transition-colors duration-300">
                    {video.title.length > 90
                      ? `${video.title.slice(0, 90)}...`
                      : video.title}
                  </h3>
                  <div className="text-[12px] text-black1/60 ">
                    {video.channel_name}
                  </div>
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

export default FeaturedVideos;
