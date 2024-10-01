import Marquee from "react-fast-marquee";

const StockMarquee = ({ homeData }) => {
  console.log(homeData);

  return (
    <div className="my-0 py-14 sm:py-20 pb-20 sm:pb-28 lato w-full h-[35px] overflow-hidden">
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
          const changeColor =
            chnage_1d >= 0 ? "text-green-600" : "text-red-600";

          return (
            <span key={index} className="ml-12 font-semibold">
              {symbols} ${cprice.toFixed(2)}
              <span className={`${changeColor} font-semibold`}>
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
