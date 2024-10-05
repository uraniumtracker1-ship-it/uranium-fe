import React from "react";
import Chart from "react-apexcharts";

const Data1NuclearElectricity = ({ data }) => {
  // Prepare chart data for Horizontal Bar chart
  const series = data.reactorAges.map((reactor) => {
    return {
      name: `Age: ${reactor.age}`,
      data: data.data.map((item) => {
        const breakdown = item.breakdown.find(
          (ageGroup) => ageGroup.age === reactor.age
        );
        return breakdown ? breakdown.value : 0;
      }),
    };
  });

  // Chart options
  const options = {
    chart: {
      type: "bar",
      height: 400,
      background: "#", // Dark background for the chart area
      foreColor: "#", // Text color
      toolbar: {
        show: false, // Hide the toolbar
      },
      zoom: {
        enabled: false, // Disable zooming when scrolling
      },
    },
    title: {
      // text: data.title,
      align: "center",
      style: {
        fontSize: "20px",
        color: "#ffffff",
      },
    },
    xaxis: {
      categories: data.data.map((item) => item.year), // X-axis: Years
      title: {
        text: data.xAxis.label,
        style: {
          color: "#ffffff",
        },
      },
      labels: {
        style: {
          colors: "rgba(255, 255, 255, 0.8)", // X-axis label color
        },
      },
      axisBorder: {
        show: true,
        color: "rgba(255, 255, 255, 0.2)", // Border color
      },
    },
    yaxis: {
      title: {
        text: `${data.yAxis.label} (${data.yAxis.unit})`,
        style: {
          color: "#ffffff",
        },
      },
      labels: {
        style: {
          colors: "rgba(255, 255, 255, 0.8)", // Y-axis label color
        },
      },
      axisBorder: {
        show: true,
        color: "rgba(255, 255, 255, 0.2)", // Border color
      },
    },
    plotOptions: {
      bar: {
        horizontal: true, // Horizontal bars
        dataLabels: {
          position: "end", // Data labels on the end of the bars
        },
      },
    },
    dataLabels: {
      enabled: true,
      style: {
        colors: ["#ffffff"], // Data label color
      },
    },
    tooltip: {
      theme: "dark", // Tooltip theme
      style: {
        fontSize: "14px",
      },
    },
    legend: {
      position: "bottom",
      labels: {
        colors: "#ffffff", // Legend text color
      },
    },
  };

  return (
    <div className="bg-zinc-800/4 border border-[#373535] rounded-lg shadow-md p-5 px-5">
      <Chart options={options} series={series} type="bar" height={370} />

      <h1 className="font-bold text-white text-lg lg:text-xl mt-6">
        {data.title}
      </h1>
      {/* <p className="font-medium text-white/70 mt-2 text-center text-[14px]">
        {data.dataSource}
      </p> */}
    </div>
  );
};

export default Data1NuclearElectricity;
