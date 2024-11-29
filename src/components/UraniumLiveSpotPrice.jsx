// import React, { useState, useEffect } from "react";

// const UraniumLiveSpotPrice = () => {
//   const [uraniumPrice, setUraniumPrice] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchUraniumPrice = async () => {
//       try {
//         setLoading(true);
//         const response = await fetch(
//           "https://web-production-d96b.up.railway.app/api/live-uranium-prices/"
//         );
//         if (!response.ok) {
//           throw new Error(`HTTP error! Status: ${response.status}`);
//         }
//         const data = await response.json();

//         if (!data || !Array.isArray(data) || data.length === 0) {
//           setError("No data available.");
//           return;
//         }
//         setUraniumPrice(data);
//       } catch (err) {
//         console.error("Error fetching uranium price:", err);
//         setError("Unable to load uranium price.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchUraniumPrice();
//   }, []);

//   const getColorClass = (value) =>
//     value >= 0 ? "text-green-500" : "text-red-500";

//   if (loading) {
//     return (
//       <div className="text-start my-3 text-xs ">
//         <p>Loading live uranium price...</p>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="text-center text-red-500">
//         <p>{error}</p>
//       </div>
//     );
//   }

//   return (
//     <div className="bg-white  w-full  mx-auto mt-24 px-3 lg:px-12">
//       <div className="flex flex-wrap items-center justify-end gap-x-4">
//         <h3 className="text-base md:text-md font-bold text-black1/90">
//           Uranium Spot Price :
//         </h3>
//         <ul className="flex flex-wrap items-center gap-4 text-sm md:text-base font-semibold">
//           <li>
//             {uraniumPrice && uraniumPrice.length > 0 ? (
//               <div className="flex gap-x-2 items-center  px-2 rounded-md border border-gray-200">
//                 <span className="text-gray-600">Last:</span>
//                 <p className="text-gray-800">${uraniumPrice[0].last_price}</p>
//               </div>
//             ) : (
//               <p>No Data</p>
//             )}
//           </li>
//           {/* <li>
//             {uraniumPrice && uraniumPrice.length > 0 ? (
//               <div
//                 className={`flex gap-x-2 items-center  px-2 rounded-md border border-gray-200 ${getColorClass(
//                   uraniumPrice[0].price_change
//                 )}`}
//               >
//                 <span className="text-gray-600">Change:</span>
//                 <p>{uraniumPrice[0].price_change}</p>
//               </div>
//             ) : (
//               <p>No Data</p>
//             )}
//           </li> */}
//           <li>
//             {uraniumPrice && uraniumPrice.length > 0 ? (
//               <div
//                 className={`flex gap-x-2 items-center  px-2 rounded-md border border-gray-200 ${getColorClass(
//                   uraniumPrice[0].percentage_change
//                 )}`}
//               >
//                 <span className="text-gray-600">% Change:</span>
//                 <p>{uraniumPrice[0].percentage_change}</p>
//               </div>
//             ) : (
//               <p>No Data</p>
//             )}
//           </li>
//         </ul>
//       </div>
//       {/* <hr className="mt-4 border-t border-gray-300" /> */}
//     </div>
//   );
// };

// export default UraniumLiveSpotPrice;

import React, { useState, useEffect } from "react";

const UraniumLiveSpotPrice = () => {
  const [uraniumPrice, setUraniumPrice] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUraniumPrice = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          "https://web-production-d96b.up.railway.app/api/live-uranium-prices/"
        );
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();

        if (!data || !Array.isArray(data) || data.length === 0) {
          setError("No data available.");
          return;
        }
        setUraniumPrice(data);
      } catch (err) {
        console.error("Error fetching uranium price:", err);
        setError("Unable to load uranium price.");
      } finally {
        setLoading(false);
      }
    };

    fetchUraniumPrice();
  }, []);

  const getColorClass = (value) =>
    value >= 0 ? "text-green-500" : "text-red-500";

  if (loading) {
    return (
      <div className="text-start my-3 text-xs">
        <p>Loading live uranium price...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-red-500">
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="bg-white w-full mx-auto mt-24 px-3 lg:px-12">
      <div className="flex flex-col sm:flex-row items-center justify-end gap-x-4">
        <h3 className="text-base md:text-md font-bold text-black1/90 mb-2 sm:mb-0">
          Uranium Spot Price:
        </h3>
        <div className="flex flex-col sm:flex-row items-center gap-4 text-sm md:text-base font-semibold">
          {uraniumPrice && uraniumPrice.length > 0 ? (
            <div className="flex flex-col sm:flex-row items-center gap-x-4 space-y-2 sm:space-y-0">
              <div className="flex gap-x-2 items-center px-2 rounded-md border border-gray-200">
                <span className="text-gray-600">Last:</span>
                <p className="text-gray-800">${uraniumPrice[0].last_price}</p>
              </div>
              <div
                className={`flex gap-x-2 items-center px-2 rounded-md border border-gray-200 ${getColorClass(
                  uraniumPrice[0].percentage_change
                )}`}
              >
                <span className="text-gray-600">% Change:</span>
                <p>{uraniumPrice[0].percentage_change}</p>
              </div>
            </div>
          ) : (
            <p>No Data</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default UraniumLiveSpotPrice;
