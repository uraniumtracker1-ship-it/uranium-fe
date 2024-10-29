// import { useEffect } from "react";
// import { gsap } from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { Link } from "react-router-dom";
// import Loader from "./Loader"; // Import your loader component

// const NewsHero2 = ({ newsData }) => {
//   useEffect(() => {
//     gsap.registerPlugin(ScrollTrigger);

//     gsap.from(".animate-large-img", {
//       opacity: 0,
//       y: 50,
//       duration: 1.5,
//       ease: "power4.out",
//       scrollTrigger: {
//         trigger: ".animate-large-img",
//         start: "top 80%",
//         toggleActions: "play none none none",
//       },
//     });

//     gsap.from(".animate-small-imgs > *", {
//       opacity: 0,
//       y: 30,
//       duration: 1,
//       ease: "power4.out",
//       stagger: 0.3,
//       scrollTrigger: {
//         trigger: ".animate-small-imgs",
//         start: "top 80%",
//         toggleActions: "play none none none",
//       },
//     });
//   }, [newsData]);

//   // Check if newsData is empty or has insufficient items
//   if (!newsData || newsData.length < 3) {
//     return <p className="mt-10 font-normal">No data available</p>; // Display this message when no data is available
//   }
//   return (
//     <div className="py-16 px-1 md:px-20 md:py-20 mt-5">
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
//         {/* main 1 */}
//         <div className="w-full rounded-md">
//           <Link
//             to={`/news/${newsData[0].site_name}/${newsData[0].id}`}
//             className="block h-full -mt-[px] rounded-md"
//           >
//             <div className="relative h-[619px] group overflow-hidden animate-large-img rounded-md">
//               <img
//                 src={newsData[0]?.image_url}
//                 alt={newsData[0]?.title || "No Image"}
//                 className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500 object-bottom"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-[#161616] via-[#161616]/40 to-transparent"></div>
//               <div className="absolute bottom-6 left-5 text-white z-10">
//                 {/* <span className="bg-lime1 text-black font-semibold text-xs px-2 py-1 uppercase">
//                     {newsData[0]?.category || "Uncategorized"}
//                   </span> */}
//                 <div className="flex gap-x-1 items-center mt-5">
//                   <p className="text-[13.5px] lato text-lime1 ">
//                     {newsData[0]?.publisher || "Unknown Publisher"}{" "}
//                     <span className="text-white/80 mx-1">|</span>
//                   </p>
//                   <p className="text-[13.5px] lato text-white/80 mt-[1px]">
//                     {newsData[0]?.publish_date
//                       ? new Date(newsData[0]?.publish_date).toLocaleDateString(
//                           "en-US",
//                           {
//                             year: "numeric",
//                             month: "short",
//                             day: "numeric",
//                           }
//                         )
//                       : "Unknown Date"}
//                   </p>
//                 </div>
//                 <h2 className="text-2xl font-semibold pr-6 mt-1 leading-[35px]">
//                   {newsData[0]?.title || "No Title"}
//                 </h2>
//               </div>
//             </div>
//           </Link>
//         </div>

//         {/* sub 4  */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-2 animate-small-imgs">
//           {newsData.slice(1, 5).map((news, index) => (
//             <Link to={`/news/${news.site_name}/${news.id}`} key={index}>
//               <div className="relative w-full h-[305px] group overflow-hidden rounded-md">
//                 <img
//                   src={news?.image_url || ""}
//                   alt={news?.title || "Not Available"}
//                   className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-[#161616] via-[#161616]/40 to-transparent"></div>
//                 <div className="absolute bottom-6 left-5 text-white z-10">
//                   {/* <span className="bg-lime1 text-black font-semibold text-[11px] px-2 py-1 uppercase">
//                     {news?.category || "Uncategorized"}
//                   </span> */}
//                   <div className="flex gap-x-1 items-center mt-5">
//                     <p className="text-[13.5px] lato text-lime1 ">
//                       {news?.publisher || "Unknown Publisher"}{" "}
//                       <span className="text-white/80 mx-1">|</span>
//                     </p>
//                     <p className="text-[13.5px] lato text-white/80 mt-[1px]">
//                       {news?.publish_date
//                         ? new Date(news?.publish_date).toLocaleDateString(
//                             "en-US",
//                             {
//                               year: "numeric",
//                               month: "short",
//                               day: "numeric",
//                             }
//                           )
//                         : "Unknown Date"}
//                     </p>
//                   </div>
//                   <h3 className="text-[18px] leading-[25px] font-semibold mt-1 pr-4">
//                     {news?.title || "No Title"}
//                   </h3>
//                 </div>
//               </div>
//             </Link>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default NewsHero2;
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";

