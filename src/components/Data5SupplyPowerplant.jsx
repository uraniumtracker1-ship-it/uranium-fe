import React from "react";
import { data } from "../powerplant";
import Chart from "react-apexcharts";

const Data5SupplyPowerplant = () => {
  // Prepare the data for the chart
  const years = data.data.map((item) => item.year);
  const domesticConcentrateProduction = data.data.map(
    (item) => item.domestic_concentrate_production
  );
  const purchasedImports = data.data.map((item) => item.purchased_imports);
  const usPowerPlantPurchases = data.data.map(
    (item) => item.us_power_plant_purchases_from_domestic_suppliers || 0
  );

  const chartOptions = {
    chart: {
      type: "line",
      height: 350,
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: false,
      },
    },
    tooltip: {
      theme: "theme",
      x: {
        formatter: (value, { seriesIndex, dataPointIndex }) => {
          // Display the year corresponding to the data point index
          return years[dataPointIndex]; // Use the year based on the index
        },
      },
    },
    title: {
      align: "center",
      style: {
        fontSize: "16px",
        color: "#494949a1",
      },
    },
    xaxis: {
      categories: years, // Keep all years for X-axis
      labels: {
        style: {
          colors: "#494949a1",
          fontSize: 12,
        },
        rotate: 0, // Set the rotation to 0 for horizontal labels
      },
      axisBorder: {
        show: true,
        color: "#494949a1",
      },
      axisTicks: {
        show: true,
        color: "#494949a1",
      },
      tickAmount: 6, // Adjust this for more ticks if necessary
    },
    yaxis: {
      title: {
        style: {
          color: "#494949a1",
          fontSize: 11,
        },
      },
      labels: {
        style: {
          colors: "#494949a1",
        },
      },
    },
    stroke: {
      curve: "smooth",
      width: 2,
    },
    colors: [
      "#087d5a", // color for region 1
      "#4DEBC0", // color for region 2
      "#0ec09c",
    ],
    legend: {
      show: false,
      position: "top",
    },
    grid: {
      borderColor: "#3333333e",
    },
  };

  const chartSeries = [
    {
      name: "Domestic Concentrate Production",
      data: domesticConcentrateProduction,
    },
    {
      name: "Purchased Imports",
      data: purchasedImports,
    },
    {
      name: "US Power Plant Purchases from Domestic Suppliers",
      data: usPowerPlantPurchases,
    },
  ];

  return (
    <div className="px-6 md:px-20 pb-10 my-14">
      <div className="bg-zinc-800/4 p-4 px-7 border border-date/20 rounded-lg ">
        <div>
          <h1 className="font-medium text-black1/90 text-lg lg:text-xl mt-2">
            Sources of uranium for U.S. nuclear power plants, 1950-2022
          </h1>
          <p className="mt-2 font-normal text-date text-sm">
            source:{" "}
            <a
              target="_blank"
              className="text-date hover:text-green transition-all duration-200"
              href="https://www.eia.gov/energyexplained/nuclear/where-our-uranium-comes-from.php"
            >
              eia.gov
            </a>
          </p>
        </div>
        <div className="mt-7">
          <Chart
            options={chartOptions}
            series={chartSeries}
            type="line"
            height={350}
          />
        </div>
      </div>
    </div>
  );
};

export default Data5SupplyPowerplant;
