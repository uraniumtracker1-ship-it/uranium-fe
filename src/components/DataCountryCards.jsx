import Loader from "./Loader";
import { useEffect, useState } from "react";

const DataCountryCards = () => {
  const [data, setData] = useState([]); // State to store API data
  const [loading, setLoading] = useState(true); // State for loading indicator
  const [error, setError] = useState(null); // State for error handling

  useEffect(() => {
    // Fetch data from the API
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://web-production-d96b.up.railway.app/api/country-tab-data"
        ); // Replace with actual API URL
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        setData(result); // Update state with fetched data
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  console.log(data);

  // Conditional rendering for loading and error states
  if (loading) {
    return (
      <p>
        <Loader />
      </p>
    );
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <div className="px-6 md:px-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {data.map((item) => (
        <div
          key={item.id}
          className="border p-4 rounded-md bg-green/10 transition duration-200"
        >
          <p className="text-sm font-normal text-date/60 mb-2">
            {item.pretitle}
          </p>
          <h2 className="text-2xl font-normal frank mb-5 text-black1/90">
            {item.title}
          </h2>
          <p className="text-lightgray">{item.text}</p>
          {/* <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-green text-sm hover:green2 mt-2 inline-block"
          >
            Read More
          </a> */}
        </div>
      ))}
    </div>
  );
};

export default DataCountryCards;
