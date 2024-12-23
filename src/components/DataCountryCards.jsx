// import Loader from "./Loader";
// import { useEffect, useState } from "react";
// import { flags } from "../datacountryimages";
// import { useNavigate } from "react-router-dom";

// const DataCountryCards = () => {
//   const [data, setData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const response = await fetch(
//           "https://web-production-d96b.up.railway.app/api/country-tab-data"
//         );
//         if (!response.ok) {
//           throw new Error(`HTTP error! status: ${response.status}`);
//         }
//         const result = await response.json();
//         setData(result);
//         setLoading(false);
//       } catch (err) {
//         setError(err.message);
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

//   if (loading) {
//     return (
//       <p>
//         <Loader />
//       </p>
//     );
//   }

//   if (error) {
//     return <p>Error: {error}</p>;
//   }

//   const filteredData = data.filter(
//     (item) => !item.title.startsWith("Introduction to country pages")
//   );

//   return (
//     <div className="px-4 sm:px-6 md:px-20 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-6">
//       {filteredData.map((item) => {
//         const countryName = item.title.split(" - ")[0];
//         const flagData = flags.countries.find(
//           (flag) => flag.name.toLowerCase() === countryName.toLowerCase()
//         );

//         return (
//           <div
//             key={item.id}
//             className="border p-3 rounded-md bg-green/10 transition duration-200 flex flex-col cursor-pointer"
//             onClick={() => navigate(`/country/${item.id}`)} // Navigate to the subpage
//           >
//             <div className="w-full h-[240px]">
//               {flagData ? (
//                 <img
//                   src={flagData.img}
//                   alt={countryName}
//                   className="w-full h-full object-cover rounded-md"
//                 />
//               ) : (
//                 <p className="flex items-center justify-center h-full bg-white rounded-md text-center text-date/60">
//                   No Image Available
//                 </p>
//               )}
//             </div>
//             <p className="text-sm font-normal text-date/70 mt-3 mb-1">
//               {item.pretitle}
//             </p>
//             <h2 className="text-[1.4rem] font-normal frank text-black1/90 mb-6">
//               {item.title}
//             </h2>
//             <p className="text-lightgray line-clamp-3">{item.text}</p>
//           </div>
//         );
//       })}
//     </div>
//   );
// };

// export default DataCountryCards;

import Loader from "./Loader";
import { useEffect, useState } from "react";
import { flags } from "../datacountryimages";
import { useNavigate } from "react-router-dom";

const DataCountryCards = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://web-production-d96b.up.railway.app/api/country-tab-data"
        );
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        setData(result);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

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

  // Filter and sort data
  const filteredData = data
    .filter((item) => !item.title.startsWith("Introduction to country pages"))
    .sort((a, b) => {
      const countryNameA = a.title.split(" - ")[0].toLowerCase();
      const countryNameB = b.title.split(" - ")[0].toLowerCase();
      return countryNameA.localeCompare(countryNameB);
    });

  return (
    <div className="px-4 sm:px-6 md:px-20 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-6">
      {filteredData.map((item) => {
        const countryName = item.title.split(" - ")[0];
        const flagData = flags.countries.find(
          (flag) => flag.name.toLowerCase() === countryName.toLowerCase()
        );

        return (
          <div
            key={item.id}
            className="border p-3 rounded-md bg-green/10 transition duration-200 flex flex-col cursor-pointer"
            onClick={() => navigate(`/country/${item.id}`)} // Navigate to the subpage
          >
            <div className="w-full h-[240px]">
              {flagData ? (
                <img
                  src={flagData.img}
                  alt={countryName}
                  className="w-full h-full object-cover rounded-md"
                />
              ) : (
                <p className="flex items-center justify-center h-full bg-white rounded-md text-center text-date/60">
                  No Image Available
                </p>
              )}
            </div>
            <p className="text-sm font-normal text-date/70 mt-3 mb-1">
              {item.pretitle}
            </p>
            <h2 className="text-[1.4rem] font-normal frank text-black1/90 mb-6">
              {item.title}
            </h2>
            <p className="text-lightgray line-clamp-3">{item.text}</p>
          </div>
        );
      })}
    </div>
  );
};

export default DataCountryCards;
