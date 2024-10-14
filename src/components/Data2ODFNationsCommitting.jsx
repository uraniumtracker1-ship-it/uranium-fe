// import React from "react";
// import Chart from "react-apexcharts";
// // import { MapContainer, TileLayer, GeoJSON } from "react-leaflet";
// import "leaflet/dist/leaflet.css";
// import map from "../assets/map.png";

// const Data2ODFNationsCommitting = ({ data }) => {
//   const commitmentTypes = data.commitment_types || {
//     "Net-zero Target in Law": 0,
//     "Net-zero Target in Policy Document": 0,
//     "Net-zero Target in Political Pledge": 0,
//     "No Document Submitted": 0,
//   };

//   const geographicalInsights = data.geographical_insights || {
//     countries_with_law_targets: [],
//     countries_with_policy_targets: [],
//     countries_with_political_pledges: [],
//   };

//   const geoJsonData = data.geojson_data || null;

//   // ApexCharts pie chart data
//   const pieChartData = {
//     series: [
//       commitmentTypes["Net-zero Target in Law"] || 0,
//       commitmentTypes["Net-zero Target in Policy Document"] || 0,
//       commitmentTypes["Net-zero Target in Political Pledge"] || 0,
//       commitmentTypes["No Document Submitted"] || 0,
//     ],
//     options: {
//       chart: {
//         type: "pie",
//         background: "#", // Dark background
//       },
//       labels: [
//         "Net-zero Target in Law",
//         "Net-zero Target in Policy Document",
//         "Net-zero Target in Political Pledge",
//         "No Document Submitted",
//       ],
//       colors: ["#f9c74f", "#4361ee", "#f3722c", "#adb5bd"], // Original colors
//       legend: {
//         position: "bottom",
//         labels: {
//           colors: "#fff", // White text for dark mode
//         },
//       },
//       tooltip: {
//         theme: "dark", // Ensure the tooltip follows the dark theme
//       },
//       dataLabels: {
//         style: {
//           colors: ["#fff"], // White data labels for contrast
//         },
//       },
//     },
//   };

//   const countryStyles = {
//     yellow: { color: "#f9c74f", weight: 2 },
//     blue: { color: "#4361ee", weight: 2 },
//     orange: { color: "#f3722c", weight: 2 },
//     grey: { color: "#adb5bd", weight: 1 },
//   };

//   const percentageCovered = data.pie_chart
//     ? data.pie_chart.percentage_covered || 0
//     : 0;

//   return (
//     <div className="bg-zinc-800/4 border border-[#373535] rounded-lg shadow-md p-5 px-5 mt-14">
//       <h1 className="font-bold text-white text-xl">
//         2. {data.title || "Title"}
//       </h1>

//       <div className="grid grid-cols-1 sm:grid-cols-2">
//         {/* Leaflet World Map */}
//         <div className="mt-5 w-full flex flex-col justify-center">
//           <p className="text-white/50 text-[15px] w-full  my-6 flex items-center">
//             <span className="text-5xl font-bold text-lime2 mr-2">
//               {data.main_statistic.parties || 0}
//             </span>{" "}
//             parties, representing {data.main_statistic.countries || 0} countries
//             and {data.main_statistic.percentage_of_global_emissions || 0}% of
//             global greenhouse gas emissions (GHGs), have communicated a net-zero
//             target.
//           </p>

//           <div className="scale-[0.97]">
//             {/* <MapContainer
//               style={{ height: "100%", width: "100%" }}
//               center={[20, 0]}
//               zoom={2}
//               scrollWheelZoom={false}
//             >
//               <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
//               {geoJsonData && (
//                 <GeoJSON
//                   data={geoJsonData}
//                   style={(feature) => {
//                     const country = feature.properties.NAME;
//                     let style = countryStyles.grey;

//                     if (
//                       geographicalInsights.countries_with_law_targets.includes(
//                         country
//                       )
//                     ) {
//                       style = countryStyles.yellow;
//                     } else if (
//                       geographicalInsights.countries_with_policy_targets.includes(
//                         country
//                       )
//                     ) {
//                       style = countryStyles.blue;
//                     } else if (
//                       geographicalInsights.countries_with_political_pledges.includes(
//                         country
//                       )
//                     ) {
//                       style = countryStyles.orange;
//                     }

