// import Loader from "./Loader"; // Import your loader component
// import { Link } from "react-router-dom";

// // Function to format the date from API
// const formatDate = (dateString) => {
//   const date = new Date(dateString); // Create a Date object from the API date string
//   return date.toLocaleDateString("en-US", {
//     year: "numeric",
//     month: "short",
//     day: "numeric",
//   });
// };

// const NewsChainReaction = ({ newsData, northernMinerData, informKzData }) => {
//   // Show the loader while loading is true
//   if (!newsData) {
//     return <Loader />;
//   }

//   return (
//     <div className="py-16 px-6 md:px-20 md:pb-20 md:pt-7 mt-20">
//       {/* <h2 className="uranium-news-headline flex items-center ml-[-2px] text-[1rem] md:text-[1.4rem] frank mb-6 lg:mb-9 font-semibold text-white capitalize">
//         <i className="ri-menu-4-fill text-lime2 text-bold text-xl mr-2"></i>
//         Global Uranium Chain Reaction
//       </h2> */}

//       <div className="flex justify-between flex-wrap">
//         {newsData.map((newsItem) => (
//           <div
//             key={newsItem.id}
//             className="trending-block w-full sm:w-[48%] lg:w-[22%] group mb-6"
//           >
//             <div className="w-full h-[170px] overflow-hidden">
//               <Link to={`/news/${newsItem.site_name}/${newsItem.id}`}>
//                 <img
//                   className="w-full h-full object-cover group-hover:opacity-80 transition-all duration-300"
//                   src={newsItem.image_url}
//                   alt={newsItem.title}
//                 />
//               </Link>
//             </div>

//             <div className="py-2">
//               <Link to={`/news/${newsItem.site_name}/${newsItem.id}`}>
//                 <h1 className="text-[15px] md:text-lg leading-[20px] text-white/90 font-semibold truncate-2-lines group-hover:text-lime1">
//                   {newsItem.title}
//                 </h1>
//                 <span className="text-[11px] md:text-[12px] lato font-medium text-white/40 mt-1">
//                   <span>{formatDate(newsItem.publish_date)}</span>
//                   &nbsp; | &nbsp; <span>{newsItem.publisher}</span>
//                 </span>
//               </Link>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* northernMinerData  */}
//       <div className="flex justify-between flex-wrap">
//         {northernMinerData.map((newsItem) => (
//           <div
//             key={newsItem.id}
//             className="trending-block w-full sm:w-[48%] lg:w-[22%] group mb-6"
//           >
//             <div className="w-full h-[170px] overflow-hidden">
//               <Link to={`/news/${newsItem.site_name}/${newsItem.id}`}>
//                 <img
//                   className="w-full h-full object-cover group-hover:opacity-80 transition-all duration-300"
//                   src={newsItem.image_url}
//                   alt={newsItem.title}
//                 />
//               </Link>
//             </div>

//             <div className="py-2">
//               <Link to={`/news/${newsItem.site_name}/${newsItem.id}`}>
//                 <h1 className="text-[15px] md:text-lg leading-[20px] text-white/90 font-semibold truncate-2-lines group-hover:text-lime1">
//                   {newsItem.title}
//                 </h1>
//                 <span className="text-[11px] md:text-[12px] lato font-medium text-white/40 mt-1">
//                   <span>{formatDate(newsItem.publish_date)}</span>
//                   &nbsp; | &nbsp; <span>{newsItem.publisher}</span>
//                 </span>
//               </Link>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* informKzData  */}
//       <div className="flex justify-between flex-wrap">
//         {informKzData.map((newsItem) => (
//           <div
//             key={newsItem.id}
//             className="trending-block w-full sm:w-[48%] lg:w-[22%] group mb-6"
//           >
//             <div className="w-full h-[170px] overflow-hidden">
//               <Link to={`/news/${newsItem.site_name}/${newsItem.id}`}>
//                 <img
//                   className="w-full h-full object-cover group-hover:opacity-80 transition-all duration-300"
//                   src={newsItem.image_url}
//                   alt={newsItem.title}
//                 />
//               </Link>
//             </div>

//             <div className="py-2">
//               <Link to={`/news/${newsItem.site_name}/${newsItem.id}`}>
//                 <h1 className="text-[15px] md:text-lg leading-[20px] text-white/90 font-semibold truncate-2-lines group-hover:text-lime1">
//                   {newsItem.title}
//                 </h1>
//                 <span className="text-[11px] md:text-[12px] lato font-medium text-white/40 mt-1">
//                   <span>{formatDate(newsItem.publish_date)}</span>
//                   &nbsp; | &nbsp; <span>{newsItem.publisher}</span>
//                 </span>
//               </Link>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default NewsChainReaction;

import Loader from "./Loader"; // Import your loader component
import { Link } from "react-router-dom";

// Function to format the date from API
const formatDate = (dateString) => {
  const date = new Date(dateString); // Create a Date object from the API date string
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

const NewsChainReaction = ({ newsData, northernMinerData, informKzData }) => {
  // Combine all data into one array to create a single flow of news
  const allNewsData = [...newsData, ...northernMinerData, ...informKzData];

  // Show the loader while loading is true
  if (!newsData) {
    return <Loader />;
  }

  return (
    <div className="py-16 px-6 md:px-20 md:pb-20 md:pt-7 mt-20">
      {/* <h2 className="uranium-news-headline flex items-center ml-[-2px] text-[1rem] md:text-[1.4rem] frank mb-6 lg:mb-9 font-semibold text-white capitalize">
        <i className="ri-menu-4-fill text-lime2 text-bold text-xl mr-2"></i>
        Global Uranium Chain Reaction
      </h2> */}

      {/* News items display in rows of 3 */}
      <div className="flex flex-wrap justify-between">
        {allNewsData.map((newsItem, index) => (
          <div
            key={newsItem.id}
            className="trending-block mb-6 w-full sm:w-[48%] lg:w-[30%] group"
          >
            <div className="w-full h-[170px] overflow-hidden rounded-xl">
              <Link to={`/news/${newsItem.site_name}/${newsItem.id}`}>
                <img
                  className="w-full h-full object-cover group-hover:opacity-80 transition-all duration-300 rounded-md"
                  src={newsItem.image_url}
                  alt={newsItem.title}
                />
              </Link>
            </div>

            <div className="py-2">
              <Link to={`/news/${newsItem.site_name}/${newsItem.id}`}>
                <h1 className="text-[15px] md:text-lg leading-[20px] text-white/90 font-semibold truncate-2-lines group-hover:text-lime1">
                  {newsItem.title}
                </h1>
                <span className="text-[11px] md:text-[12px] lato font-medium text-white/40 mt-1">
                  <span>{formatDate(newsItem.publish_date)}</span>
                  &nbsp; | &nbsp; <span>{newsItem.publisher}</span>
                </span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsChainReaction;
