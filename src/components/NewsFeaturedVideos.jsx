// import { useEffect, useState } from "react";
// import Loader from "./Loader";
// import { FaPlay } from "react-icons/fa6";

// const LiveIndicator = () => (
//   <div className="inline-flex items-center bg-red-600 rounded-sm py-2 px-4 shadow-md">
//     <span className="text-white font-semibold text-xs mr-1.5">LIVE</span>
//     <span className="relative flex h-2 w-2">
//       <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
//       <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
//     </span>
//   </div>
// );

// const YouTubeVideos = () => {
//   const [data, setData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [modalOpen, setModalOpen] = useState(false);
//   const [selectedVideo, setSelectedVideo] = useState("");

//   // Fetch data from API
//   useEffect(() => {
//     const fetchVideos = async () => {
//       try {
//         const response = await fetch(
//           "https://web-production-d96b.up.railway.app/api/videos/"
//         );
//         const result = await response.json();
//         // Filter videos with `video_category` === "Featured"
//         const filteredVideos = result.filter(
//           (video) => video.video_category === "Featured"
//         );
//         setData(filteredVideos);
//       } catch (err) {
//         setError(err.message || "An error occurred while fetching videos.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchVideos();
//   }, []);

//   // If loading, show loader
//   if (loading) {
//     return <Loader />;
//   }

//   // If there's an error or no data, treat it as no data available
//   if (error || !data || !Array.isArray(data) || data.length === 0) {
//     return (
//       <div className="py-2 -mt-8 px-4 sm:px-6 md:px-8 lg:px-20 overflow-x-hidden">
//         <p className="mt-3 text-white/70 font-normal">
//           Video data is unavailable at the moment!
//         </p>
//       </div>
//     );
//   }

//   const mainVideo = data[0];
//   const sideVideos = data.slice(1, 5);

//   // Helper function to generate YouTube embed link
//   const getYouTubeEmbedLink = (link) => {
//     const videoId = new URL(link).searchParams.get("v");
//     return `https://www.youtube.com/embed/${videoId}`;
//   };

//   // Helper function to generate YouTube thumbnail link
//   const getYouTubeThumbnailLink = (link) => {
//     const videoId = new URL(link).searchParams.get("v");
//     return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
//   };

//   // Handler to open modal
//   const openModal = (link) => {
//     setSelectedVideo(getYouTubeEmbedLink(link));
//     setModalOpen(true);
//   };

//   // Handler to close modal
//   const closeModal = () => {
//     setModalOpen(false);
//     setSelectedVideo("");
//   };

//   // Close modal when clicking outside of it
//   const handleOutsideClick = (e) => {
//     if (e.target.classList.contains("fixed")) {
//       closeModal();
//     }
//   };

//   return (
//     <div className="overflow-x-hidden">
//       <div className="mb-8 py-4 lg:py-10 trending-section">
//         <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-5 sm:mb-10 title-section">
//           <h2 className="ml-0 flex items-center text-xl md:text-2xl frank mb-4 sm:mb-0 font-semibold text-black1/90 capitalize">
//             Latest Featured Videos
//           </h2>
//         </div>

