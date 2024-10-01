import { Link } from "react-router-dom";

const NewsPressRelease = ({ newsData }) => {
  // Function to format date
  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "short", day: "numeric" };
    return new Date(dateString).toLocaleDateString("en-US", options);
  };

  return (
    <div className="pb-28 px-6 md:px-20 mt-5">
      <h2 className="flex items-center ml-[-2px] text-[1rem] md:text-[1.4rem] frank mb-6 lg:mb-9 font-semibold text-white capitalize">
        <i className="ri-menu-4-fill text-lime2 text-bold text-xl mr-2"></i>
        Press Release
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-10">
        {newsData.map((news) => (
          <Link to={`/news/press-release/${news.id}`}>
            <div className="relative flex flex-col sm:flex-row overflow-hidden group transition-all duration-300 transform bg-zinc-800/ p- rounded-sm">
              {/* Image */}
              <div className="relative w-full sm:w-2/5 h-60 sm:h-auto overflow-hidden">
                <img
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  src={news.thumbnail}
                  alt={news.title}
                />
                {/* Hover summary effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-black1 via-black1/50 to-black1/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 p-4 flex items-end">
                  <p className="text-white font-medium text-[13px] leading-relaxed">
                    {news.summary.length > 150
                      ? `${news.summary.slice(0, 150)}...`
                      : news.summary}
                  </p>
                </div>
              </div>

              {/* Card content */}
              <div className="flex-1 py-4 px-2 sm:pl-6">
                <p className="text-[10.5px] font-extrabold lato bg-lime1 pt-[3px] py-[2px] px-2 text-[#161616] w-fit uppercase">
                  {news.ticker_symbol === "" ? "N/A" : news.ticker_symbol}
                </p>
                <h3 className="text-[16px] mt-[8px] md:text-xl leading-[25px] capitalize text-white/90 font-semibold frank group-hover:text-lime2">
                  {news.title.length > 30
                    ? `${news.title.slice(0, 120)}...`
                    : news.title}
                </h3>

                <div className="flex mt-2 mb-[2px] gap-x-2 items-center text-[11px] md:text-[12px] lato font-medium text-white/40">
                  <p>{news.publisher}</p> | <p>{formatDate(news.date)}</p>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default NewsPressRelease;
