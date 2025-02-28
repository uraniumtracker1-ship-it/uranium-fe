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
  // Filter the dates to show every third month for x-axis labels
  const allDates = data.data.map((item) => formatDate(item.date));
  const visibleDates = allDates.map((date, index) =>
    index % 3 === 0 ? date : ""
  );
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
      curve: "smooth",
      width: 2,
    },
    xaxis: {
      categories: visibleDates,
      labels: {
        style: {
          colors: "#494949a1",
          fontSize: fontSize,
        },
        offsetY: 10,
        rotate: -45,
        trim: false,
        hideOverlappingLabels: false,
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
          // Always show the full date in tooltip using allDates
          return ` ${allDates[dataPointIndex]}`;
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
      <SEO
        title="Uranium Forward Curve | Future Price Projections & Market Trends"
        description="Explore the uranium forward curve, showcasing projected uranium prices based on market expectations. Gain insights into long-term pricing trends, supply and demand dynamics, and investor sentiment."
        keywords="Uranium forward curve, Future uranium prices, Uranium market trends, Uranium price projections, Supply and demand analysis, Long-term uranium pricing"
        path="/forward-uranium"
      />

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
            className="text-date hover:text-green2 transition-all duration-200"
          >
            Citigroup Inc.
          </a>
        </p>
        <p className="mt-1.5 text-black1/70 text-sm">{desc}</p>
      </div>
    </div>
  );
};

export default Data1ForwardUranium;
