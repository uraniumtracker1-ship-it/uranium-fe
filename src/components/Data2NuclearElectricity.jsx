import React from "react";
import Chart from "react-apexcharts";

const Data2NuclearElectricity = () => {
  const data = {
    labels: [
      "1970",
      "1972",
      "1974",
      "1976",
      "1978",
      "1980",
      "1982",
      "1984",
      "1986",
      "1988",
      "1990",
      "1992",
      "1994",
      "1996",
      "1998",
      "2000",
      "2002",
      "2004",
      "2006",
      "2008",
      "2010",
      "2012",
      "2014",
      "2016",
      "2018",
      "2020",
      "2022",
    ],
    series: [
      {
        name: "West & Central Europe",
        data: [
          0, 10, 30, 50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 1000,
          1100, 1200, 1300, 1400, 1500, 1600, 1700, 1800, 1900, 2000, 2100,
          2200, 2300,
        ],
      },
      {
        name: "North America",
        data: [
          0, 50, 100, 200, 300, 500, 600, 700, 900, 1100, 1300, 1500, 1600,
          1700, 1800, 1900, 2000, 2100, 2200, 2300, 2400, 2500, 2600, 2700,
          2800, 2900, 3000,
        ],
      },
      {
        name: "East Europe & Russia",
        data: [
          0, 0, 10, 20, 40, 60, 80, 100, 120, 150, 180, 210, 240, 270, 300, 330,
          360, 390, 420, 450, 480, 510, 540, 570, 600, 630, 660,
        ],
      },
      {
        name: "Asia",
        data: [
          0, 0, 0, 10, 20, 40, 60, 100, 150, 200, 250, 300, 350, 400, 450, 500,
          550, 600, 650, 700, 750, 800, 850, 900, 950, 1000, 1100,
        ],
      },
      {
        name: "Africa",
        data: [
          0, 0, 0, 0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130,
          140, 150, 160, 170, 180, 190, 200, 210, 220, 230,
        ],
      },
      {
        name: "South America",
        data: [
          0, 0, 0, 0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130,
          140, 150, 160, 170, 180, 190, 200, 210, 220, 230,
        ],
      },
    ],
  };

  const chartOptions = {
    chart: {
      type: "line", // Change chart type to line
      height: 400,
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: false,
      },
    },
    title: {
      align: "left",
      style: {
        color: "#",
        fontSize: "10px",
      },
    },
    stroke: {
      curve: "smooth", // Optional: to make the line smooth
      width: 2,
    },
    xaxis: {
      categories: data.labels,
      labels: {
        style: {
          colors: "#ffffff",
          fontSize: "10",
        },
      },
    },
    yaxis: {
      title: {
        text: "Electricity Production (TWh)",
        style: {
          color: "#ffffff9c",
          fontWeight: "300"
        },
      },
      labels: {
        style: {
          colors: "#ffffff",
        },
      },
    },
    legend: {
      position: "top",
      horizontalAlign: "center",
      labels: {
        colors: "#ffffff",
      },
    },
    tooltip: {
      theme: "dark",
    },
    grid: {
      borderColor: "#ffffff14", // Optional: set grid color
    },
  };

  return (
    <div className="bg-zinc-800/40 rounded-lg shadow-md p-5 px-7">
      <Chart
        options={chartOptions}
        series={data.series}
        type="line"
        height={400}
      />

      <h1 className="font-bold mt-3 text-white text-xl">Nuclear Electricity</h1>
      <p className="text-white/40 text-[15px] mt-2 font-light">
        Nuclear reactors generated a total of 2602 TWh of electricity in 2023,
        up 58 TWh from 2544 TWh in 2022, but still down 51 TWh on the 2653 TWh
        generated in 2021. A key contributor to the recovery in 2023 was the 42
        TWh increase in generation in France, recovering around half of the
        reduction in output that was caused by extended outages the previous
        year.
      </p>
    </div>
  );
};

export default Data2NuclearElectricity;
