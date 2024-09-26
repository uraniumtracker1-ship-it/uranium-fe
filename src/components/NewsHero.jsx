import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";
import Loader from "./Loader"; // Import your loader component

const NewsHero = ({ newsData }) => {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Animate the large image section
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

    // Animate the smaller image sections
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

  // Show the loader while loading is true
  if (!newsData) {
    return <Loader />;
  }

  console.log(newsData);

  return (
    <div className="py-16 px-0 md:px-0 md:py-20">
      <div className="container mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-[2px] h-full">
          {/* Left Section - Large Image */}
          <div className="lg:col-span-2 h-full">
            <Link
              target="_blank"
              to={`${
                newsData[0]?.news_link
                  ? newsData[0]?.news_link
                  : "https://www.mining-{newsData[1]?.category}.com/news/putin-calls-for-export-limits-on-russian-nickel-uranium-and-titanium/"
              } `}
              className="block h-full"
            >
              {" "}
              {/* Link to individual news page */}
              <div className="relative h-[559px] group overflow-hidden animate-large-img">
                <img
                  src={newsData[0]?.image_url}
                  alt="Oculus Quest X Headset"
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500 object-bottom"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/40 to-transparent"></div>
                <div className="absolute bottom-6 left-5 text-white z-10">
                  <span className="bg-lime1 text-black font-semibold text-xs px-2 py-1 uppercase">
                    {newsData[0]?.category}
                  </span>
                  <h2 className="text-2xl font-semibold pr-6 mt-4 leading-[35px]">
                    {newsData[0]?.title}
                  </h2>
                  <div className="flex gap-x-3 items-center">
                    <p className="text-[13.5px] lato text-white/80 mt-5">
                      {newsData[0]?.publisher} –{" "}
                    </p>

                    <p className="text-[13.5px] lato text-white/80 mt-5">
                      {new Date(newsData[0]?.publish_date).toLocaleDateString(
                        "en-US",
                        {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        }
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          </div>

          {/* Right Section - Stacked Smaller Images */}
          <div className="flex flex-col space-y-1 animate-small-imgs">
            {/* Top Small Image */}
            <Link to="/news/2">
              <div className="relative w-full h-[277px] group overflow-hidden">
                <img
                  src={newsData[1]?.image_url}
                  alt="Not Available"
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/40 to-transparent"></div>
                <div className="absolute bottom-6 left-5 text-white z-10">
                  <span className="bg-lime1 text-black font-semibold text-[11px] px-2 py-1 uppercase">
                    {newsData[1]?.category}
                  </span>
                  <h3 className="text-[20px] leading-[25px] font-semibold mt-2 pr-4">
                    {newsData[1]?.title}
                  </h3>
                  <div className="flex gap-x-3 items-center">
                    <p className="text-[13.5px] lato text-white/80 mt-5">
                      {newsData[1]?.publisher} –{" "}
                    </p>

                    <p className="text-[13.5px] lato text-white/80 mt-5">
                      {new Date(newsData[1]?.publish_date).toLocaleDateString(
                        "en-US",
                        {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        }
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </Link>

            {/* Bottom Small Image */}
            <Link to="/news/3">
              <div className="relative w-full h-[277px] group overflow-hidden">
                <img
                  src={newsData[2]?.image_url}
                  alt="Not Available"
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/40 to-transparent"></div>
                <div className="absolute bottom-6 left-5 text-white z-10">
                  <span className="bg-lime1 text-black font-semibold text-[11px] px-2 py-1 uppercase">
                    {newsData[2]?.category}
                  </span>
                  <h3 className="text-[20px] leading-[25px] font-semibold mt-2 pr-4">
                    {newsData[2]?.title}
                  </h3>
                  <div className="flex gap-x-3 items-center">
                    <p className="text-[13.5px] lato text-white/80 mt-5">
                      {newsData[2]?.publisher} –{" "}
                    </p>

                    <p className="text-[13.5px] lato text-white/80 mt-5">
                      {new Date(newsData[2]?.publish_date).toLocaleDateString(
                        "en-US",
                        {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        }
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsHero;
