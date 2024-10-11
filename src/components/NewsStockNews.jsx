import { Link } from "react-router-dom";

const NewsStockNews = ({ newsData }) => {
  // Function to format the date from API
  const formatDate = (dateString) => {
    const date = new Date(dateString); // Create a Date object from the API date string
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  // console.log("stocknews", newsData);

  return (
    <div className="bg-zinc-800/20 py-16 px-6 md:px-52 md:py-28 w-full h-full mb-10 featured-news overflow-x-hidden">
      <h2 className="flex items-center text-[1rem] md:text-[1.6rem] font-medium text-white capitalize mb-1">
        <i className="ri-menu-4-fill text-lime1  mr-2 -ml-1"></i>
        Uranium Stock News
      </h2>

      <div className="text-white w-full lg:w-[98%]">
        <div className="mx-auto">
          {newsData.map((item) => {
            return (
              // Add return statement here
              <Link
                to={`/news/stocknews/${item.id}`}
                key={item.id}
                className="flex group flex-col sm:flex-row py-7 border- border-white/10 news-card"
              >
                <img
                  src={
                    item.image_url === ""
                      ? "https://artsmidnorthcoast.com/wp-content/uploads/2014/05/no-image-available-icon-6-300x188.png"
                      : item.image_url
                  }
                  alt={"News Image"}
                  className="w-52 h-32 md:h-[180px] object-cover group-hover:opacity-80 transition-all duration-200 rounded-lg"
                  style={{ minWidth: "20rem" }}
                />
                <div className="mt-4 sm:mt-0 sm:ml-8 flex flex-col justify-between">
                  <div>
                    <span className="bg-lime1 text-black font-semibold text-xs px-2 py-1 uppercase">
                      {item.ticker || "General"}
                    </span>
                    <a
                      href={item.news_link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <h2 className="text-lg md:text-[1.35rem] font-semibold text-white/90 mt-2 tracking-[0.5px] group-hover:text-lime1 transition-all duration-200">
                        {item.title || "Untitled"}
                      </h2>
                      {/* <p className="mt-2 text-white/60 text-[15px] font-normal">
                        Lorem ipsum dolor sit amet, consectetur adipisicing
                        elit. Autem reprehenderit quod iste earum consectetur
                        at, reiciendis obcaecati doloribus nesciunt blanditiis
                        nostrum porro. Odio earum ea quibusdam.
                      </p> */}
                    </a>
                  </div>
                  <p className="text-xs mt-2 md:mb-[11px] md:text-[12px] font-medium text-white/25">
                    <span>
                      {formatDate(item.publish_date) || "Unknown Date"}
                    </span>{" "}
                    &nbsp; | &nbsp; <span>{item.publisher || "Unknown"}</span>
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default NewsStockNews;
