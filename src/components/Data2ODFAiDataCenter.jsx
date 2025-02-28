import { useState, useEffect } from "react";
import Data2ODFAiChart1 from "./Data2ODFAiChart1";
import axios from "axios";
import { AI_DATA_CENTER } from "../api/uraniumAPI";
import SEO from "./SEO";

const Data2ODFAiDataCenter = () => {
  const [data, setData] = useState(null); // State for fetched data
  const [loading, setLoading] = useState(true); // Loading state
  const [error, setError] = useState(null); // Error state

  // Replace with your API endpoint
  const API_URL = AI_DATA_CENTER;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(API_URL);
        if (response.data && Object.keys(response.data).length > 0) {
          setData(response.data); // Set the data if valid
        } else {
          setData(null); // Handle empty or invalid data
        }
      } catch (err) {
        setError(err); // Set error if API call fails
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

  return (
    <div className="border border-date/20 rounded-lg p-7 px-7">
      <SEO
        title="AI & Data Center Energy Demand | Rising Electricity Consumption Trends"
        description="Discover how artificial intelligence and data centers are driving a surge in global electricity demand. Explore the role of nuclear power in sustaining the digital economy while minimizing environmental impact."
        keywords="AI energy demand, Data center electricity consumption, Global power usage, Digital economy energy needs, Sustainable energy for AI, Nuclear power and AI, Energy market trends"
        path="/ai-datacenter-demand"
      />

      <h1 className="font-bold text-black1/90 text-xl">
        ⁠AI and Data Center Demand
      </h1>
      <p className="text-lightgray text-[14px] mt-2">
        The rapid growth of AI and data centers is driving a significant rise in
        global electricity demand. Their 24/7 operations and high computational
        needs highlight the need for reliable, efficient energy sources like
        nuclear power to support the digital economy while reducing
        environmental impact. The chart emphasizes the accelerating energy
        consumption trend from AI and data center expansion.
      </p>

      {/* Chart */}
      <div className="mt-14 grid grid-cols-1 sm:grid-cols-1 gap-7 ">
        <a href="/ai-datacenter-demand">
          <Data2ODFAiChart1 data={data} fontSize={10} />
        </a>
      </div>
    </div>
  );
};

export default Data2ODFAiDataCenter;
