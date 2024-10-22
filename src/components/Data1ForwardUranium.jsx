import { data } from "../forward-uranium"; // Ensure this data is correctly structured
import Chart from "react-apexcharts";

// Function to format the date
const formatDate = (dateStr) => {
  const date = new Date(dateStr); // Convert the string to a Date object
  const options = { month: "short", year: "numeric" }; // Specify format options
  return date.toLocaleDateString("en-US", options).replace(",", ""); // Format to 'Oct 24'
};

const Data1ForwardUranium = () => {
  // Prepare the data for the chart
  const dates = data.data.map((item) => formatDate(item.date)); // Format dates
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
          fontSize: "11px",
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
      title: {
        // text: data.unit, // Use the unit from your data
        style: {
          color: "#9ca3afa2",
          fontSize: "11px",
        },
      },
      labels: {
        style: {
          colors: "#9ca3afa2",
        },
      },
      min: 0,
    },

    tooltip: {
      theme: "dark",
      x: {
        formatter: (val, { seriesIndex, dataPointIndex }) => {
          // Get the date corresponding to the x-axis value
          return `Date: ${dates[dataPointIndex]}`; // Use the formatted date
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
      <p className="mt-2 font-light text-white/70 text-sm">
        source:{" "}
        <a
          target="_blank"
          rel="noopener noreferrer"
          className="text-white/50 hover:text-lime2 transition-all duration-200"
          // href="#"
        >
          Citigroup Inc
        </a>
      </p>
      <div className="mt-5 md:-ml-[16px] ml-0 pr-0 md:pr-2">
        <Chart
          options={chartOptions}
          series={series}
          type="line"
          height={300}
        />
      </div>
    </div>
  );
};

export default Data1ForwardUranium;
