import { useState, useEffect } from "react";
import PerformanceTableSPUT from "../../components/PerformanceTableSPUT";
import Loader from "../../components/Loader";
import { PERFORMANCE_TABLE } from "../../api/uraniumAPI";
import SEO from "../../components/SEO";

const SputTracker = () => {
  const [performanceTableData, setPerformanceTableData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch data from API
  useEffect(() => {
    const fetchPerformanceTableData = async () => {
      try {
        const response = await fetch(PERFORMANCE_TABLE);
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
      <div className="text-center text-black1">
        <Loader />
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
    <div id="sput" className="">
      <SEO
        title="SPUT Tracker | Sprott Physical Uranium Trust Updates"
        description="Track the latest holdings, transactions, and updates for the Sprott Physical Uranium Trust (SPUT). Get real-time data on uranium purchases, NAV, and market performance."
        keywords="SPUT tracker, Sprott Physical Uranium Trust, SPUT holdings, Uranium trust data, SPUT market updates, Sprott uranium purchases, SPUT NAV, Uranium investment"
        path="/investments?tab=sput"
      />

      {/* table  */}
      <div className="">
        <PerformanceTableSPUT performanceTableData={performanceTableData} />
      </div>
    </div>
  );
};

export default SputTracker;
