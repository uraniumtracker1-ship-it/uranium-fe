import { useEffect } from "react";
import gsap from "gsap";
import { flags } from "../flagsData";

const UraniumTableGainers = ({ homeData }) => {
  useEffect(() => {
    // GSAP animation
    gsap.from("#uranium-table-section", {
      scrollTrigger: {
        trigger: "#uranium-table-section",
        start: "top 80%",
        end: "bottom 20%",
      },
      opacity: 0,
      x: -50,
      duration: 1.5,
      ease: "power2.out",
    });
  }, []);

  // Helper function to determine the color based on the value
  const getColorClass = (value) => {
    return value < 0 ? "text-red-500" : "text-green-500";
  };

  // Function to get the flag SVG based on country name
  const getCountryFlag = (countryName) => {
    if (!countryName || typeof countryName !== "string") {
      return "";
    }
    const country = flags.countries.find(
      (flag) => flag.name.toLowerCase() === countryName.toLowerCase()
    );
    return country ? country.svg : countryName;
  };

  // Check if homeData and top_gainers are valid
  if (!homeData || !homeData.top_gainers || homeData.top_gainers.length === 0) {
    return (
      <div className="w-full lg:w-[60%] mb-10 lg:mb-0" id="uranium-table-section">
        <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-6 lg:mb-12 font-medium text-white capitalize">
          <i className="ri-menu-4-fill text-lime1 text-bold text-xl mr-2"></i>
          Uranium top gainers today
        </h2>
        <p className="text-white">Data is not available.</p>
      </div>
    );
  }

  return (
    <div className="w-full lg:w-[60%] mb-10 lg:mb-0" id="uranium-table-section">
      <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-6 lg:mb-12 font-medium text-white capitalize">
        <i className="ri-menu-4-fill text-lime1 text-bold text-xl mr-2"></i>
        Uranium top gainers today
      </h2>

      <div id="uranium-compo" className="overflow-x-auto">
        <div className="component-uranium" id="uranium-stocks">
          <table className="w-full uranium-stocks-table min-w-[600px]">
            <thead className="bg-bg text-white/30 border-b border-white/10">
              <tr>
                <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                  Country
                </th>
                <th className="px-2 py-2 md:px-5 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                  Symbol
                </th>
                <th className="px-2 py-2 md:px-5 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                  Name
                </th>
                <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                  Current Price
                </th>
                <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                  Last Price
                </th>
                <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                  Return (1D)
                </th>
                <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                  Volume
                </th>
                <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                  Return (1M)
                </th>
                <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                  Return (1Y)
                </th>
              </tr>
            </thead>
            <tbody className="bg-bg text-gray-300">
              {homeData.top_gainers.map((data) => (
                <tr
                  key={data.id}
                  className="hover:bg-zinc-800/30 py-2 border-b border-white/10 text-[13px] text-start"
                >
                  <td
                    className="px-4 py-[16px]"
                    dangerouslySetInnerHTML={{
                      __html: getCountryFlag(data.country_name),
                    }}
                  />
                  <td className="px-5 py-[16px] font-semibold">
                    {data.symbols}
                  </td>
                  <td className="px-5 py-[16px] text-[14px]">{data.name}</td>
                  <td className="px-4 py-[16px]">
                    ${parseFloat(data.current_price).toFixed(2)}
                  </td>
                  <td className="px-4 py-[16px]">
                    ${parseFloat(data.last_price).toFixed(2)}
                  </td>
                  <td
                    className={`px-4 py-[16px] ${getColorClass(
                      parseFloat(data.change_1d)
                    )}`}
                  >
                    {parseFloat(data.change_1d).toFixed(2)}%
                  </td>
                  <td className="px-4 py-[16px]">
                    {parseInt(data.volume).toLocaleString()}
                  </td>
                  <td
                    className={`px-4 py-[16px] ${getColorClass(
                      parseFloat(data.change_1m)
                    )}`}
                  >
                    {parseFloat(data.change_1m).toFixed(2)}%
                  </td>
                  <td
                    className={`px-4 py-[16px] ${getColorClass(
                      parseFloat(data.change_1y)
                    )}`}
                  >
                    {parseFloat(data.change_1y).toFixed(2)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default UraniumTableGainers;
