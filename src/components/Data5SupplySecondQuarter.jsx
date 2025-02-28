import React from "react";
import { data } from "../Second-quarter";
import Chart from "react-apexcharts";
import SEO from "./SEO";

const Data5SupplySecondQuarter = ({
  desc,
  fontSize,
  legend = false,
  height = 300,
}) => {
  // Prepare the data for the chart
  const years = data.data.map((item) => item.year);
  const firstQuarterProduction = data.data.map(
    (item) => item.first_quarter || 0
  );
  const secondQuarterProduction = data.data.map(
    (item) => item.second_quarter || 0
  );
  const thirdQuarterProduction = data.data.map(
    (item) => item.third_quarter || 0
  );
  const fourthQuarterProduction = data.data.map(
    (item) => item.fourth_quarter || 0
  );

  const series = [
    { name: "Q1 Production", data: firstQuarterProduction },
    { name: "Q2 Production", data: secondQuarterProduction },
    { name: "Q3 Production", data: thirdQuarterProduction },
    { name: "Q4 Production", data: fourthQuarterProduction },
  ];

  const chartOptions = {
    chart: {
      type: "bar",
      height: 400,
      stacked: true, // Set to true for stacked bar graph
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: false,
      },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        borderRadius: 2,
        dataLabels: {
          position: "top",
          enabled: false, // Disable data labels
        },
      },
    },
    dataLabels: {
      enabled: false, // Disable data labels for the entire chart
    },
    xaxis: {
      categories: years,
      labels: {
        style: {
          colors: "#494949a1",
          fontSize: fontSize || "12px", // Use the passed fontSize prop, defaulting to 12px
        },
        rotateAlways: true,
        rotate: -90,
      },
      axisBorder: {
        show: false,
        color: "#494949a1",
      },
      axisTicks: {
        show: false,
        color: "#494949a1",
      },
    },
    yaxis: {
      title: {
        // text: data.unit, // Assuming your data has a unit field
      },
      labels: {
        style: {
          color: "#494949a1",
          fontSize: fontSize || "12px", // Use the passed fontSize prop, defaulting to 12px
        },
      },
      min: 0,
    },
    legend: {
      show: legend,
    },
    tooltip: {
      theme: "light",
      shared: true, // Enable shared tooltip
      intersect: false, // Disable intersection for better visibility
      formatter: function (val, { series, seriesIndex, dataPointIndex }) {
        const year = years[dataPointIndex];
        const q1 = series[0][dataPointIndex];
        const q2 = series[1][dataPointIndex];
        const q3 = series[2][dataPointIndex];
        const q4 = series[3][dataPointIndex];
        return `
          <strong>${year}</strong><br>
          Q1: ${q1}<br>
          Q2: ${q2}<br>
          Q3: ${q3}<br>
          Q4: ${q4}
        `;
      },
    },
    grid: {
      borderColor: "#3333333e",
    },
    colors: [
      "#087d5a", // color for Q1
      "#4DEBC0", // color for Q2
      "#A6F1E2", // color for Q3
      "#1d9579", // color for Q4
    ],
  };

  return (
    <div className="">
      <div className="bg-zinc-800/4  border-date/20 rounded-lg">
        <SEO
          title="US Uranium Production Trends | Domestic Mining and Supply"
          description="Discover the trends in uranium production in the United States, highlighting changes in output, market demand, and efforts to revitalize domestic mining for energy security."
          keywords="US uranium production, Uranium mining USA, Domestic uranium reserves, Energy security, Nuclear fuel supply, Uranium extraction trends"
          path="/supply-uranium-production"
        />

        <div className=" -ml-4">
          <Chart
            options={chartOptions}
            series={series}
            type="bar"
            height={height}
          />
        </div>
        <div className="pl-3 -mt-1">
          <h1 className="font-medium text-black1/90 text-lg lg:text-xl">
            ⁠Production of Uranium in US
          </h1>
          <p className="mt-2 font-normal text-date text-sm">
            Source:{" "}
            <a
              target="_blank"
              className="text-date hover:text-green transition-all duration-200"
              href="https://www.eia.gov/uranium/production/quarterly/" // Assuming your data has a source field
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

export default Data5SupplySecondQuarter;
