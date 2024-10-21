import { useState } from "react";
import Chart from "react-apexcharts";

const Data1PJM2Resource = () => {
  const [chartData] = useState({
    series: [
      {
        name: "PJM Capacity Market Auction Resource Clearing Price (RTO)",
        type: "column",
        data: [
          41, 112, 102, 174, 110, 16, 28, 126, 136, 59, 120, 165, 100, 77, 140,
          50, 34, 29, 270,
        ],
      },
      {
        name: "U3O8 (RHS)",
        type: "line",
        data: [
          230, 120, 105, 150, 120, 110, 90, 90, 90, 55, 57, 60, 55, 77, 100,
          115, 220, 220, 275,
        ],
      },
    ],
    options: {
      chart: {
        background: "#",
        foreColor: "#9ca3afa2",
        toolbar: { show: false },
        zoom: { enabled: false },
      },
      stroke: { width: [0, 2] },
      plotOptions: {
        bar: { borderRadius: 2, columnWidth: "76%" },
      },
      dataLabels: { enabled: false },
      colors: ["#087d5a", "#5ad8b3"],
      xaxis: {
        categories: [
          "2007",
          "2008",
          "2009",
          "2010",
          "2011",
          "2012",
          "2013",
          "2014",
          "2015",
          "2016",
          "2017",
          "2018",
          "2019",
          "2020",
          "2021",
          "2022",
          "2023",
          "2024",
          "2025",
        ],
        labels: {
          style: { colors: "#9ca3afa2", fontSize: "12.9px" },
          // rotate: 90,
          // trim: true,
          // offsetX: 0,
          offsetY: 5,
        },
        axisBorder: { show: true, color: "#9ca3afa2" },
        axisTicks: { show: true, color: "#9ca3afa2" },
      },
      yaxis: [
        {
          labels: { style: { colors: "#9ca3afa2", fontSize: 10 } },
        },
        {
          opposite: true,
          labels: { style: { colors: "#9ca3afa2" } },
        },
      ],
      grid: { borderColor: "#2727274b" },
      tooltip: { theme: "dark" },
      legend: {
        show: false,
      },
    },
  });

  return (
    <div className="bg-zinc-800/4 border md:border-none border-[#373535] rounded-lg shadow-md p-4">
       <h1 className="font-medium text-white text-lg lg:text-xl mt-2">
        PJM resource clearing price versus U3O8*
      </h1>
      <p className="mt-2 font-light text-white/70 text-sm">
          source:{" "}
          <a
            target="_blank"
            className="text-white/50 hover:text-lime2 transition-all duration-200"
            // href="#"
          >
            Citigroup Inc
          </a>
        </p>
      <div className="mt-5 md:-ml-[16px] ml-0 pr-0 md:pr-2">
        <Chart
          options={chartData.options}
          series={chartData.series}
          type="line"
          height={300}
        />
      </div>
     
    </div>
  );
};

export default Data1PJM2Resource;
