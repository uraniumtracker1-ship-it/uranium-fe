import { useState } from "react";
import Chart from "react-apexcharts";
import SEO from "./SEO";

const Data1PJM2Resource = ({
  desc,
  fontSize,
  height = 333,
  legend = false,
}) => {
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
        foreColor: "#494949a1",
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
          style: { colors: "#494949a1", fontSize: fontSize }, // Dynamic fontSize
          offsetY: 5,
        },
        axisBorder: {
          show: true,
          color: "#b9b7b767",
        },
        axisTicks: {
          show: true,
          color: "#c0c0c067",
        },
      },
      yaxis: [
        {
          labels: { style: { colors: "#494949a1", fontSize: fontSize } }, // Dynamic fontSize
        },
        {
          opposite: true,
          labels: { style: { colors: "#494949a1", fontSize: fontSize } }, // Dynamic fontSize
        },
      ],
      grid: { borderColor: "#3333333e" },
      tooltip: { theme: "light" },
      legend: {
        show: legend,
        position: "top",
      },
    },
  });

  return (
    <div className=" bg-green/0  border-date/20  rounded-lg p-">
      <SEO
        title="Clearing Price vs U3O8 | Uranium Market Pricing & Trends"
        description="Compare uranium clearing prices with U3O8 spot prices to understand market trends, pricing dynamics, and long-term uranium contract rates."
        keywords="Uranium clearing price, U3O8 spot price, Uranium market trends, Uranium pricing dynamics, Long-term uranium contracts, Uranium price comparison"
        path="/pjm"
      />

      <div className="mt- w-full ">
        <Chart
          options={chartData.options}
          series={chartData.series}
          type="line"
          height={height}
        />
      </div>
      <div className="pl-6 mt-4">
        <h1 className="font-medium text-black1/90 text-lg lg:text-xl mt-2">
          ⁠Clearing Price vs U308
        </h1>
        <p className="mt-1 font-medium text-date text-sm">
          Source:{" "}
          <a
            target="_blank"
            className="text-date hover:text-green2 transition-all duration-200"
            // href="#"
          >
            Citigroup Inc
          </a>
        </p>
        <p className="mt-1.5 text-black1/70 text-sm pr-4">{desc}</p>
      </div>
    </div>
  );
};

export default Data1PJM2Resource;
