import { data } from "../forward-uranium";
import Chart from "react-apexcharts";

// Custom function to format YYYY-MM to 'Mon YYYY' (e.g., 'Oct 2024')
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

const Data1ForwardUranium = ({ fontSize, height = 333, legend = false }) => {
  // Prepare the data for the chart
  const dates = data.data.map((item) => formatDate(item.date)); // Format dates manually
  const prices = data.data.map((item) => item.price);

  const series = [
    {
      name: data.title,
      data: prices,
    },
  ];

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
      curve: "smooth", // Make the line smooth
      width: 2, // Line width
    },
    xaxis: {
      categories: dates,
      labels: {
        style: {
          colors: "#494949a1",
          fontSize: fontSize, // Dynamic fontSize
        },
        offsetY: 10,
        rotate: -90, // Set labels to vertical
        hideOverlappingLabels: true, // Hide overlapping labels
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
    yaxis: {
      min: 76, // Set minimum Y-axis value to include 76
      max: 96, // Set maximum Y-axis value to give room for higher prices
      tickAmount: 2, // Number of ticks on the Y-axis (including 76.8696)
      labels: {
        formatter: (val) => `${val.toFixed(0)}`, // Ensure Y-axis shows 4 decimals
        style: {
          colors: "#494949a1",
          fontSize: fontSize, // Dynamic fontSize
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
          // Format the tooltip to show date
          return ` ${dates[dataPointIndex]}`;
        },
      },
      y: {
        formatter: (val) => `Price: $${val}`, // Format tooltip for y-axis
      },
    },
    grid: {
      borderColor: "#3333333e",
    },
    colors: ["#07c391"], // Color for the line
  };

  return (
    <div className="bg-green/0 border-date/20 rounded-lg">
      <div className="mt- md:-ml-[16px] ml-0 pr-0 md:pr-2">
        <Chart
          options={chartOptions}
          series={series}
          type="line"
          height={height}
        />
      </div>
      <div className="pl-3 mt-4">
        <h1 className="font-medium text-black1/90 text-lg lg:text-xl mt-1">
          Uranium Forward Curve
        </h1>
        <p className="mt-1 font-medium text-date text-sm">
          Source:{" "}
          <a
            target="_blank"
            className="text-date hover:text-lime2 transition-all duration-200"
          >
            Citigroup Inc.
          </a>
        </p>
        <p className="mt-1.5 text-black1/70 text-sm">
          This chart illustrates the uranium forward curve, showing the
          projected prices for uranium at future dates based on...
        </p>
      </div>
    </div>
  );
};

export default Data1ForwardUranium;