//                     return { color: style.color, weight: style.weight };
//                   }}
//                 />
//               )}
//             </MapContainer> */}
//             <img className="w-full h-full object-cover" src={map} alt="" />
//           </div>
//         </div>
//         {/* ApexCharts Pie chart */}
//         <div className="py-3 mt-10 w-full flex flex-col justify-center">
//           <div className="mx-auto" style={{ width: "370px", height: "370px" }}>
//             <Chart
//               options={pieChartData.options}
//               series={pieChartData.series}
//               type="pie"
//               height={370} // Increase the height
//               width={370} // Increase the width
//             />
//           </div>
//           <p className="text-white/50 mt-4 text-center">
//             {percentageCovered}% of global emissions are covered by these
//             targets.
//           </p>
//           <p className="mt-1 text-center font-light text-white/70 text-sm">
//             source:{" "}
//             <a
//               target="_blank"
//               className="text-white/50 hover:text-lime2 transition-all duration-200"
//               href="https://www.climatewatchdata.org/"
//             >
//               climatewatchdata.org
//             </a>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Data2ODFNationsCommitting;

import React from "react";
import Chart from "react-apexcharts";
import "leaflet/dist/leaflet.css";
import map from "../assets/map.png";

const Data2ODFNationsCommitting = ({ data }) => {
  const commitmentTypes = data.commitment_types || {
    "Net-zero Target in Law": 0,
    "Net-zero Target in Policy Document": 0,
    "Net-zero Target in Political Pledge": 0,
    "No Document Submitted": 0,
  };

  const geographicalInsights = data.geographical_insights || {
    countries_with_law_targets: [],
    countries_with_policy_targets: [],
    countries_with_political_pledges: [],
  };

  const geoJsonData = data.geojson_data || null;

  // ApexCharts pie chart data
  const pieChartData = {
    series: [
      commitmentTypes["Net-zero Target in Law"] || 0,
      commitmentTypes["Net-zero Target in Policy Document"] || 0,
      commitmentTypes["Net-zero Target in Political Pledge"] || 0,
      commitmentTypes["No Document Submitted"] || 0,
    ],
    options: {
      chart: {
        type: "pie",
        background: "#",
        responsive: [
          {
            breakpoint: 768, // Adjust for small screens
            options: {
              chart: {
                width: "100%", // Make it responsive
                height: 250, // Adjust height for mobile
              },
              legend: {
                position: "bottom",
              },
            },
          },
        ],
      },
      labels: [
        "Net-zero Target in Law",
        "Net-zero Target in Policy Document",
        "Net-zero Target in Political Pledge",
        "No Document Submitted",
      ],
      colors: ["#f9c74f", "#4361ee", "#f3722c", "#adb5bd"], // Original colors
      legend: {
        position: "bottom",
        labels: {
          colors: "#fff", // White text for dark mode
        },
      },
      tooltip: {
        theme: "dark", // Ensure the tooltip follows the dark theme
      },
      dataLabels: {
        style: {
          colors: ["#fff"], // White data labels for contrast
        },
      },
    },
  };

  const countryStyles = {
    yellow: { color: "#f9c74f", weight: 2 },
    blue: { color: "#4361ee", weight: 2 },
    orange: { color: "#f3722c", weight: 2 },
    grey: { color: "#adb5bd", weight: 1 },
  };

  const percentageCovered = data.pie_chart
    ? data.pie_chart.percentage_covered || 0
    : 0;

  return (
    <div className="bg-zinc-800/4 border border-[#373535] rounded-lg shadow-md p-5 px-5 mt-14">
      <h1 className="font-bold text-white text-xl">
        2. {data.title || "Title"}
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2">
        {/* Leaflet World Map */}
        <div className="mt-5 w-full flex flex-col justify-center">
          <p className="text-white/50 text-[15px] w-full my-6 flex items-center">
            <span className="text-5xl font-bold text-lime2 mr-2">
              {data.main_statistic.parties || 0}
            </span>{" "}
            parties, representing {data.main_statistic.countries || 0} countries
            and {data.main_statistic.percentage_of_global_emissions || 0}% of
            global greenhouse gas emissions (GHGs), have communicated a net-zero
            target.
          </p>

          <div className="scale-[0.97]">
            <img className="w-full h-full object-cover" src={map} alt="" />
          </div>
        </div>
        {/* ApexCharts Pie chart */}
        <div className="py-3 mt-10 w-full flex flex-col justify-center">
          <div
            className="mx-auto"
            style={{
              width: "100%",
              maxWidth: "370px", // Limit maximum size on large screens
              marginBottom: "30px", // Add margin to prevent overlap on small screens
            }}
          >
            <Chart
              options={pieChartData.options}
              series={pieChartData.series}
              type="pie"
              height={370}
              width="100%" // Keep it responsive
            />
          </div>
          <p className="text-white/50 mt-4 text-center">
            {percentageCovered}% of global emissions are covered by these
            targets.
          </p>
          <p className="mt-1 text-center font-light text-white/70 text-sm">
            source:{" "}
            <a
              target="_blank"
              className="text-white/50 hover:text-lime2 transition-all duration-200"
              href="https://www.climatewatchdata.org/"
            >
              climatewatchdata.org
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Data2ODFNationsCommitting;
