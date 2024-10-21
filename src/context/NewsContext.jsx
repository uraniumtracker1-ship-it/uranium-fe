// import { createContext, useState, useEffect } from "react";
// import axios from "axios";

// // Create the context for the News page
// export const NewsContext = createContext();

// // Create a provider component for News
// export const NewsProvider = ({ children }) => {
//   const [latestNewsData, setLatestNewsData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchData = async () => {
//       setLoading(true);
//       try {
//         // Fetching all data concurrently
//         const [latestNewsRes] = await axios.all([
//           axios.get(
//             `https://web-production-d96b.up.railway.app/api/news-articles/?limit=30`
//           ),
//         ]);

//         // Setting state with the received data
//         setLatestNewsData(latestNewsRes.data);
//       } catch (err) {
//         console.error("Error fetching data: ", err);
//         setError(err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

//   return (
//     <NewsContext.Provider
//       value={{
//         latestNewsData,
//         loading,
//         error,
//       }}
//     >
//       {children}
//     </NewsContext.Provider>
//   );
// };

import { createContext, useState, useEffect } from "react";
import axios from "axios";

// Create the context for the News page
export const NewsContext = createContext();

// Create a provider component for News
export const NewsProvider = ({ children }) => {
  const [latestNewsData, setLatestNewsData] = useState(null);
  const [newsHero2Data, setNewsHero2Data] = useState(null); // New state for newshero2Data
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // Fetching all data concurrently
        const [latestNewsRes, newsHero2Res] = await axios.all([
          axios.get(
            `https://web-production-d96b.up.railway.app/api/news-articles/?limit=30`
          ),
          axios.get(
            `https://web-production-d96b.up.railway.app/api/news-articles/?limit=4&site_name=WORLD_NUCLEAR`
          ),
        ]);

        // Setting state with the received data
        setLatestNewsData(latestNewsRes.data);
        setNewsHero2Data(newsHero2Res.data); // Set the new API data
      } catch (err) {
        console.error("Error fetching data: ", err);
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <NewsContext.Provider
      value={{
        latestNewsData,
        newsHero2Data, // Provide the new data in the context
        loading,
        error,
      }}
    >
      {children}
    </NewsContext.Provider>
  );
};
