import React from "react";
import ReactApexChart from "react-apexcharts";

const Data1NuclearElectricity = ({ data }) => {
  // Prepare the series data for ApexCharts
  const series = data.reactorAges.map((reactor, index) => ({
    name: `Age: ${reactor.age}`,
    data: data.data.map(
      (item) =>
        item.breakdown.find((ageGroup) => ageGroup.age === reactor.age)
          ?.value || 0
    ),
  }));

  // Prepare the categories (years) for the X-axis
  const categories = data.data.map((item) => item.year);

  // Define custom colors for each age group
  const customColors = ["#02a071", "#33c69a", "#2f9073", "#61c1a4", "#00ffae"];

  // Chart options
  const options = {
    chart: {
      type: "bar",
      height: 240,
      background: "#",
      toolbar: { show: false },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        borderRadius: 2,
        columnWidth: "94%",
        dataLabels: {
          position: "top",
        },
      },
    },
    dataLabels: {
      enabled: false,
    },
    legend: {
      show: false,
    },
    xaxis: {
      categories,
      labels: { style: { colors: "#9ca3afa2" } },
      axisBorder: {
        show: true,
        color: "#9ca3afa2", // Change this to the desired color for the X-axis line
      },
      axisTicks: {
        show: true,
        color: "#9ca3afa2", // Change this to the desired color for the tick marks
      },
    },
    yaxis: {
      labels: { style: { colors: "#9ca3afa2" } },
    },
    tooltip: {
      theme: "dark",
    },
    grid: {
      borderColor: "#2727274b",
    },
    // Set the colors for the bars using the custom colors array
    colors: customColors,
  };

  return (
    <div className="bg-zinc-800/4 borde border-[#373535] rounded-lg shadow-md">
      <div className="-ml-[16px] pr-2">
        <ReactApexChart
          options={options}
          series={series}
          type="bar"
          height={240}
        />
      </div>
      <h1 className="font-medium text-white text-lg lg:text-xl mt-2">
        {data.title}
      </h1>
    </div>
  );
};

export default Data1NuclearElectricity;