//         <div className="flex flex-col lg:flex-row lg:space-x-6">
//           {/* Main Video */}
//           {mainVideo && (
//             <div className="group rounded-lg block w-full lg:w-2/3 mb-6 lg:mb-0 relative cursor-pointer overflow-hidden main-video">
//               <div className="relative">
//                 <img
//                   className="w-full h-[320px] md:h-80 lg:h-[535px] rounded-lg object-cover"
//                   src={getYouTubeThumbnailLink(mainVideo.video_link)}
//                   alt={mainVideo.title}
//                   onClick={() => openModal(mainVideo.video_link)}
//                 />
//                 <button
//                   onClick={() => openModal(mainVideo.video_link)}
//                   className="absolute inset-0 flex justify-center items-center bg-black1 bg-opacity-30"
//                 >
//                   <span className="text-white text-4xl">
//                     <FaPlay />
//                   </span>
//                 </button>
//                 <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-black1/60 to-transparent pointer-events-none"></div>
//                 <div className="absolute bottom-0 left-0 right-0 p-4 bg-opacity-75 text-content">
//                   <span className="bg-lime1 text-black font-semibold text-[10px] md:text-xs px-2 py-1 uppercase">
//                     {mainVideo.channel_name}
//                   </span>
//                   <h2 className="text-xl md:text-2xl font-medium md:font-semibold pr-6 mt-4 leading-[22px] md:leading-[35px] hover:text-lime1 transition-colors duration-300">
//                     {mainVideo.title}
//                   </h2>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Side Videos */}
//           <div className="w-full lg:w-1/3 space-y-4 sm:space-y-7 side-videos mt-5 md:mt-0 rounded-lg">
//             {sideVideos?.map((vid, index) => (
//               <div
//                 key={index}
//                 className="relative flex flex-col sm:flex-row items-start sm:items-center sm:space-x-4 rounded-lg cursor-pointer group side-video"
//               >
//                 <div className="relative w-full sm:w-auto flex-shrink-0">
//                   <img
//                     className="w-full rounded-lg sm:w-24 sm:h-20 md:w-32 md:h-[112px] opacity-70 object-cover group-hover:opacity-40 transition-all duration-500"
//                     src={getYouTubeThumbnailLink(vid.video_link)}
//                     alt={vid.title}
//                     onClick={() => openModal(vid.video_link)}
//                   />
//                   <button
//                     onClick={() => openModal(vid.video_link)}
//                     className="absolute inset-0 flex justify-center items-center bg-black1 bg-opacity-50"
//                   >
//                     <span className="text-white text-xl">
//                       <FaPlay />
//                     </span>
//                   </button>
//                 </div>
//                 <div className="mt-2 sm:mt-0 sm:ml-4 flex-1 space-y-2">
//                   <h4 className="text-[13px] sm:text-base md:text-[16px] font-medium md:font-semibold leading-tight line-clamp-2 frank text-white/90 hover:text-lime1 transition-colors duration-300">
//                     {vid.title}
//                   </h4>
//                   <div className="flex items-center text-[10px] md:text-xs text-gray-500 space-x-2">
//                     <span>{vid.channel_name}</span>
//                     <span>|</span>
//                     <span>{vid.date}</span>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Modal */}
//         {modalOpen && (
//           <div
//             className="fixed inset-0 flex items-center justify-center z-50 bg-black1 bg-opacity-70"
//             onClick={handleOutsideClick}
//           >
//             <div className="relative w-[90%] md:w-[60%] lg:w-[70%] h-[60%] md:h-[70%]">
//               <button
//                 onClick={closeModal}
//                 className="absolute top-2 right-2 text-white text-2xl"
//               >
//                 &times;
//               </button>
//               <iframe
//                 className="w-full h-full"
//                 src={selectedVideo}
//                 frameBorder="0"
//                 allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//                 allowFullScreen
//               ></iframe>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default YouTubeVideos;

// import React, { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import Loader from "./Loader";
// import PlayIcon from "./PlayIcon"; // Assuming you have a PlayIcon component
// import VideoModal from "./VideoModal"; // Assuming this is the modal component we used previously

// const FeaturedVideos = () => {
//   const [videos, setVideos] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [modalVideo, setModalVideo] = useState(null); // State for modal video

//   // Fetch data from API
//   useEffect(() => {
//     const fetchVideos = async () => {
//       try {
//         const response = await fetch(
//           "https://web-production-d96b.up.railway.app/api/videos/"
//         );
//         if (!response.ok) {
//           throw new Error("Failed to fetch videos");
//         }
//         const data = await response.json();

//         // Filter only featured videos
//         const featuredVideos = data.filter(
//           (video) => video.video_category === "Featured"
//         );
//         setVideos(featuredVideos);
//       } catch (err) {
//         console.error("Error fetching videos:", err);
//         setError("Unable to load videos. Please try again later.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchVideos();
//   }, []);

//   // Open modal with selected video
//   const openModal = (video) => {
//     setModalVideo(video);
//   };

//   // Close modal
//   const closeModal = () => {
//     setModalVideo(null);
//   };

//   // Handle errors
//   if (error) {
//     return (
//       <div className="pb-28 md:mt-5 w-full text-center text-red-500">
//         <h2 className="text-lg font-semibold">{error}</h2>
//       </div>
//     );
//   }

//   // Show loader while loading
//   if (loading) {
//     return <Loader />;
//   }

