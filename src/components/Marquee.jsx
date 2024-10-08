import Marquee from "react-fast-marquee";

const StockMarquee = ({ homeData }) => {
  console.log(homeData);

  // Check if homeData is valid and contains stocks
  if (!homeData || homeData.length === 0) {
    return (
      <div className="my-0 py-14 sm:py-10 pb-20 lato w-full h-[35px] mt-20 flex justify-center items-center text-white">
        No data available
      </div>
    );
  }

  return (
    <div className="my-0 py-14 sm:py-10 pb-20 lato w-full h-[35px] overflow-hidden mt-20">
      <Marquee
        pauseOnHover={true}
        speed={90}
        gradient={true}
        gradientColor={"#161616"}
        gradientWidth={300}
      >
        {homeData.map((stock, index) => {
          const { symbols, current_price, chnage_1d } = stock;

          // Ensure current_price is a number; if not, default to 0 or handle accordingly
          const cprice =
            typeof current_price === "number"
              ? current_price
              : Number(current_price) || 0;

          // Determine color based on change
          const changeColor = chnage_1d >= 0 ? "text-lime1" : "text-red-600";

          return (
            <span key={index} className="ml-12 font-medium text-[14px]">
              {symbols} ${cprice.toFixed(2)}
              <span className={`${changeColor} font-medium text-[14px]`}>
                {chnage_1d >= 0
                  ? ` ▲${(chnage_1d * 1).toFixed(2)}%`
                  : ` ▼${Math.abs(chnage_1d * 1).toFixed(2)}%`}
              </span>
            </span>
          );
        })}
      </Marquee>
    </div>
  );
};

export default StockMarquee;
