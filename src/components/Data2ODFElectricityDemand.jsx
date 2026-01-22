import React, { useState, useEffect } from "react";
import Chart from "react-apexcharts";
import axios from "axios";
import { FUTURE_ESTIMATED_ELECTRICITY } from "../api/uraniumAPI";
import SEO from "./SEO";

const Data2ODFElectricityDemand = () => {
  const [data, setData] = useState(null); // State for API data
  const [loading, setLoading] = useState(true); // State for loading
  const [error, setError] = useState(null); // State for error handling

  // API endpoint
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

  // Prepare chart data with proper time-series formatting
  const chartData = {
    series: [
      {
        name: "World Electricity Demand (TWh)",
        data: Object.entries(data.chart_data || {}).map(([year, value]) => ({
          x: parseInt(year.replace('E', '')), // Remove 'E' suffix for estimated years
          y: parseFloat(value) || 0
        })),
      },
    ],
    options: {
      chart: {
        type: "bar",
        background: "#",
        toolbar: { show: false },
      },
      plotOptions: {
        bar: { 
          borderRadius: 4, 
          horizontal: false,
          columnWidth: "45%", // Reduced width for better spacing
          distributed: false
        },
      },
      dataLabels: { enabled: false },
      xaxis: {
        type: "numeric", // Use numeric axis for proper time scaling
        min: 2022,
        max: 2050,
        tickAmount: 8, // Increased to show more years
        labels: { 
          style: { colors: "#494949a1" },
          formatter: function(val) {
            // Add 'E' suffix for estimated years
            return val >= 2026 ? val + 'E' : val.toString();
          }
        },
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
        labels: { 
          style: { colors: "#494949a1" },
          formatter: function(val) {
            return (val / 1000).toFixed(0) + 'k';
          }
        },
      },
      title: {
        align: "left",
        style: { color: "#494949a1" },
      },
      tooltip: { 
        theme: "light",
        x: {
          formatter: function(val) {
            return val >= 2026 ? val + 'E (Estimated)' : val.toString();
          }
        },
        y: {
          formatter: function(val) {
            return val.toLocaleString() + ' TWh';
          }
        }
      },
      colors: ["#1DBF8D"],
      grid: { borderColor: "#3333333e" },
      legend: {
        labels: { colors: "#494949a1" },
      },
      annotations: {
        xaxis: [{
          x: 2025.5,
          borderColor: '#999',
          borderWidth: 1,
          strokeDashArray: 5,
          label: {
            text: 'Actual | Projected',
            style: {
              color: '#666',
              fontSize: '10px'
            }
          }
        }]
      }
    },
  };

  return (
    <div className="border border-date/20 rounded-lg p-7 px-7">
      <h1 className="font-bold text-back1/90 text-lg mt-3">
        ⁠Projected Electricity Demand Growth (2022-2050)
      </h1>
      <p className="text-lightgray text-[14px] mt-2">{data.headline}</p>
      <p className="mt-1 font-normal text-date text-sm">
        Source: {data.source}
      </p>
      {data.data_notes && (
        <div className="mt-2 text-xs text-gray-600">
          <p>• 2023: {data.data_notes["2023_actual"]}</p>
          <p>• 2024: {data.data_notes["2024_actual"]}</p>
          <p>• 2025: {data.data_notes["2025_estimated"]}</p>
        </div>
      )}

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
