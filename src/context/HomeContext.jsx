// import { createContext, useState, useEffect } from "react";
// import axios from "axios";

// // Create the context for the Home page
// export const HomeContext = createContext();

// // Create a provider component for Home
// export const HomeProvider = ({ children }) => {
//   const [pricesData, setPricesData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   const apiUrl = "https://web-production-d96b.up.railway.app/api";

//   useEffect(() => {
//     const fetchData = async () => {
//       setLoading(true);
//       setError(null);

//       try {
//         const fetchAPI = async (endpoint, setData) => {
//           try {
//             const response = await axios.get(`${apiUrl}/${endpoint}`);
//             setData(response.data);
//           } catch (err) {
//             console.error(`Error fetching data from ${endpoint}:`, err);
//             setError(
//               `Failed to load data for ${endpoint}. Please try again later.`
//             );
//             throw err; // Throw error to stop further execution if needed
//           }
//         };

//         await Promise.all([fetchAPI("uranium-prices/", setPricesData)]);

//         setLoading(false);
//       } catch (err) {
//         console.error("Error during data fetching:", err);
//         setError("An error occurred while fetching data.");
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

//   return (
//     <HomeContext.Provider
//       value={{
//         pricesData,
//         loading,
//         error,
//       }}
//     >
//       {children}
//     </HomeContext.Provider>
//   );
// };
