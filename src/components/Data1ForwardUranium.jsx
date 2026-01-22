import { data } from "../forward-uranium";
import Chart from "react-apexcharts";
import SEO from "./SEO";

const formatDate = (dateStr) => {
  const [year, month] = dateStr.split("-");
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  return `${months[parseInt(month) - 1]} ${year}`;
};

const Data1ForwardUranium = ({
  desc,
  fontSize,
  height = 333,
  legend = false,
}) => {
  // Debug: Check if data is available
  console.log("Forward uranium data:", data);
  
  // Filter the dates to show every third month for x-axis labels
  const allDates = data.data.map((item) => formatDate(item.date));
  const prices = data.data.map((item) => item.price);

  console.log("All dates:", allDates);
  console.log("Prices:", prices);

  // Create categories for x-axis - use all dates but style them to show every 3rd
  const categories = allDates;

  const series = [
    {
      name: data.title,
      data: prices,
    },
  ];

  console.log("Series:", series);

  const chartOptions = {
    chart: {
      type: "line",
      height: 400,
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: false,
      },
    },
    legend: {
      show: legend,
      position: "top",
    },
    stroke: {
      curve: "smooth",
      width: 2,
    },
    xaxis: {
      categories: categories,
      labels: {
        style: {
          colors: "#494949a1",
          fontSize: fontSize,
        },
        offsetY: 10,
        rotate: -45,
        trim: false,
        hideOverlappingLabels: true,
        maxHeight: 120,
      },
      axisBorder: {
        show: true,
        color: "#b9b7b767",
      },
      axisTicks: {
        show: true,
        color: "#c0c0c067",
      },
      tickAmount: undefined,
      tickPlacement: "on",
    },
    yaxis: {
      min: 76,
      max: 96,
      tickAmount: 2,
      labels: {
        formatter: (val) => `${val.toFixed(0)}`,
        style: {
          colors: "#494949a1",
          fontSize: fontSize,
        },
      },
      title: {
        style: {
          color: "#494949a1",
          fontSize: "11px",
        },
      },
    },
    tooltip: {
      theme: "light",
      x: {
        formatter: (val, { dataPointIndex }) => {
          // Always show the full date in tooltip using categories
          return ` ${categories[dataPointIndex]}`;
        },
      },
      y: {
        formatter: (val) => `Price: $${val}`,
      },
    },
    grid: {
      borderColor: "#3333333e",
    },
    colors: ["#07c391"],
  };

  return (
    <div className="bg-green/0 border-date/20 rounded-lg">
      <div className="pl-3 mb-4">
        <h1 className="font-medium text-black1/90 text-lg lg:text-xl">
          Uranium Forward Curve
        </h1>
        <p className="mt-1 font-medium text-date text-sm">
          Source:{" "}
          <a
            target="_blank"
            className="text-date hover:text-green2 transition-all duration-200"
          >
            Citigroup Inc.
          </a>
        </p>
        <p className="mt-1.5 text-black1/70 text-sm">{desc}</p>
      </div>
      <div className="mt- md:-ml-[16px] ml-0 pr-0 md:pr-2">
        <Chart
          options={chartOptions}
          series={series}
          type="line"
          height={height}
        />
      </div>
    </div>
  );
};

export default Data1ForwardUranium;
