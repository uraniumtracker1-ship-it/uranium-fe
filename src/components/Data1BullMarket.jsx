import React from "react";
import ReactApexChart from "react-apexcharts";

const Data1BullMarket = ({ data }) => {
  const years = Object.keys(data.uranium_prices);
  const prices = Object.values(data.uranium_prices).map(
    (price) => parseFloat(price.slice(1))
  );

  const options = {
    chart: {
      type: "line",
      height: 350,
      background: "#",
      toolbar: { show: false },
      zoom: { enabled: false },
    },
    xaxis: {
      categories: years,
      labels: { style: { colors: "#9ca3afa2" } },
      axisBorder: { show: true, color: "#9ca3afa2" },
      axisTicks: { show: true, color: "#9ca3afa2" },
    },
    yaxis: {
      labels: { style: { colors: "#9ca3afa2" } },
    },
    stroke: { curve: "smooth", width: 3 },
    grid: { borderColor: "#2727274b" },
    tooltip: {
      theme: "dark",
      x: { format: "yyyy" },
      style: { fontSize: "12px", color: "#9ca3afa2" },
    },
    colors: ["#08c089"],
  };

  const series = [
    {
      name: "Uranium Prices (USD)",
      data: prices,
    },
  ];

  return (
    <div className="bg-zinc-800/4 border md:border-none border-[#373535] rounded-lg shadow-md p-4 overflow-x-auto">
       <h1 className="font-medium text-white text-lg lg:text-xl mt-2">
        New Uranium Bull Market is Underway, Potentially with Room to Run
      </h1>
      <p className="font-medium text-gray-400 mt-2 text-[14px]">
        {/* Growing production/demand imbalance and future utiliy contracting are providing primary support for uranium prices */}
      </p>
      <p className="mt-2 font-light text-white/70 text-sm">
          source:{" "}
          <a
            target="_blank"
            className="text-white/50 hover:text-lime2 transition-all duration-200"
            href="https://www.uranium.info"
          >
            uranium.info
          </a>
        </p>
      <div className="mt-5 ml-0 md:-ml-[16px] pr-0 md:pr-2">
        <ReactApexChart
          options={options}
          series={series}
          type="line"
          height={280}
        />
      </div>
     
    </div>
  );
};

export default Data1BullMarket;


// chart image ====================================================================== 

// import chart from "../../src/assets/DataPage_Img/Bull Market Graph- Transparent.png"

// const Data1BullMarket = () => {
 
//   return (
//     <div className="bg-zinc-800/4 border md:border-none border-[#373535] rounded-lg shadow-md p-4 overflow-x-auto">
//        <h1 className="font-medium text-white text-lg lg:text-xl mt-2">
//         New Uranium Bull Market is Underway, Potentially with Room to Run
//       </h1>
//       <p className="font-medium text-gray-400 mt-2 text-[14px]">
//         Growing production/demand imbalance and future utiliy contracting are providing primary support for uranium prices
//       </p>
//       <div className="-mt-5 w-full h-[620px] ml-0 md:-ml-[110px] pr-0 md:pr-2">
//        <img className="h-full w-full" src={chart} alt="" />
//       </div>
     
//     </div>
//   );
// };

// export default Data1BullMarket;
