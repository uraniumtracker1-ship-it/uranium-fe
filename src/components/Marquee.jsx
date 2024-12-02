// import { useEffect, useState } from "react";
// import Marquee from "react-fast-marquee";

// const StockMarquee = ({ homeData }) => {
//   const [gradientWidth, setGradientWidth] = useState(300); // Default for larger screens

//   // Track window width and set gradient width based on screen size
//   useEffect(() => {
//     const handleResize = () => {
//       if (window.innerWidth < 640) {
//         setGradientWidth(80); // Smaller gradient for small screens (e.g., mobile)
//       } else {
//         setGradientWidth(300); // Larger gradient for desktop
//       }
//     };

//     // Initial check
//     handleResize();

//     // Add resize event listener
//     window.addEventListener("resize", handleResize);

//     // Clean up listener on unmount
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   // Check if homeData is valid and contains stocks
//   if (!homeData || homeData.length === 0) {
//     return (
//       <div className="my-0 py-14 sm:py-10 pb-20 lato w-full h-[35px] mt-20 flex justify-center items-center text-white">
//         No data available
//       </div>
//     );
//   }

//   return (
//     <div className="bg-white text-black1/90 my-0 py-3 lato w-full font-semibold overflow-hidden mt-[5rem]">
//       <Marquee
//         pauseOnHover={true}
//         speed={70}
//         gradient={true}
//         gradientColor={"#ffffff"}
//         gradientWidth={gradientWidth} // Responsive gradient width
//       >
//         {homeData.map((stock, index) => {
//           const { symbols, current_price, chnage_1d, country_name } = stock;

//           // Ensure current_price is a number; if not, default to 0 or handle accordingly
//           const cprice =
//             typeof current_price === "number"
//               ? current_price
//               : Number(current_price) || 0;

//           // Determine color based on change
//           const changeColor = chnage_1d >= 0 ? "text-green2" : "text-red-600";

//           return (
//             <span key={index} className="ml-12 font-semibold text-[13px]">
//              {/* <span>{country_name}</span> */}
//               {symbols} ${cprice.toFixed(2)}
//               <span className={`${changeColor} font-semibold text-[13px]`}>
//                 {chnage_1d >= 0
//                   ? ` ▲${(chnage_1d * 1).toFixed(2)}%`
//                   : ` ▼${Math.abs(chnage_1d * 1).toFixed(2)}%`}
//               </span>
//             </span>
//           );
//         })}
//       </Marquee>
//     </div>
//   );
// };

// export default StockMarquee;

import { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";

const StockMarquee = ({ homeData }) => {
  const [gradientWidth, setGradientWidth] = useState(300);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setGradientWidth(80);
      } else {
        setGradientWidth(300);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (!homeData || homeData.length === 0) {
    return (
      <div className="my-0 py-14 sm:py-10 pb-20 lato w-full h-[35px] mt-20 flex justify-center items-center text-white">
        No data available
      </div>
    );
  }

  return (
    <div className="bg-white text-black1/90 my-0 py-3 lato w-full font-semibold overflow-hidden mt-[5rem]">
      <Marquee
        pauseOnHover={true}
        speed={70}
        gradient={true}
        gradientColor={"#ffffff"}
        gradientWidth={gradientWidth}
      >
        {homeData.map((stock, index) => {
          const {
            ticker,
            current_price,
            intraday_change,
            intraday_percentage,
          } = stock;

          const price =
            current_price != null
              ? typeof current_price === "number"
                ? current_price
                : Number(current_price) || 0
              : 0.0;

          const change =
            intraday_change != null
              ? typeof intraday_change === "number"
                ? intraday_change
                : Number(intraday_change) || 0
              : 0.0;

          const percentage =
            intraday_percentage != null
              ? typeof intraday_percentage === "number"
                ? intraday_percentage
                : Number(intraday_percentage) || 0
              : 0.0;

          const intradayChangeColor =
            change >= 0 ? "text-green2" : "text-red-600";

          const intradayPercentageColor =
            percentage >= 0 ? "text-green2" : "text-red-600";

          return (
            <span key={index} className="ml-12 font-semibold text-[13px]">
              {ticker || "N/A"} ${price.toFixed(2)}
              <span
                className={`${intradayChangeColor} ml-2 font-semibold text-[13px]`}
              >
                {change >= 0
                  ? `▲${Math.abs(change).toFixed(2)}`
                  : `▼${Math.abs(change).toFixed(2)}`}
              </span>
              <span
                className={`${intradayPercentageColor} ml-1 font-semibold text-[13px]`}
              >
                ({percentage.toFixed(2)}%)
              </span>
            </span>
          );
        })}
      </Marquee>
    </div>
  );
};

export default StockMarquee;
