import React, { useState, useEffect } from "react";
import Chart from "react-apexcharts";
import axios from "axios";
import { FUTURE_ESTIMATED_ELECTRICITY } from "../api/uraniumAPI";
import SEO from "./SEO";

const Data2ODFElectricityDemand = () => {
  const [data, setData] = useState(null); // State for API data
  const [loading, setLoading] = useState(true); // State for loading
  const [error, setError] = useState(null); // State for error handling

  // API endpoint (replace with your actual API URL)
  const API_URL = FUTURE_ESTIMATED_ELECTRICITY;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(API_URL);
        if (response.data && Object.keys(response.data).length > 0) {
          setData(response.data); // Set the fetched data
        } else {
          setData(null); // Handle empty data response
        }
      } catch (err) {
        setError(err); // Capture any errors
      } finally {
        setLoading(false); // Set loading to false after fetching
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <div>Loading...</div>; // Show loading indicator
  }

  if (error) {
    return <div>Error: {error.message}</div>; // Show error message
  }

  if (!data) {
    return <div>No data available</div>; // Show message if data is null or empty
  }

  // Prepare chart data
  const chartData = {
    series: [
      {
        name: "World Electricity Demand (TWh)",
        data: Object.values(data.chart_data || {}).map((value) => {
          if (
            typeof value === "string" &&
            value.toLowerCase().includes("higher than 2021")
          ) {
            return data.chart_data["2021"] * 1.02; // Assuming 2% higher than 2021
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
      plotOptions: {
        bar: { borderRadius: 4, horizontal: false },
      },
      dataLabels: { enabled: false },
      xaxis: {
        categories: Object.keys(data.chart_data || {}),
        labels: { style: { colors: "#494949a1" } },
        title: {
          text: "Year",
          style: { color: "#494949a1", fontWeight: 100, fontSize: 10 },
        },
      },
      yaxis: {
        title: {
          text: "TWh (Terawatt-hour)",
          style: { color: "#494949a1", fontWeight: 100, fontSize: 10 },
        },
        labels: { style: { colors: "#494949a1" } },
      },
      title: {
        align: "left",
        style: { color: "#494949a1" },
      },
      tooltip: { theme: "light" },
      colors: ["#1DBF8D"],
      grid: { borderColor: "#3333333e" },
      legend: {
        labels: { colors: "#494949a1" },
      },
    },
  };

  return (
    <div className="border border-date/20 rounded-lg p-7 px-7">
      <SEO
        title="Projected Electricity Demand Growth | Global Energy Consumption Trends"
        description="Explore global electricity demand growth trends, with record-breaking projections from the U.S. Energy Information Administration. Discover how nuclear power supports rising energy needs and decarbonization goals."
        keywords="Electricity demand growth, Global energy consumption, Energy market trends, Power demand forecast, Nuclear energy role, Decarbonization, Energy infrastructure"
        path="/projected-electricity-demand"
      />

      <h1 className="font-bold text-back1/90 text-lg mt-3">
        ⁠Projected Electricity Demand Growth
      </h1>
      <p className="text-lightgray text-[14px] mt-2">{data.headline}</p>
      <p className="mt-1 font-normal text-date text-sm">
        Source: IEA World Energy Outlook 2023 Net Zero Emissions Scenario
      </p>

      {/* Chart container */}
      <div className="py-1 mt-10 w-full" style={{ width: "100%" }}>
        <Chart
          options={chartData.options}
          series={chartData.series}
          type="bar"
          height={260}
        />
      </div>
    </div>
  );
};

export default Data2ODFElectricityDemand;
