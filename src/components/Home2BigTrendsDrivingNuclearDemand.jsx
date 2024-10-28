// import React, { useState, useEffect } from "react";
// import HomeNeedForCleanEnergy from "./HomeNeedForCleanEnergy";
// import Data2ODFElectricityDemand from "./Data2ODFElectricityDemand";

// const Home2BigTrendsDrivingNuclearDemand = () => {
//   const [electricityDemandData, setElectricityDemandData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(false);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const response = await fetch(
//           "https://web-production-d96b.up.railway.app/other-demand/future-estimated-electricity/"
//         );
//         if (!response.ok) {
//           setError(true);
//         } else {
//           const data = await response.json();
//           setElectricityDemandData(data);
//         }
//       } catch (error) {
//         console.error("Error fetching data:", error);
//         setError(true);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

//   if (loading) {
//     return <div className="text-white px-6 md:px-20">Loading...</div>;
//   }

//   if (error) {
//     return <div className="text-white px-6 md:px-20">Error loading data</div>;
//   }

//   return (
//     <div className="bg-black1 px-6 md:px-20 mb-10">
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//         <div className="w-full">
//           <h2 className="text-white text-2xl font-bold mb-6">
//             Rising Worldwide Power and Electricity Demand
//           </h2>
//           <HomeNeedForCleanEnergy />
//         </div>
//         <div className="w-full">
//           <h2 className="text-white text-2xl font-bold mb-6">
//             The Need for Clean Energy
//           </h2>
//           <Data2ODFElectricityDemand data={electricityDemandData} />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Home2BigTrendsDrivingNuclearDemand;

import React, { useState, useEffect } from "react";
import HomeNeedForCleanEnergy from "./HomeNeedForCleanEnergy";
import Data2ODFElectricityDemand from "./Data2ODFElectricityDemand";

const Home2BigTrendsDrivingNuclearDemand = () => {
  const [electricityDemandData, setElectricityDemandData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://web-production-d96b.up.railway.app/other-demand/future-estimated-electricity/"
        );
        if (!response.ok) {
          setError(true);
        } else {
          const data = await response.json();
          setElectricityDemandData(data);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <div className="text-white px-6 md:px-20">Loading...</div>;
  }

  if (error) {
    return <div className="text-white px-6 md:px-20">Error loading data</div>;
  }

  return (
    <section className="bg-black1 py-16">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
        <h1 className="text-3xl md:text-4xl font-bold text-white text-center mb-12 frank">
          Two Big Trends Driving Nuclear Demand
        </h1>

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1">
            <HomeNeedForCleanEnergy />
          </div>
          <div className="flex-1">
            <Data2ODFElectricityDemand data={electricityDemandData} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home2BigTrendsDrivingNuclearDemand;
