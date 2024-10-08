import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PriceChart = ({ homeData }) => {
  useEffect(() => {
    gsap.from(".uranium-prices", {
      scrollTrigger: {
        trigger: ".uranium-section",
        start: "top 60%", // Adjust start point
        toggleActions: "play none none none", // When to play the animation
      },
      x: -100,
      opacity: 0,
      duration: 1,
      ease: "power2.out",
    });
  }, []);

  // Check if homeData is valid
  const isDataAvailable = homeData && 
    homeData.headers && homeData.headers.length > 0 && 
    homeData.data && homeData.data.length > 0;

  // Find the index of the "Indic$/lbs" column
  const indicColumnIndex = homeData?.headers?.findIndex(
    (header) => header === "Indic$/lbs"
  );

  return (
    <div className="w-full lg:w-[49%] flex flex-col uranium-prices mb-10 lg:mb-0">
      <div className="bg-zinc-800/3 border border-[#373535] rounded-md p-6 flex-grow uranium-table-container">
        <h3 className="text-xl sm:text-2xl text-white frank font-medium mb-5 uranium-heading">
          Uranium Prices
        </h3>

        {/* Check if data is available */}
        {isDataAvailable ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-white border-separate border-spacing-y-0 uranium-table">
              <thead className="text-xs font-light text-white/30 uppercase tracking-wider py-1">
                <tr>
                  {homeData.headers.map((h, i) => (
                    <th
                      key={i}
                      className="px-1 sm:px-3 py-2 sm:py-4 border-b border-white/5"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="text-[12px] sm:text-[13px] text-white/90">
                {homeData.data.slice(0, 5).map((row, rowIndex) => (
                  <tr key={rowIndex} className="hover:bg-[#161616]">
                    {row.map((cellData, cellIndex) => (
                      <td
                        key={cellIndex}
                        className={`px-2 sm:px-3 py-2 sm:py-4 border-b border-white/5 ${
                          cellIndex === indicColumnIndex ? "text-lime2" : ""
                        }`} // Add red color for "Indic$/lbs" column
                      >
                        {cellData}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>

            <p className="mt-4 font-light text-white/70 text-sm">
              source:{" "}
              <a
                className="text-white/50 hover:text-lime2 transition-all duration-200"
                href="https://numerco.com/"
              >
                numerco.com
              </a>
            </p>
          </div>
        ) : (
          // Message if data is not available
          <p className="text-center text-white/70 mt-4">Data is not available</p>
        )}
      </div>
    </div>
  );
};

export default PriceChart;
