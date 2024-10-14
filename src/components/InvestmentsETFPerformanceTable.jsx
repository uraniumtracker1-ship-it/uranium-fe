import { useState, useEffect } from "react";
import PerformanceTableSPUT from "./PerformanceTableSPUT";
import PerformanceTableYCPT from "./PerformanceTableYCPT";

const InvestmentsETFPerformanceTable = () => {
  const [performanceTableData, setPerformanceTableData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch data from API
  useEffect(() => {
    const fetchPerformanceTableData = async () => {
      try {
        const response = await fetch(
          "https://web-production-d96b.up.railway.app/api/performance-table/"
        ); // Replace with the actual API endpoint
        if (!response.ok) {
          throw new Error("Failed to fetch performance table data");
        }
        const data = await response.json();

        // Check if the data is null, undefined, or empty
        if (!data || data.length === 0) {
          throw new Error("No data available");
        }

        setPerformanceTableData(data);
      } catch (err) {
        console.error("Error fetching performance table data:", err);
        setError(
          "Unable to load performance table data. Please try again later."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPerformanceTableData();
  }, []);

  // Conditional rendering based on loading, error, and data availability
  if (loading) {
    return (
      <div className="text-center text-white">
        <h2 className="text-lg font-semibold">Loading...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-red-500">
        <h2 className="text-lg font-semibold">{error}</h2>
      </div>
    );
  }

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <PerformanceTableSPUT performanceTableData={performanceTableData} />
        <PerformanceTableYCPT performanceTableData={performanceTableData} />
      </div>
    </div>
  );
};

export default InvestmentsETFPerformanceTable;
