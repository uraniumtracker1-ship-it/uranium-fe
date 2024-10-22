import { data } from "../forward-uranium"; 
import Chart from "react-apexcharts";

// Custom function to format YYYY-MM to 'Mon YYYY' (e.g., 'Oct 2024')
const formatDate = (dateStr) => {
  const [year, month] = dateStr.split("-");
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${months[parseInt(month) - 1]} ${year}`;
};

const Data1ForwardUranium = () => {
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
    stroke: {
      curve: "smooth", // Make the line smooth
      width: 2, // Line width
    },
    xaxis: {
      categories: dates,
      labels: {
        style: {
          colors: "#9ca3afa2",
          fontSize: "10px",
        },
        offsetY: 10,
        rotate: -90, // Set labels to vertical
        hideOverlappingLabels: true, // Hide overlapping labels
      },
      axisBorder: {
        show: true,
        color: "#9ca3afa2",
      },
      axisTicks: {
        show: true,
        color: "#9ca3afa2",
      },
    },
    yaxis: {
      min: 76, // Set minimum Y-axis value to include 76
      max: 96, // Set maximum Y-axis value to give room for higher prices
      tickAmount: 2, // Number of ticks on the Y-axis (including 76.8696)
      labels: {
        formatter: (val) => `${val.toFixed(0)}`, // Ensure Y-axis shows 4 decimals
        style: {
          colors: "#9ca3afa2",
        },
      },
      title: {
        // text: data.unit, // Show the unit (USD/Pound)
        style: {
          color: "#9ca3afa2",
          fontSize: "11px",
        },
      },
    },
    tooltip: {
      theme: "dark",
      x: {
        formatter: (val, { dataPointIndex }) => {
          // Format the tooltip to show date
          return `Date: ${dates[dataPointIndex]}`;
        },
      },
      y: {
        formatter: (val) => `Price: $${val}`, // Format tooltip for y-axis
      },
    },
    grid: {
      borderColor: "#2727274b",
    },
    colors: ["#07c391"], // Color for the line
  };

  return (
    <div className="bg-zinc-800/4 border md:border-none border-[#373535] rounded-lg shadow-md p-4">
      <h1 className="font-medium text-white text-lg lg:text-xl mt-2">
        {data.title}
      </h1>
      {/* <p className="mt-2 font-light text-white/70 text-sm">
        source:{" "}
        <a
          target="_blank"
          rel="noopener noreferrer"
          className="text-white/50 hover:text-lime2 transition-all duration-200"
        >
          -
        </a>
      </p> */}
      <div className="mt-5 md:-ml-[16px] ml-0 pr-0 md:pr-2">
        <Chart
          options={chartOptions}
          series={series}
          type="line"
          height={310}
        />
      </div>
    </div>
  );
};

export default Data1ForwardUranium;
