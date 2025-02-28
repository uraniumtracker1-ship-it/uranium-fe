import { useEffect, useState } from "react";
import Chart from "react-apexcharts";
import axios from "axios";
import { URANIUM_PRICE_CHART } from "../api/uraniumAPI";
import SEO from "./SEO";

const HomeLUraniumSpotPrice = ({
  desc,
  fontSize = 10,
  legend = false,
  height = 322,
}) => {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    // Fetch data from the API
    const fetchData = async () => {
      try {
        const response = await axios.get(URANIUM_PRICE_CHART);
        const formattedData = response.data.map((point) => ({
          x: new Date(point.date).getTime(),
          y: point.price,
        }));
        setChartData(formattedData);
      } catch (error) {
        console.error("Error fetching uranium price data:", error);
      }
    };

    fetchData();
  }, []);

  // ApexCharts options with axis labels
  const options = {
    chart: {
      type: "line",
      height: 370,
      toolbar: { show: false },
      zoom: { enabled: false },
    },
    legend: {
      show: legend,
      position: "top",
      offsetY: 10,
    },
    grid: { borderColor: "#3333333e" },
    axisBorder: { show: true, color: "#494949a1" },
    axisTicks: { show: true, color: "#494949a1" },
    dataLabels: { enabled: false },
    stroke: {
      curve: "smooth",
      width: 2,
      lineCap: "round",
    },
    xaxis: {
      type: "datetime",
      labels: {
        format: "MMM yyyy",
        datetimeUTC: false,
        style: { colors: "#494949a1", fontSize },
      },
    },
    yaxis: {
      labels: {
        formatter: (val) => `$${val.toFixed(2)}`,
        style: { colors: "#494949a1", fontSize },
      },
    },
    tooltip: {
      x: {
        format: "dd MMM yyyy",
      },
      y: {
        formatter: (val) => `$${val.toFixed(2)}`,
      },
    },
    colors: ["#04a676"],
  };

  const series = [
    {
      name: "Uranium Spot Prices",
      data: chartData,
    },
  ];

  return (
    <div className="w-full py-3 bg-green/0 border-date/20 rounded-lg">
      <SEO
        title="Uranium Spot Price Overview | Market Trends & Price Fluctuations"
        description="Track the latest uranium spot price movements, recent trends, and market fluctuations. Stay updated on uranium price changes and their impact on the energy sector."
        keywords="Uranium spot price, Uranium price trends, Market fluctuations, Uranium investment, Nuclear energy prices, Uranium market updates, Price analysis"
        path="/spot-price-uranium"
      />

      <div className="mt- w-full pr-2 -mt-2.5">
        <Chart options={options} series={series} type="line" height={height} />
      </div>
      <a href="/uranium-spot-price">
        <h1 className="font-medium text-black1/90 text-lg lg:text-xl px-4 mt-6">
          ⁠Uranium Spot Price (Daily)
        </h1>
        <p className="mt-2 font-medium text-date text-sm px-4">
          Source:{" "}
          <a
            target="_blank"
            className="text-date hover:text-green transition-all duration-200"
            href="https://markets.businessinsider.com/commodities/uranium-price"
          >
            markets.businessinsider.com
          </a>
          <p className="mt-1.5 text-black1/70 text-sm">{desc}</p>
        </p>
      </a>
    </div>
  );
};

export default HomeLUraniumSpotPrice;