//   // Handle empty video list
//   if (!videos || videos.length === 0) {
//     return (
//       <div className="pb-28 md:mt-5 w-full text-center text-white">
//         <h2 className="text-lg font-semibold">No Featured Videos Available</h2>
//       </div>
//     );
//   }

//   return (
//     <div>
//       {/* Heading */}
//       <div className="flex justify-between border-b border-black/20 pb-2 mb-6 lg:mb-6">
//         <h2 className="flex items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/80 capitalize">
//           Featured Videos
//         </h2>
//         <a
//           href="/videos/featured"
//           className="text-green hover:text-green2 text-sm font-bold frank"
//         >
//           view all &nbsp; &gt;
//         </a>
//       </div>

//       {/* Videos Layout */}
//       <div className="grid grid-cols-1 md:grid-cols-8 gap-6">
//         {/* Main Featured Video */}
//         <div className="col-span-4 relative group cursor-pointer">
//           {videos[0] && (
//             <div onClick={() => openModal(videos[0])}>
//               <img
//                 src={`https://img.youtube.com/vi/${
//                   videos[0].video_link.split("=")[1]
//                 }/hqdefault.jpg`}
//                 alt={videos[0].title}
//                 className="w-full h-[300px] object-cover rounded-md"
//               />
//               <PlayIcon className="absolute inset-0 w-12 h-12 m-auto text-white opacity-0 group-hover:opacity-100" />
//               <div className="pt-4">
//                 <h3 className="text-[18px] font-medium leading-tight mb-2 frank hover:underline">
//                   {videos[0].title}
//                 </h3>
//                 <div className="text-[14px] text-black1/60 space-x-2 frank">
//                   <span>{videos[0].channel_name || "Unknown Channel"}</span>
//                   <span>|</span>
//                   <span>{videos[0].date}</span>
//                 </div>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Smaller Videos */}
//         <div className="col-span-4 space-y-6">
//           {videos.slice(1, 5).map((video) => (
//             <div
//               key={video.id}
//               className="flex items-center overflow-hidden relative group cursor-pointer"
//               onClick={() => openModal(video)}
//             >
//               <img
//                 src={`https://img.youtube.com/vi/${
//                   video.video_link.split("=")[1]
//                 }/mqdefault.jpg`}
//                 alt={video.title}
//                 className="w-20 h-20 object-cover rounded-md mr-4"
//               />
//               <PlayIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-8 h-8 text-white opacity-0 group-hover:opacity-100" />
//               <div>
//                 <h3 className="text-[15px] leading-tight mb-1 frank font-medium">
//                   {video.title.length > 90
//                     ? `${video.title.slice(0, 90)}...`
//                     : video.title}
//                 </h3>
//                 <div className="text-[12px] text-black1/60 frank">
//                   {video.channel_name || "Unknown Channel"} | {video.date}
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Video Modal */}
//       {modalVideo && (
//         <VideoModal
//           videoLink={modalVideo.video_link}
//           videoTitle={modalVideo.title}
//           onClose={closeModal}
//         />
//       )}
//     </div>
//   );
// };

// export default FeaturedVideos;

import { useEffect, useState } from "react";
import Loader from "./Loader";
import { FaPlay } from "react-icons/fa6";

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
        const response = await fetch(
          "https://web-production-d96b.up.railway.app/api/videos/"
        );
        const result = await response.json();
        const filteredVideos = result.filter(
          (video) => video.video_category === "Featured"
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
    <div className="overflow-x-hidden">
      <div className=" py-4 lg:py-10 trending-section">
        <div className="flex justify-between border-b border-black/20 pb-2 mb-6 lg:mb-6">
          <h2 className="flex items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/80 capitalize">
            Featured Videos
          </h2>
          <a
            href="/videos"
            className="text-green hover:text-green2 text-sm font-bold frank"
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
                <h3 className="text-[18px] font-medium leading-tight frank hover:underline">
                  {mainVideo.title}
                </h3>
                <div className="text-[14px] text-black1/60 space-x-2 frank mt-2">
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
                  <h3 className="text-[15px] leading-tight mb-1 frank font-medium group-hover:text-lime1 transition-colors duration-300">
                    {video.title.length > 90
                      ? `${video.title.slice(0, 90)}...`
                      : video.title}
                  </h3>
                  <div className="text-[12px] text-black1/60 frank">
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