const NewsHero2 = ({ newsData }) => {
  // Filter out news items with the publisher "IAEA"
  const filteredNewsData = newsData?.filter(
    (news) => news.publisher !== "IAEA"
  );

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.from(".animate-large-img", {
      opacity: 0,
      y: 50,
      duration: 1.5,
      ease: "power4.out",
      scrollTrigger: {
        trigger: ".animate-large-img",
        start: "top 80%",
        toggleActions: "play none none none",
      },
    });

    gsap.from(".animate-small-imgs > *", {
      opacity: 0,
      y: 30,
      duration: 1,
      ease: "power4.out",
      stagger: 0.3,
      scrollTrigger: {
        trigger: ".animate-small-imgs",
        start: "top 80%",
        toggleActions: "play none none none",
      },
    });
  }, [filteredNewsData]);

  // Check if filteredNewsData exists
  if (!filteredNewsData || filteredNewsData.length === 0) {
    return <p className="mt-10 font-normal">No news available.</p>;
  }

  return (
    <div className="py-16 px-1 md:px-[60px] md:py-20 mt-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        {/* Main news item */}
        {filteredNewsData.length > 0 && (
          <div className="w-full rounded-md">
            <Link
              to={`/news/${filteredNewsData[0].site_name}/${filteredNewsData[0].id}`}
              className="block h-full -mt-[px] rounded-md"
            >
              <div className="relative h-[619px] group overflow-hidden animate-large-img rounded-md">
                <img
                  src={filteredNewsData[0]?.image_url}
                  alt={filteredNewsData[0]?.title || "No Image"}
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500 object-bottom"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#161616] via-[#161616]/40 to-transparent"></div>
                <div className="absolute bottom-6 left-5 text-white z-10">
                  <div className="flex gap-x-1 items-center mt-5">
                    <p className="text-[13.5px] lato text-lime1">
                      {filteredNewsData[0]?.publisher || "Unknown Publisher"}{" "}
                      <span className="text-white/80 mx-1">|</span>
                    </p>
                    <p className="text-[13.5px] lato text-white/80 mt-[1px]">
                      {filteredNewsData[0]?.publish_date
                        ? new Date(
                            filteredNewsData[0]?.publish_date
                          ).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })
                        : "Unknown Date"}
                    </p>
                  </div>
                  <h2 className="text-2xl font-semibold pr-6 mt-1 leading-[35px]">
                    {filteredNewsData[0]?.title || "No Title"}
                  </h2>
                </div>
              </div>
            </Link>
          </div>
        )}

        {/* Secondary news items */}
        {filteredNewsData.length > 1 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 animate-small-imgs">
            {filteredNewsData.slice(1, 5).map((news, index) => (
              <Link to={`/news/${news.site_name}/${news.id}`} key={index}>
                <div className="relative w-full h-[305px] group overflow-hidden rounded-md">
                  <img
                    src={news?.image_url || ""}
                    alt={news?.title || "Not Available"}
                    className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#161616] via-[#161616]/40 to-transparent"></div>
                  <div className="absolute bottom-6 left-5 text-white z-10">
                    <div className="flex gap-x-1 items-center mt-5">
                      <p className="text-[13.5px] lato text-lime1">
                        {news?.publisher || "Unknown Publisher"}{" "}
                        <span className="text-white/80 mx-1">|</span>
                      </p>
                      <p className="text-[13.5px] lato text-white/80 mt-[1px]">
                        {news?.publish_date
                          ? new Date(news?.publish_date).toLocaleDateString(
                              "en-US",
                              {
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                              }
                            )
                          : "Unknown Date"}
                      </p>
                    </div>
                    <h3 className="text-[18px] leading-[25px] font-semibold mt-1 pr-4">
                      {news?.title || "No Title"}
                    </h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default NewsHero2;
