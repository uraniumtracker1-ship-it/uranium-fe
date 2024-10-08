import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";
import Loader from "./Loader"; // Import your loader component

const NewsHero = ({ newsData }) => {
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
  }, [newsData]);

  // Check if newsData is empty or has insufficient items
  if (!newsData || newsData.length < 3) {
    return <p>No data available</p>; // Display this message when no data is available
  }

  return (
    <div className="py-16 px-0 md:px-0 md:py-20">
      <div className="container mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-[2px] h-full">
          {/* Left Section - Large Image */}
          <div className="lg:col-span-2 h-full">
            <Link to={`/news/${newsData[0].site_name}/${newsData[0].id}`} className="block h-full">
              <div className="relative h-[580px] group overflow-hidden animate-large-img">
                <img
                  src={newsData[0]?.image_url}
                  alt={newsData[0]?.title || "No Image"}
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500 object-bottom"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/40 to-transparent"></div>
                <div className="absolute bottom-6 left-5 text-white z-10">
                  <span className="bg-lime1 text-black font-semibold text-xs px-2 py-1 uppercase">
                    {newsData[0]?.category || "Uncategorized"}
                  </span>
                  <h2 className="text-2xl font-semibold pr-6 mt-4 leading-[35px]">
                    {newsData[0]?.title || "No Title"}
                  </h2>
                  <div className="flex gap-x-3 items-center">
                    <p className="text-[13.5px] lato text-white/80 mt-5">
                      {newsData[0]?.publisher || "Unknown Publisher"} –{" "}
                    </p>
                    <p className="text-[13.5px] lato text-white/80 mt-5">
                      {newsData[0]?.publish_date ? 
                        new Date(newsData[0]?.publish_date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        }) : "Unknown Date"}
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          </div>

          {/* Right Section - Stacked Smaller Images */}
          <div className="flex flex-col space-y-1 animate-small-imgs">
            {newsData.slice(1, 3).map((news, index) => (
              <Link to={`/news/${news.site_name}/${news.id}`} key={index}>
                <div className="relative w-full h-[288px] group overflow-hidden">
                  <img
                    src={news?.image_url || ""}
                    alt={news?.title || "Not Available"}
                    className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/40 to-transparent"></div>
                  <div className="absolute bottom-6 left-5 text-white z-10">
                    <span className="bg-lime1 text-black font-semibold text-[11px] px-2 py-1 uppercase">
                      {news?.category || "Uncategorized"}
                    </span>
                    <h3 className="text-[20px] leading-[25px] font-semibold mt-2 pr-4">
                      {news?.title || "No Title"}
                    </h3>
                    <div className="flex gap-x-3 items-center">
                      <p className="text-[13.5px] lato text-white/80 mt-5">
                        {news?.publisher || "Unknown Publisher"} –{" "}
                      </p>
                      <p className="text-[13.5px] lato text-white/80 mt-5">
                        {news?.publish_date ? 
                          new Date(news?.publish_date).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          }) : "Unknown Date"}
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsHero;
