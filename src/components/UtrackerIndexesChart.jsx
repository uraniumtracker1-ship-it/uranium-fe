import React, { useState, useEffect } from "react";
import ReactApexChart from "react-apexcharts";

const UtrackerIndexesChart = () => {
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await fetch(
        "https://web-production-d96b.up.railway.app/api/uranium-index/"
      );
      const rawData = await response.json();
      const data = Array.isArray(rawData) ? rawData[0] : rawData;

      if (!data) {
        throw new Error("No data received from API");
      }

      const indexProperties = Object.keys(data).filter(
        (key) => typeof data[key] === "object" && key.includes("index")
      );

      if (indexProperties.length === 0) {
        throw new Error("No index data found in API response");
      }

      const dates = new Set();
      indexProperties.forEach((prop) => {
        if (data[prop]) {
          Object.keys(data[prop]).forEach((date) => dates.add(date));
        }
      });

      const sortedDates = Array.from(dates).sort();

      // Map the API keys to the desired full names
      const indexFullNames = {
        utracker_uranium_index: "Utracker Proprietary Index",
        utracker_mining_index: "Tracker Producer Index",
        utracker_energy_index: "Utracker Planned Producers Index",
        utracker_fossil_index: "Utracker Jr Miners Index",
      };

      const series = indexProperties.map((prop) => {
        const seriesName = indexFullNames[prop] || prop;

        return {
          name: seriesName,
          data: sortedDates.map((date) => ({
            x: new Date(date).getTime(),
            y: data[prop]?.[date] || null,
          })),
        };
      });

      const options = {
        chart: {
          type: "line",
          height: 350,
          background: "#ffffff0",
          animations: {
            enabled: true,
            easing: "easeinout",
            speed: 800,
            animateGradually: {
              enabled: true,
              delay: 150,
            },
            dynamicAnimation: {
              enabled: true,
              speed: 350,
            },
          },
          toolbar: {
            show: false,
          },
          zoom: {
            enabled: false,
          },
        },
        stroke: {
          curve: "smooth",
          width: 3,
          lineCap: "round",
        },
        colors: ["#027f3a", "#1C826A", "#30822d", "#12bc51"],
        markers: {
          size: 0,
          hover: {
            size: 5,
            sizeOffset: 3,
          },
        },
        grid: {
          show: true,
          borderColor: "#3333333e",
          strokeDashArray: 3,
          position: "back",
          xaxis: {
            lines: {
              show: true,
              opacity: 0.1,
            },
          },
          yaxis: {
            lines: {
              show: true,
              opacity: 0.1,
            },
          },
        },
        theme: {
          mode: "light",
          palette: "palette1",
        },
        xaxis: {
          type: "datetime",
          labels: {
            datetimeFormatter: {
              year: "yyyy",
              month: "MMM 'yy",
              day: "dd MMM",
            },
            rotate: 0,
            style: {
              colors: "#494949a1",
              fontSize: "12px",
            },
          },
          axisBorder: {
            show: true,
            color: "#333333",
          },
          axisTicks: {
            show: true,
            color: "#333333",
          },
          crosshairs: {
            show: true,
            stroke: {
              color: "#444444",
              width: 1,
            },
          },
        },
        yaxis: {
          tickAmount: 5,
          labels: {
            formatter: (value) => (value ? value.toFixed(2) : "0.00"),
            style: {
              colors: "#494949a1",
              fontSize: "12px",
            },
          },
        },
        tooltip: {
          shared: true,
          intersect: false,
          theme: "light",
          y: {
            formatter: function (y) {
              if (typeof y !== "undefined") {
                return y.toFixed(2);
              }
              return "No data";
            },
          },
          x: {
            format: "dd MMM yyyy",
          },
          style: {
            fontSize: "12px",
          },
        },
        legend: {
          position: "top",
          horizontalAlign: "center",
          fontSize: "14px",
          labels: {
            colors: "#494949a1",
          },
          markers: {
            width: 12,
            height: 12,
            strokeWidth: 0,
            radius: 12,
          },
          itemMargin: {
            horizontal: 10,
            vertical: 8,
          },
        },
        responsive: [
          {
            breakpoint: 480,
            options: {
              legend: {
                position: "bottom",
                offsetY: 7,
              },
            },
          },
        ],
      };

      setChartData({ series, options });
      setLoading(false);
    } catch (err) {
      console.error("Chart error:", err);
      setError(`${err.message}`);
      setLoading(false);
    }
  };

  return (
    <div className="w-full p-1 py-3 md:p-4 bg-green/10 border border-date/20 rounded-md">
      <h1 className="font-semibold text-black1/90 text-lg lg:text-xl px-4">
        Utracker Indexes
      </h1>
      <p className="text-lightgray text-sm mt-2 px-4 mb-8">
        A chart showing Utracker Indexes over time.
      </p>

      {loading ? (
        <div className="flex items-center justify-center h-[450px]">
          <p className="text-date">Loading data...</p>
        </div>
      ) : error ? (
        <div className="flex items-center justify-center h-[450px]">
          <p className="text-red-400">Error loading chart: {error}</p>
        </div>
      ) : (
        <div className="mt-4">
          <ReactApexChart
            options={chartData.options}
            series={chartData.series}
            type="line"
            height={450}
          />
        </div>
      )}
    </div>
  );
};

export default UtrackerIndexesChart;
