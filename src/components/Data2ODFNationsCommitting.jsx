import { useState, useEffect } from "react";
import Chart from "react-apexcharts";
import axios from "axios";
import "leaflet/dist/leaflet.css";
import map from "../assets/map.png";
import { NATIONS_COMMITING } from "../api/uraniumAPI";

const Data2ODFNationsCommitting = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_URL = NATIONS_COMMITING;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(API_URL);
        if (response.data) {
          setData(response.data);
        } else {
          setData(null); // Handle empty or null data
        }
      } catch (err) {
        setError(err); // Handle API errors
      } finally {
        setLoading(false); // End loading state
      }
    };

    fetchData();
  }, []);

  // Handle loading state
  if (loading) {
    return <div>Loading...</div>;
  }

  // Handle error state
  if (error) {
    return <div>Error: {error.message}</div>;
  }

  // Handle no data available
  if (!data) {
    return <div>No data available</div>;
  }

  const commitmentTypes = data.commitment_types || {
    "Net-zero Target in Law": 0,
    "Net-zero Target in Policy Document": 0,
    "Net-zero Target in Political Pledge": 0,
    "No Document Submitted": 0,
  };

  const pieChartData = {
    series: [
      commitmentTypes["Net-zero Target in Law"] || 0,
      commitmentTypes["Net-zero Target in Policy Document"] || 0,
      commitmentTypes["Net-zero Target in Political Pledge"] || 0,
      commitmentTypes["No Document Submitted"] || 0,
    ],
    options: {
      chart: {
        type: "pie",
        responsive: [
          {
            breakpoint: 768,
            options: {
              chart: {
                width: "100%",
                height: 250,
              },
              legend: {
                position: "bottom",
              },
            },
          },
        ],
      },
      labels: [
        "Net-zero Target in Law",
        "Net-zero Target in Policy Document",
        "Net-zero Target in Political Pledge",
        "No Document Submitted",
      ],
      colors: ["#f9c74f", "#4361ee", "#f3722c", "#adb5bd"],
      legend: {
        position: "bottom",
        labels: {
          colors: "#494949a1",
        },
      },
      tooltip: {
        theme: "light",
      },
      dataLabels: {
        style: {
          colors: ["#494949a1"],
        },
      },
    },
  };

  const percentageCovered = data.pie_chart
    ? data.pie_chart.percentage_covered || 0
    : 0;

  return (
    <div className="bg-zinc-800/4 border border-date/20 rounded-lg p-5 px-5 mt-14">
      <h1 className="font-bold text-black1/90 text-xl">
        3. Nations Zero Emissions Targets
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2">
        {/* Leaflet World Map */}
        <div className="mt-5 w-full flex flex-col justify-center">
          <p className="text-lightgray text-[15px] w-full my-6 flex items-center">
            <span className="text-5xl font-bold text-green mr-2">
              {data.main_statistic?.parties || 0}
            </span>{" "}
            parties, representing {data.main_statistic?.countries || 0}{" "}
            countries and{" "}
            {data.main_statistic?.percentage_of_global_emissions || 0}% of
            global greenhouse gas emissions (GHGs), have communicated a net-zero
            target.
          </p>

          <div className="scale-[0.97]">
            <img className="w-full h-full object-cover" src={map} alt="" />
          </div>
        </div>
        {/* ApexCharts Pie chart */}
        <div className="py-3 mt-10 w-full flex flex-col justify-center">
          <div
            className="mx-auto"
            style={{
              width: "100%",
              maxWidth: "370px",
              marginBottom: "30px",
            }}
          >
            <Chart
              options={pieChartData.options}
              series={pieChartData.series}
              type="pie"
              height={370}
              width="100%"
            />
          </div>
          <p className="text-white/50 mt-4 text-center">
            {percentageCovered}% of global emissions are covered by these
            targets.
          </p>
          <p className="mt-1 text-center font-light text-white/70 text-sm">
            source:{" "}
            <a
              target="_blank"
              className="text-white/50 hover:text-lime2 transition-all duration-200"
              href="https://www.climatewatchdata.org/"
            >
              climatewatchdata.org
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Data2ODFNationsCommitting;
