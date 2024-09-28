// import { useEffect } from "react";
// import gsap from "gsap";

// Sample static data array with four news objects
const staticNewsData = [
    {
      id: 1,
      category: "Nuclear_News",
      news_link:
        "https://www.iaea.org/newscenter/news/iaea-profile-fuelling-success-gloria-kwongs-path-to-decommissioning-and-environmental-remediation",
      title:
        "IAEA Profile: Fuelling Success – Gloria Kwong’s Path to Decommissioning and Environmental Remediation",
      publish_date: "2024-09-24",
      publisher: "IAEA",
    },
    {
      id: 2,
      category: "Nuclear_News",
      news_link:
        "https://www.nucnet.org/news/country-s-first-nuclear-project-will-drive-usd26-billion-of-economic-impact-9-2-2024",
      title:
        "Poland / Country’s First Nuclear Project ‘Will Drive $26 Billion Of Economic Impact’",
      publish_date: "2024-09-24",
      publisher: "NUCNET",
    },
    {
      id: 3,
      category: "Nuclear_News",
      news_link:
        "https://www.nucnet.org/news/cost-increases-as-conversion-and-enrichment-hits-bottleneck-9-2-2024",
      title:
        "Nuclear Fuel / Cost Increases As Conversion And Enrichment Hits Bottleneck",
      publish_date: "2024-09-24",
      publisher: "NUCNET",
    },
    {
      id: 4,
      category: "Nuclear_News",
      news_link:
        "https://www.nucnet.org/news/14-big-banks-confirm-support-for-plans-to-triple-reactor-capacity-by-2050-9-2-2024",
      title:
        "Backing For Nuclear / 14 Big Banks Confirm Support For Plans To Triple Reactor Capacity By 2050",
      publish_date: "2024-09-24",
      publisher: "NUCNET",
    },
  ];
  
  const HomeStaticNewsData = () => {
    //   useEffect(() => {
    //     gsap.from("#uranium-news-section", {
    //       scrollTrigger: {
    //         trigger: "#uranium-news-section",
    //         start: "top 80%",
    //         end: "bottom 20%",
    //       },
    //       opacity: 0,
    //       x: 50,
    //       duration: 1.5,
    //       ease: "power2.out",
    //     });
    //   }, []);
  
    const timeAgo = (dateString) => {
      const publishedDate = new Date(dateString);
      const currentDate = new Date();
      const timeDiffInMs = currentDate - publishedDate;
      const timeDiffInMinutes = Math.floor(timeDiffInMs / (1000 * 60));
  
      if (timeDiffInMinutes < 60) {
        return `${timeDiffInMinutes} mins ago`;
      } else if (timeDiffInMinutes < 1440) {
        // less than 24 hours
        const timeDiffInHours = Math.floor(timeDiffInMinutes / 60);
        return `${timeDiffInHours} ${
          timeDiffInHours === 1 ? "hour" : "hours"
        } ago`;
      } else {
        const timeDiffInDays = Math.floor(timeDiffInMinutes / 1440);
        return `${timeDiffInDays} ${timeDiffInDays === 1 ? "day" : "days"} ago`;
      }
    };
  
    return (
      <div className="w-full mt-8 lg:mt-0 lg:w-[30%]" id="uranium-news-section">
        <h2 className="flex items-center text-[1rem] md:text-[1.4rem] ml-[-7px] frank mb-6 lg:mb-12 font-medium text-white capitalize">
          <i className="ri-menu-4-fill text-lime1 text-bold text-xl mr-2"></i>
          Latest uranium news
        </h2>
  
        {/* Dynamically render each news item from static data */}
        {staticNewsData.length > 0 ? (
          staticNewsData.map((news) => (
            <div key={news.id} className="border-b border-white/10 pb-5">
              <p className="text-[10.5px] mt-7 font-extrabold lato bg-lime1 pt-[3px] py-[2px] px-2 text-[#161616] w-fit uppercase">
                {news.category}
              </p>
              <a href={news.news_link} target="_blank" rel="noopener noreferrer">
                <h2 className="mt-3 text-[15px] md:text-[17px] font-semibold leading-5 md:leading-6 text-white/70 hover:text-lime1">
                  {news.title}
                </h2>
              </a>
              <p className="text-[11px] md:text-[12px] roboto mt-2 font-normal text-white/35">
                <span>
                  <i className="ri-time-line mr-1"></i>{" "}
                  {timeAgo(news.publish_date)}
                </span>{" "}
                &nbsp; | &nbsp; <span>{news.publisher}</span>
              </p>
            </div>
          ))
        ) : (
          <p className="text-white">No news available</p>
        )}
      </div>
    );
  };
  
  export default HomeStaticNewsData;
  