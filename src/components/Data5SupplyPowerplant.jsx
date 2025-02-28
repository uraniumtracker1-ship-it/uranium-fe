import { data } from "../powerplant";
import Chart from "react-apexcharts";
import SEO from "./SEO";

const Data5SupplyPowerplant = ({
  desc,
  fontSize,
  legend = false,
  height = 280,
}) => {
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
      theme: "light",
      x: {
        formatter: (value, { seriesIndex, dataPointIndex }) => {
          // Display the year corresponding to the data point index
          return years[dataPointIndex]; // Use the year based on the index
        },
      },
    },
    title: {
      text: "Sources of Uranium for US Nuclear Power Plants",
      align: "center",
      style: {
        fontSize: fontSize,
        color: "#494949a1",
      },
    },
    xaxis: {
      categories: years, // Keep all years for X-axis
      labels: {
        style: {
          colors: "#494949a1",
          fontSize: fontSize,
        },
        rotate: 0, // Set the rotation to 0 for horizontal labels
      },
      axisBorder: {
        show: false,
        color: "#b7b6b6a0",
      },
      axisTicks: {
        show: false,
        color: "#494949a1",
      },
      tickAmount: 6, // Adjust this for more ticks if necessary
    },
    yaxis: {
      title: {},
      labels: {
        style: {
          color: "#494949a1",
          fontSize: fontSize,
        },
      },
    },
    stroke: {
      curve: "smooth",
      width: 2,
    },
    colors: [
      "#087d5a", // color for region 1
      "#606b69", // color for region 2
      "#0ec09c",
    ],
    legend: {
      show: legend,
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
    <div className="px-">
      <SEO
        title="Sources of Uranium for US Nuclear Power Plants | Global Supply Chain"
        description="Explore the key sources of uranium for U.S. nuclear power plants, including imports from Canada, Kazakhstan, and Australia, and the role of domestic production in meeting energy needs."
        keywords="Uranium sources USA, US nuclear power supply, Uranium imports, Domestic uranium production, US energy security, Global uranium suppliers"
        path="/supply-sources-of-uranium-us-power-plants"
      />

      <div className="bg-zinc-800/4 border-date/20 rounded-lg">
        <div className=" -ml-4">
          <Chart
            options={chartOptions}
            series={chartSeries}
            type="line"
            height={height}
          />
        </div>
        <div className="pl-3 mt-4">
          <h1 className="font-medium text-black1/90 text-lg lg:text-xl mt-2">
            ⁠Sources of Uranium for US Nuclear Power Plants
          </h1>
          <p className="mt-2 font-normal text-date text-sm">
            Source:{" "}
            <a
              target="_blank"
              className="text-date hover:text-green transition-all duration-200"
              href="https://www.eia.gov/energyexplained/nuclear/where-our-uranium-comes-from.php"
            >
              eia.gov
            </a>
          </p>
          <p className="mt-1.5 text-black1/70 text-sm">{desc}</p>
        </div>
      </div>
    </div>
  );
};

export default Data5SupplyPowerplant;
