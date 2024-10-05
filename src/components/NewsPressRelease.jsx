import { Link } from "react-router-dom";

const NewsPressRelease = ({ newsData }) => {
  // Function to format date
  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "short", day: "numeric" };
    return new Date(dateString).toLocaleDateString("en-US", options);
  };

  return (
    <div className="pb-28  md:mt-5 w-full ">
      <h2 className="flex items-center ml-[-2px] text-[1rem] md:text-[1.4rem] frank mb-6 lg:mb-9 font-semibold text-white capitalize">
        <i className="ri-menu-4-fill text-lime2 text-bold text-xl mr-2"></i>
        Uranium Company Press Release
      </h2>

      <div className="grid grid-cols-1 gap-2 -mt-6">
        {newsData.map((news) => (
          <Link to={`/news/press-release/${news.id}`} key={news.id}>
            <div className=" relative flex flex-col sm:flex-row overflow-hidden group transition-all duration-300 transform  rounded-sm">
              {/* Card content */}
              <div className="border-b border-white/10 py-6">
                <p className="text-[10.5px] font-extrabold lato bg-lime1 pt-[3px] py-[2px] px-2 text-[#161616] w-fit mb-4 uppercase">
                  Fission Uranium{" "}
                  {news.ticker_symbol === "" ? "N/A" : news.ticker_symbol} Has
                  Released An Update
                </p>
                <h3 className="text-[16px] md:text-xl leading-[25px] capitalize text-white/90 font-semibold  group-hover:text-lime2 mb-4">
                  {news.title}
                </h3>
                <p className="text-white/50 font-light text-[14px] leading-relaxed mb-4">
                  {news.summary.length > 150
                    ? `${news.summary.slice(0, 200)}...`
                    : news.summary}
                </p>

                <div className="flex mb-[2px] gap-x-2 items-center text-[11px] md:text-[12px] lato font-normal text-white/40">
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
