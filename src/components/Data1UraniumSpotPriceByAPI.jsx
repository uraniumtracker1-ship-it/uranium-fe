import { useEffect, useState } from "react";
import Chart from "react-apexcharts";
import axios from "axios";
import { URANIUM_PRICE_CHART } from "../api/uraniumAPI";

const HomeLUraniumSpotPrice = ({
  desc,
  fontSize = 10,
  legend = false,
  height = 322,
}) => {
  const [chartData, setChartData] = useState([]);
  const [currentPrice, setCurrentPrice] = useState(null);
  const [isDataOutdated, setIsDataOutdated] = useState(false);

  // Function to fetch current price from Yellowcake PLC
  const fetchCurrentPrice = async () => {
    try {
      // Using a CORS proxy to fetch from Yellowcake PLC
      const proxyUrl = 'https://api.allorigins.win/get?url=';
      const targetUrl = 'https://www.yellowcakeplc.com/api/spotUraniumPrice.php';
      
      const response = await fetch(proxyUrl + encodeURIComponent(targetUrl));
      const data = await response.json();
      
      if (data.contents) {
        // Parse the HTML response to extract price
        const parser = new DOMParser();
        const doc = parser.parseFromString(data.contents, 'text/html');
        const text = doc.body.textContent || doc.body.innerText || '';
        
        // Extract price using regex
        const priceMatch = text.match(/US\$([0-9]+\.?[0-9]*)/);
        if (priceMatch) {
          const price = parseFloat(priceMatch[1]);
          setCurrentPrice(price);
          return price;
        }
      }
    } catch (error) {
      console.log("Could not fetch current price from Yellowcake:", error);
    }
    return null;
  };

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

        // Check if data is outdated (more than 30 days old)
        if (response.data.length > 0) {
          const latestDate = new Date(response.data[response.data.length - 1].date);
          const daysDiff = Math.floor((new Date() - latestDate) / (1000 * 60 * 60 * 24));
          
          if (daysDiff > 30) {
            setIsDataOutdated(true);
            // Try to fetch current price
            await fetchCurrentPrice();
          }
        }
      } catch (error) {
        console.error("Error fetching uranium price data:", error);
        // If main API fails, try to get current price
        await fetchCurrentPrice();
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
        formatter: (val) => `${val.toFixed(2)}`,
        style: { colors: "#494949a1", fontSize },
      },
    },
    tooltip: {
      x: {
        format: "dd MMM yyyy",
      },
      y: {
        formatter: (val) => `${val.toFixed(2)}`,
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
      {/* Current Price Alert */}
      {isDataOutdated && currentPrice && (
        <div className="mx-4 mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-yellow-800">
                📊 Current Uranium Price
              </p>
              <p className="text-xs text-yellow-600">
                Chart data is from Feb 2025. Current price from Yellowcake PLC:
              </p>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-green-600">
                ${currentPrice.toFixed(2)}/lb
              </p>
              <p className="text-xs text-gray-500">
                {new Date().toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>
      )}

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
          {isDataOutdated && (
            <span className="text-yellow-600">
              {" "}• Current price from{" "}
              <a
                target="_blank"
                className="text-yellow-600 hover:text-green transition-all duration-200"
                href="https://www.yellowcakeplc.com/"
              >
                yellowcakeplc.com
              </a>
            </span>
          )}
          <p className="mt-1.5 text-black1/70 text-sm">{desc}</p>
        </p>
      </a>
    </div>
  );
};

export default HomeLUraniumSpotPrice;