// import { createContext, useState, useEffect } from "react";
// import axios from "axios";

// // Create the context for the Home page
// export const HomeContext = createContext();

// // Expiration time in milliseconds (e.g., 1 hour = 3600000ms)
// // const EXPIRATION_TIME = 60 * 60 * 1000; // 1 hour
// const EXPIRATION_TIME = 1 * 1000; // 30 seconds

// // Function to check if cached data has expired
// const isDataExpired = (timestamp) => {
//   const currentTime = new Date().getTime();
//   return currentTime - timestamp > EXPIRATION_TIME;
// };

// // Create a provider component for Home
// export const HomeProvider = ({ children }) => {
//   const [pricesData, setPricesData] = useState(
//     JSON.parse(localStorage.getItem("pricesData")) || null
//   );

//   const [uraniumStocksLatestData, setUraniumStocksLatestData] = useState(
//     JSON.parse(localStorage.getItem("uraniumStocksLatestData")) || null
//   );
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   const apiUrl = "https://web-production-d96b.up.railway.app/api";

//   useEffect(() => {
//     const fetchData = async () => {
//       const cacheTimestamp = localStorage.getItem("cacheTimestamp");

//       if (!cacheTimestamp || isDataExpired(cacheTimestamp)) {
//         try {
//           setLoading(true);
//           setError(null);

//           const fetchAPI = async (endpoint, setData, localStorageKey) => {
//             try {
//               const response = await axios.get(`${apiUrl}/${endpoint}`);
//               setData(response.data);
//               localStorage.setItem(
//                 localStorageKey,
//                 JSON.stringify(response.data)
//               );
//             } catch (err) {
//               console.error(`Error fetching data from ${endpoint}:`, err);
//               setError(
//                 `Failed to load data for ${endpoint}. Please try again later.`
//               );
//               throw err; // Throw error to stop further execution if needed
//             }
//           };

//           await Promise.all([
//             fetchAPI("uranium-prices/", setPricesData, "pricesData"),

//             fetchAPI(
//               "uranium-stocks/latest/",
//               setUraniumStocksLatestData,
//               "uraniumStocksLatestData"
//             ),
//           ]);

//           localStorage.setItem("cacheTimestamp", new Date().getTime());
//           setLoading(false);
//         } catch (err) {
//           console.error("Error during data fetching:", err);
//           setError("An error occurred while fetching data.");
//           setLoading(false);
//         }
//       } else {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

//   return (
//     <HomeContext.Provider
//       value={{
//         pricesData,
//         uraniumStocksLatestData,
//         loading,
//         error,
//       }}
//     >
//       {children}
//     </HomeContext.Provider>
//   );
// };




import { createContext, useState, useEffect } from "react";
import axios from "axios";

// Create the context for the Home page
export const HomeContext = createContext();

// Create a provider component for Home
export const HomeProvider = ({ children }) => {
  const [pricesData, setPricesData] = useState(null);
  const [uraniumStocksLatestData, setUraniumStocksLatestData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const apiUrl = "https://web-production-d96b.up.railway.app/api";

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        const fetchAPI = async (endpoint, setData) => {
          try {
            const response = await axios.get(`${apiUrl}/${endpoint}`);
            setData(response.data);
          } catch (err) {
            console.error(`Error fetching data from ${endpoint}:`, err);
            setError(
              `Failed to load data for ${endpoint}. Please try again later.`
            );
            throw err; // Throw error to stop further execution if needed
          }
        };

        await Promise.all([
          fetchAPI("uranium-prices/", setPricesData),
          fetchAPI("uranium-stocks/latest/", setUraniumStocksLatestData),
        ]);

        setLoading(false);
      } catch (err) {
        console.error("Error during data fetching:", err);
        setError("An error occurred while fetching data.");
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <HomeContext.Provider
      value={{
        pricesData,
        uraniumStocksLatestData,
        loading,
        error,
      }}
    >
      {children}
    </HomeContext.Provider>
  );
};
