import { useState, useEffect } from "react";
import PerformanceTableSPUT from "../../components/PerformanceTableSPUT";
import Loader from "../../components/Loader";

const SputTracker = () => {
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
    <div id="sput" className="px-6 md:px-20 mt-10">
      {/* breadcrumb */}
      {/* <div>
        <div className="bg-black1 shadow-lg px-6 md:px-20 py-5 fixed top-0 left-0 w-full z-50">
          <ul className="flex gap-x-1 md:gap-x-2 text-[12px] md:text-sm text-white/40 lato tracking-[0.3px]">
            <a
              className="hover:text-lime2 font-medium transition-all duration-200"
              href="/investments"
            >
              Investments
            </a>
            <span> &gt; </span>
            <a
              className="hover:text-lime2 font-medium transition-all duration-200"
              href="/investments/sput-tracker"
            >
              Sprott Physical Uranium Trust
            </a>
          </ul>
        </div>
      </div> */}

      {/* table  */}
      <div className="py-5">
        <PerformanceTableSPUT performanceTableData={performanceTableData} />
      </div>
    </div>
  );
};

export default SputTracker;
