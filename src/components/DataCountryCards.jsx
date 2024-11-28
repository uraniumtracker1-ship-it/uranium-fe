import Loader from "./Loader";
import { useEffect, useState } from "react";
import { flags } from "../datacountryimages"; // Adjusted import to match your provided export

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
    <div className="px-6 md:px-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {data.map((item) => {
        // Extract the country name from the title
        const countryName = item.title.split(" - ")[0];

        // Find the corresponding flag from flagsData
        const flagData = flags.countries.find(
          (flag) => flag.name.toLowerCase() === countryName.toLowerCase()
        );

        return (
          <div
            key={item.id}
            className="borde p-3 rounded-md bg-green/10 transition duration-200"
          >
            <div className="w-full h-[240px]">
              {flagData ? (
                <img
                  src={flagData.img}
                  alt={countryName}
                  className="w-full h-full object-cover rounded-md"
                />
              ) : (
                <p className="flex items-center justify-center h-full bg-white rounded-md text-center text-date/60">No Image Available</p>
              )}
            </div>
            <p className="text-sm font-normal text-date/70 mt-3 mb-1">
              {item.pretitle}
            </p>
            <h2 className="text-[1.4rem] font-normal frank text-black1/90 mb-6">{item.title}</h2>
            <p className="text-lightgray">{item.text}</p>
            {/* <p className="text-blue-600 text-xs mt-3">Country: {countryName}</p> */}
            {/* <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:underline mt-2 inline-block"
            >
              Read More
            </a> */}
          </div>
        );
      })}
    </div>
  );
};

export default DataCountryCards;
