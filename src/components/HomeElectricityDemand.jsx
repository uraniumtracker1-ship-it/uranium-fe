import React, { useState, useEffect } from "react";
import Chart from "react-apexcharts";

const HomeElectricityDemand = () => {
  const [electricityDemandData, setElectricityDemandData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://web-production-d96b.up.railway.app/other-demand/future-estimated-electricity/"
        );
        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }
        const data = await response.json();
        setElectricityDemandData(data);
      } catch (error) {
        console.error("Error fetching data:", error);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <div className="text-white px-6 md:px-20">Loading...</div>;
  }

  if (error) {
    return <div className="text-white px-6 md:px-20">Error loading data</div>;
  }

  // Prepare chart data
  const chartData = {
    series: [
      {
        name: "World Electricity Demand (TWh)",
        data: Object.values(electricityDemandData.chart_data).map((value) => {
          if (
            typeof value === "string" &&
            value.toLowerCase().includes("higher than 2021")
          ) {
            return electricityDemandData.chart_data["2021"] * 1.02; // Assuming 2% higher than 2021
          }
          return parseFloat(value);
        }),
      },
    ],
    options: {
      chart: {
        type: "bar",
        background: "#",
        toolbar: { show: false },
      },
      plotOptions: { bar: { borderRadius: 4, horizontal: false } },
      dataLabels: { enabled: false },
      xaxis: {
        categories: Object.keys(electricityDemandData.chart_data),
        labels: { style: { colors: "#9ca3afa2" } },
        title: {
          //  text: "Year",
           style: { color: "#9ca3afa2", fontSize: 10 } },
      },
      yaxis: {
        title: {
          // text: "TWh (Terawatt-hour)",
          style: { color: "#9ca3afa2", fontSize: 10 },
        },
        labels: { style: { colors: "#9ca3afa2" } },
      },
      tooltip: { theme: "dark" },
      colors: ["#1DBF8D"],
      grid: { borderColor: "#2727274b" },
      legend: { labels: { colors: "#9ca3afa2" } },
    },
  };

  return (
    <div className="rounded-lg shadow-md p-3 md:p-7 md:px-7">
      {/* <h1 className="font-bold text-white text-lg mt-3">
        Electricity Demand estimated To Increase by 165% BY 2050
      </h1> */}
      {/* <p className="text-white  text-[14px] mt-2"></p> */}
      {/* <p className="mt-1 font-light text-white/70 text-sm">
        source: IEA World Energy Outlook 2023 Net Zero Emissions Scenario
      </p>{" "}
      */}
      {/* Chart container */}
      <div className="py-1 w-full" style={{ width: "100%" }}>
        <Chart
          options={chartData.options}
          series={chartData.series}
          type="bar"
          height={300}
        />
      </div>
    </div>
  );
};

export default HomeElectricityDemand;
