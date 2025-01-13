import { useState, useEffect } from "react";
import Data2ODFGlobalPolicyCards from "./Data2ODFGlobalPolicyCards";
import axios from "axios";
import { GLOBAL_POLICY } from "../api/uraniumAPI";

const Data2ODFGlobalPolicy = () => {
  const [data, setData] = useState(null); // State to store data
  const [loading, setLoading] = useState(true); // Loading state
  const [error, setError] = useState(null); // Error state

  // Replace with your API endpoint
  const API_URL = GLOBAL_POLICY;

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
        setLoading(false); // Set loading to false after fetching
      }
    };

    fetchData();
  }, []);

  // Handle loading state
  if (loading) {
    return <div className="text-center">Loading...</div>;
  }

  // Handle error state
  if (error) {
    return <div>Error: {error.message}</div>;
  }

  // Handle no data available
  if (!data || !data.nuclearPolicyChart) {
    return <div>No data available</div>;
  }

  return (
    <div className="border border-date/20 rounded-lg p-7 px-7 ">
      <h1 className="font-bold text-black1/90 text-xl">
        Global Policy Initiatives Supporting Nuclear
      </h1>
      <p className="text-lightgray text-[14px] mt-2">
        {data.nuclearPolicyChart.introduction}
      </p>
      <p className="mt-1 font-medium text-date text-sm">
        Source: World Nuclear News, Bloomberg, Sprott Asset Management LP; WMC
        Energy
      </p>

      <div className="mt-14 grid grid-cols-1 sm:grid-cols-1 gap-7 ">
        <Data2ODFGlobalPolicyCards data={data} />
      </div>
    </div>
  );
};

export default Data2ODFGlobalPolicy;
