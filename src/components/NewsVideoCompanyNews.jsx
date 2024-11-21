import { useState, useRef, useEffect } from "react";
import { FaPlay } from "react-icons/fa";

const NewsVideoCompanyNews = ({ videos }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentVideoUrl, setCurrentVideoUrl] = useState(null);
  const [searchTerm, setSearchTerm] = useState(""); // State for search input
  const [filteredVideos, setFilteredVideos] = useState(videos); // Filtered videos
  const modalRef = useRef(null);

  // Get video ID from the URL
  const getVideoId = (url) => {
    if (url.includes("youtube.com")) {
      return url.split("v=")[1]?.split("&")[0];
    } else if (url.includes("youtu.be")) {
      return url.split("youtu.be/")[1]?.split("?")[0];
    }
    return null;
  };

  // Get thumbnail URL
  const getThumbnailUrl = (url) => {
    const videoId = getVideoId(url);
    return videoId
      ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
      : null;
  };

  // Open video modal
  const openModal = (videoUrl) => {
    setCurrentVideoUrl(videoUrl);
    setIsModalOpen(true);
  };

  // Close video modal
  const closeModal = () => {
    setIsModalOpen(false);
    setCurrentVideoUrl(null);
  };

  // Handle click outside the modal to close it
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

  // Update filtered videos when search term changes
  useEffect(() => {
    const results = videos.filter((video) =>
      video.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredVideos(results);
  }, [searchTerm, videos]);

  return (
    <div className="bg-green2/10 p-8 rounded-md mb-7">
      <h2 className="text-[1rem] md:text-[1.25rem] lg:mb-6 font-semibold tracking-tight text-black1/90">
        Company News
      </h2>

      {/* Search bar */}
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search videos..."
        className="w-full p-2 mb-4 border border-date/10 rounded-md focus:outline-green/50"
      />

      {/* Video grid */}
      <div className="mt-7 flex flex-wrap gap-x-6 gap-y-6">
        {filteredVideos && filteredVideos.length > 0 ? (
          filteredVideos.map((item) => (
            <div
              key={item.id}
              className="w-[241px] cursor-pointer relative"
              onClick={() => openModal(item.video_link)}
            >
              <div className="w-full h-[133px] mb-3 relative">
                {getThumbnailUrl(item.video_link) ? (
                  <>
                    <img
                      src={getThumbnailUrl(item.video_link)}
                      alt={item.title}
                      className="w-full h-full object-cover rounded"
                    />
                    {/* Overlay play icon */}
                    <div className="absolute inset-0 flex items-center justify-center bg-black1 bg-opacity-30 rounded-lg">
                      <span className="text-white text-xl">
                        <FaPlay />
                      </span>
                    </div>
                  </>
                ) : (
                  <div className="w-full h-full bg-gray-600 flex items-center justify-center rounded-lg">
                    <p className="text-black1">No Thumbnail Available</p>
                  </div>
                )}
              </div>
              <div className="flex gap-x-2 items-center -mt-1">
                <p className="text-[12px] text-date">
                  {item.channel_name || "Unknown Channel"}
                </p>
                <span className="mt-[-6px] text-date"> | </span>
                <p className="text-[12px] text-date">
                  {item.date || "Unknown Date"}
                </p>
              </div>
              <h1 className="mt-[3px] text-[15px] leading-[24px] font-medium text-black1/90">
                {item.title || "No Title Available"}
              </h1>
            </div>
          ))
        ) : (
          <p className="text-black1/90">No videos found</p>
        )}
      </div>

      {/* Video modal */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black1 bg-opacity-70 z-50">
          <div
            ref={modalRef}
            className="relative w-[70vw] h-[70vh] bg-white p-1 rounded-lg"
          >
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${getVideoId(
                currentVideoUrl
              )}`}
              title="Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
            <button
              onClick={closeModal}
              className="absolute top-4 right-2 text-white text-sm font-bold"
            >
              ✕
            </button>
            <button
              onClick={() =>
                document.fullscreenElement
                  ? document.exitFullscreen()
                  : modalRef.current.requestFullscreen()
              }
              className="absolute top-2 left-2 text-black text-xl font-bold"
            >
              ⛶
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default NewsVideoCompanyNews;

// new API : /uranium-stocks-videos/ ===============================================================================================================================================================================================================================================================

// import { useState, useRef, useEffect } from "react";
// import { FaPlay } from "react-icons/fa";

// const NewsVideoCompanyNews = () => {
//   const [videos, setVideos] = useState([]);
//   const [filteredVideos, setFilteredVideos] = useState([]);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [isLoading, setIsLoading] = useState(true);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [currentVideoUrl, setCurrentVideoUrl] = useState(null);
//   const modalRef = useRef(null);

//   const getVideoId = (url) => {
//     if (url.includes("youtube.com")) {
//       return url.split("v=")[1]?.split("&")[0];
//     } else if (url.includes("youtu.be")) {
//       return url.split("youtu.be/")[1]?.split("?")[0];
//     }
//     return null;
//   };

//   const getThumbnailUrl = (url) => {
//     const videoId = getVideoId(url);
//     return videoId
//       ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
//       : null;
//   };

//   const openModal = (videoUrl) => {
//     setCurrentVideoUrl(videoUrl);
//     setIsModalOpen(true);
//   };

//   const closeModal = () => {
//     setIsModalOpen(false);
//     setCurrentVideoUrl(null);
//   };

//   const fetchVideos = async () => {
//     try {
//       setIsLoading(true);
//       const response = await fetch(
//         "https://web-production-d96b.up.railway.app/api/uranium-stocks-videos/"
//       ); // Replace with your API endpoint
//       const data = await response.json();
//       setVideos(data);
//       setFilteredVideos(data); // Initialize filteredVideos with the full data
//     } catch (error) {
//       console.error("Error fetching videos:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleSearch = (e) => {
//     const query = e.target.value.toLowerCase();
//     setSearchQuery(query);
//     setFilteredVideos(
//       videos.filter(
//         (video) =>
//           video.title?.toLowerCase().includes(query) ||
//           video.channel_name?.toLowerCase().includes(query)
//       )
//     );
//   };

//   useEffect(() => {
//     fetchVideos();
//   }, []);

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (modalRef.current && !modalRef.current.contains(event.target)) {
//         closeModal();
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//     };
//   }, []);

//   return (
//     <div className="bg-green2/10 p-8 rounded-md mb-7">
//       <h2 className="text-[1rem] md:text-[1.25rem] lg:mb-6 font-semibold tracking-tight text-black1/90">
//         Uranium Company News
//       </h2>

//       {/* Search Bar */}
//       <input
//         type="text"
//         placeholder="Search videos..."
//         value={searchQuery}
//         onChange={handleSearch}
//         className="w-full p-2 mb-4 border border-date/10 rounded-md focus:outline-green/50"
//       />

//       {isLoading ? (
//         <p className="text-black1/90">Loading...</p>
//       ) : (
//         <div className="mt-7 flex flex-wrap gap-x-6 gap-y-6">
//           {filteredVideos && filteredVideos.length > 0 ? (
//             filteredVideos.map((item) => (
//               <div
//                 key={item.id}
//                 className="w-[241px] cursor-pointer relative"
//                 onClick={() => openModal(item.video_link)}
//               >
//                 <div className="w-full h-[133px] mb-3 relative">
//                   {getThumbnailUrl(item.video_link) ? (
//                     <>
//                       <img
//                         src={getThumbnailUrl(item.video_link)}
//                         alt={item.title}
//                         className="w-full h-full object-cover rounded"
//                       />
//                       <div className="absolute inset-0 flex items-center justify-center bg-black1 bg-opacity-30 rounded-lg">
//                         <span className="text-white text-xl">
//                           <FaPlay />
//                         </span>
//                       </div>
//                     </>
//                   ) : (
//                     <div className="w-full h-full bg-gray-600 flex items-center justify-center rounded-lg">
//                       <p className="text-black1">No Thumbnail Available</p>
//                     </div>
//                   )}
//                 </div>
//                 <div className="flex gap-x-2 items-center -mt-1">
//                   <p className="text-[12px] text-date">
//                     {item.channel_name || "Unknown Channel"}
//                   </p>
//                   <span className="mt-[-6px] text-date"> | </span>
//                   <p className="text-[12px] text-date">
//                     {item.date || "Unknown Date"}
//                   </p>
//                 </div>
//                 <h1 className="mt-[3px] text-[15px] leading-[24px] font-medium text-black1/90">
//                   {item.title || "No Title Available"}
//                 </h1>
//               </div>
//             ))
//           ) : (
//             <p className="text-black1/90">No Videos Available</p>
//           )}
//         </div>
//       )}

//       {isModalOpen && (
//         <div className="fixed inset-0 flex items-center justify-center bg-black1 bg-opacity-70 z-50">
//           <div
//             ref={modalRef}
//             className="relative w-[70vw] h-[70vh] bg-white p-1 rounded-lg"
//           >
//             <iframe
//               width="100%"
//               height="100%"
//               src={`https://www.youtube.com/embed/${getVideoId(
//                 currentVideoUrl
//               )}`}
//               title="Video"
//               frameBorder="0"
//               allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//               allowFullScreen
//             ></iframe>
//             <button
//               onClick={closeModal}
//               className="absolute top-4 right-2 text-white text-sm font-bold"
//             >
//               ✕
//             </button>
//             <button
//               onClick={() =>
//                 document.fullscreenElement
//                   ? document.exitFullscreen()
//                   : modalRef.current.requestFullscreen()
//               }
//               className="absolute top-2 left-2 text-black text-xl font-bold"
//             >
//               ⛶
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default NewsVideoCompanyNews;
