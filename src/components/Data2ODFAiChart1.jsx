import React from "react";
import Chart from "react-apexcharts";

const Data2ODFAiChart1 = ({ data }) => {
  // Prepare the data for the chart
  const consumptionValues = [];
  const labels = [];

  if (
    data &&
    data.dataCenterElectricityConsumption &&
    data.dataCenterElectricityConsumption.data
  ) {
    data.dataCenterElectricityConsumption.data.forEach((item) => {
      if (item.year) {
        consumptionValues.push(item.consumption);
        labels.push(`${item.year} (${item.consumption} TWh)`);
      } else if (item.scenarios) {
        item.scenarios.forEach((scenario) => {
          consumptionValues.push(scenario.consumption);
          labels.push(`${scenario.name} (${scenario.consumption} TWh)`);
        });
      }
    });
  }

  // Chart configuration
  const chartData = {
    series: [
      {
        name: "Data Center Electricity Consumption (TWh)",
        data: consumptionValues,
      },
    ],
    options: {
      chart: {
        type: "line",
        background: "#", // Background color for dark theme
        toolbar: {
          show: false, // Hide toolbar
        },
        zoom: {
          enabled: false,
        },
      },
      stroke: {
        curve: "smooth", // Smooth line curve
        width: 2, // Line width
      },
      colors: ["#4BC0C0"], // Line color
      title: {
        // text: data.dataCenterElectricityConsumption.report || "Electricity Consumption Chart", // Fallback title
        style: {
          color: "#FFFFFF", // Title color
        },
      },
      xaxis: {
        categories: labels,
        title: {
          text: "Years / Scenarios",
          style: {
            color: "#FFFFFF", // X-axis title color
            fontSize: 12,
            fontWeight: 200,
          },
        },
        labels: {
          style: {
            colors: "#FFFFFF", // X-axis labels color
          },
        },
      },
      yaxis: {
        title: {
          text: "Electricity Consumption (TWh)",
          style: {
            color: "#FFFFFF", // Y-axis title color
            fontSize: 12,
            fontWeight: 200,
          },
        },
        labels: {
          style: {
            colors: "#FFFFFF", // Y-axis labels color
          },
        },
        min: 0, // Start y-axis at 0
      },
      tooltip: {
        theme: "dark", // Tooltip theme
        y: {
          formatter: (value) => `${value} TWh`, // Tooltip format
        },
      },
      grid: {
        borderColor: "#44444493", // Grid line color
      },
    },
  };

  return (
    <div className="bg-transparent rounded-md w-full">
      <p className="text-white/35 text-[14px] mt-2">
        {/* {data.dataCenterElectricityConsumption.report} */}
      </p>
      {/* Chart */}
      <div className="py-2 w-full">
        <Chart
          options={chartData.options}
          series={chartData.series}
          type="line"
          height={350} // Adjust height as needed
        />
      </div>
    </div>
  );
};

export default Data2ODFAiChart1;
