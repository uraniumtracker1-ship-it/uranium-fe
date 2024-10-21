// import React, { useState } from "react";
// import { etfData } from "../etfTableData";
// import ETFFilters from "./ETFFilters";
// import Pagination from "./InvestmentsStockListPagination"; // Import the Pagination component
// import { flags } from "../flagsData";

// const TableETF = () => {
//   const [filterCountry, setFilterCountry] = useState("");
//   const [filterStockExchange, setFilterStockExchange] = useState("");
//   const [filterETFTypes, setFilterETFTypes] = useState("");
//   const [filterMainLocation, setFilterMainLocation] = useState("");
//   const [selectedURNM, setSelectedURNM] = useState(false);
//   const [selectedURNJ, setSelectedURNJ] = useState(false);
//   const [selectedURA, setSelectedURA] = useState(false);
//   const [selectedGEIGER, setSelectedGEIGER] = useState(false);

//   // Pagination state
//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 15; // Define how many items you want per page

//   // Handlers for filter changes...
//   const handleETFTypeChange = (event) => {
//     setFilterETFTypes(event.target.value);
//   };

//   const handleCountryChange = (event) => {
//     setFilterCountry(event.target.value);
//   };

//   const handleStockExchangeChange = (event) => {
//     setFilterStockExchange(event.target.value);
//   };

//   const handleMainLocationChange = (event) => {
//     setFilterMainLocation(event.target.value);
//   };

//   // Handlers for the new checkboxes
//   const handleURNMChange = (event) => {
//     setSelectedURNM(event.target.checked);
//   };

//   const handleURNJChange = (event) => {
//     setSelectedURNJ(event.target.checked);
//   };

//   const handleURAChange = (event) => {
//     setSelectedURA(event.target.checked);
//   };

//   const handleGEIGERChange = (event) => {
//     setSelectedGEIGER(event.target.checked);
//   };

//   // Update the filtering logic
//   const filteredData = etfData.filter((item) => {
//     return (
//       (filterCountry && filterCountry !== "All"
//         ? item.Country.toLowerCase() === filterCountry.toLowerCase()
//         : true) &&
//       (filterStockExchange && filterStockExchange !== "All"
//         ? item["Stock exchange"].toLowerCase() ===
//           filterStockExchange.toLowerCase()
//         : true) &&
//       (filterETFTypes && filterETFTypes !== "All"
//         ? item.Type === filterETFTypes
//         : true) &&
//       (filterMainLocation && filterMainLocation !== "All"
//         ? item["Main Mine Location"] === filterMainLocation
//         : true) &&
//       (selectedURNM ? item.URNM : true) &&
//       (selectedURNJ ? item.URNJ : true) &&
//       (selectedURA ? item.URA : true) &&
//       (selectedGEIGER ? item.GEIGER : true)
//     );
//   });

//   // Calculate total pages
//   const totalPages = Math.ceil(filteredData.length / itemsPerPage);

//   // Get the current data to display based on pagination
//   const startIndex = (currentPage - 1) * itemsPerPage;
//   const currentData = filteredData.slice(startIndex, startIndex + itemsPerPage);

//   // Handle page change
//   const handlePageChange = (pageNumber) => {
//     setCurrentPage(pageNumber);
//   };

//   // Function to get the flag SVG based on country name
//   const getCountryFlag = (countryName) => {
//     const country = flags.countries.find(
//       (flag) => flag.name.toLowerCase() === countryName.toLowerCase()
//     );
//     return country ? country.svg : countryName; // Return SVG if found, otherwise return the country name
//   };

//   // Function to convert "Yes" to "Y" and handle "-" or "" as "N"
//   const convertToYN = (value) => {
//     if (value === "Yes") {
//       return "Y";
//     } else if (
//       value === "-" ||
//       value === "" ||
//       value === null ||
//       value === undefined
//     ) {
//       return "N";
//     }
//     return value; // Return the original value if it doesn't match the conditions
//   };

//   return (
//     <div
//       id="uraniumTrackerIndexes"
//       className="w-full bg-zinc-800/30 p-2 py-4 md:p-8 rounded-md mb-24"
//     >
//       <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-6 font-medium text-white capitalize">
//         Uranium Tracker Indexes
//       </h2>
//       <ETFFilters
//         selectedETFTypes={filterETFTypes}
//         handleETFTypeChange={handleETFTypeChange}
//         selectedCountry={filterCountry}
//         handleCountryChange={handleCountryChange}
//         selectedStockExchanges={filterStockExchange}
//         handleStockExchangeChange={handleStockExchangeChange}
//         selectedMainLocation={filterMainLocation}
//         handleMainLocationChange={handleMainLocationChange}
//         selectedURNM={selectedURNM}
//         selectedURNJ={selectedURNJ}
//         selectedURA={selectedURA}
//         selectedGEIGER={selectedGEIGER}
//         handleURNMChange={handleURNMChange}
//         handleURNJChange={handleURNJChange}
//         handleURAChange={handleURAChange}
//         handleGEIGERChange={handleGEIGERChange}
//       />
//       {/* Responsive table wrapper */}
//       <div className="overflow-x-auto">
//         <table
//           className="bg-black1"
//           border="1"
//           cellPadding="10"
//           cellSpacing="0"
//           style={{ width: "100%", textAlign: "left", minWidth: "600px" }}
//         >
//           <thead className="bg-bg text-white/30 border-b border-white/10">
//             <tr>
//               <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
//                 Type
//               </th>
//               <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
//                 Name
//               </th>
//               <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
//                 Country
//               </th>
//               <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
//                 Ticker
//               </th>
//               <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
//                 Stock Exchange
//               </th>
//               <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
//                 Main Mine Location
//               </th>
//               {/* <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
//                 URNM
//               </th>
//               <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
//                 URNJ
//               </th>
//               <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
//                 URA
//               </th>
//               <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
//                 GEIGER
//               </th> */}
//               <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
//                 Utracker Proprietary Index
//               </th>
//               <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
//                 Utracker Producer Index
//               </th>
//               <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
//                 Utracker Planned Producers Index
//               </th>
//               <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
//                 Utracker Jr Miners Index
//               </th>
//             </tr>
//           </thead>
//           <tbody className="bg-bg text-gray-300">
//             {currentData.length > 0 ? (
//               currentData.map((row, index) => (
//                 <tr
//                   key={index}
//                   className="hover:bg-zinc-800/30 py-2 border-b border-white/10 text-[13px] text-start"
//                 >
//                   <td className="px-4 py-[24px]">{row.Type}</td>
//                   <td className="px-4 py-[25px]">{row.Name}</td>
//                   <td
//                     className="px-4 py-[25px]"
//                     dangerouslySetInnerHTML={{
//                       __html: getCountryFlag(row.Country),
//                     }}
//                   >
//                     {/* {row.Country} */}
//                   </td>
//                   <td className="px-4 py-[25px]">{row.Ticker}</td>
//                   <td className="px-4 py-[25px]">{row["Stock exchange"]}</td>
//                   <td className="px-4 py-[25px]">
//                     {row["Main Mine Location"]}
//                   </td>
//                   {/* <td className="px-4 py-[25px]">{row.URNM}</td>
//                   <td className="px-4 py-[25px]">{row.URNJ}</td>
//                   <td className="px-4 py-[25px]">{row.URA}</td>
//                   <td className="px-4 py-[25px]">{row.GEIGER}</td> */}
//                   <td className="px-4 py-[25px]">
//                     {convertToYN(row["Utracker Proprietary Index"])}
//                   </td>
//                   <td className="px-4 py-[25px]">
//                     {convertToYN(row["Utracker Producer Index"])}
//                   </td>
//                   <td className="px-4 py-[25px]">
//                     {convertToYN(row["Utracker Planned Producers Index"])}
//                   </td>
//                   <td className="px-4 py-[25px]">
//                     {convertToYN(row["Utracker Jr Miners Index"])}
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td
//                   colSpan="10"
//                   style={{ textAlign: "center", padding: "15px" }}
//                 >
//                   No data available
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//       {/* Pagination Component */}
//       <Pagination
//         currentPage={currentPage}
//         totalPages={totalPages}
//         onPageChange={handlePageChange}
//       />
//     </div>
//   );
// };

// export default TableETF;

import React, { useState } from "react";
import { etfData } from "../etfTableData";
import ETFFilters from "./ETFFilters";
import Pagination from "./InvestmentsStockListPagination"; // Import the Pagination component
import { flags } from "../flagsData";

const TableETF = () => {
  const [filterCountry, setFilterCountry] = useState("");
  const [filterStockExchange, setFilterStockExchange] = useState("");
  const [filterETFTypes, setFilterETFTypes] = useState("");
  const [filterMainLocation, setFilterMainLocation] = useState("");
  const [selectedURNM, setSelectedURNM] = useState(false);
  const [selectedURNJ, setSelectedURNJ] = useState(false);
  const [selectedURA, setSelectedURA] = useState(false);
  const [selectedGEIGER, setSelectedGEIGER] = useState(false);
  const [filterProprietaryIndex, setFilterProprietaryIndex] = useState("All");
  const [filterProducerIndex, setFilterProducerIndex] = useState("All");
  const [filterPlannedProducersIndex, setFilterPlannedProducersIndex] =
    useState("All");
  const [filterJrMinersIndex, setFilterJrMinersIndex] = useState("All");

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 15; // Define how many items you want per page

  // Handlers for filter changes...
  const handleETFTypeChange = (event) => {
    setFilterETFTypes(event.target.value);
  };

  const handleCountryChange = (event) => {
    setFilterCountry(event.target.value);
  };

  const handleStockExchangeChange = (event) => {
    setFilterStockExchange(event.target.value);
  };

  const handleMainLocationChange = (event) => {
    setFilterMainLocation(event.target.value);
  };

  // Handlers for the new checkboxes
  const handleURNMChange = (event) => {
    setSelectedURNM(event.target.checked);
  };

  const handleURNJChange = (event) => {
    setSelectedURNJ(event.target.checked);
  };

  const handleURAChange = (event) => {
    setSelectedURA(event.target.checked);
  };

  const handleGEIGERChange = (event) => {
    setSelectedGEIGER(event.target.checked);
  };

  // Handlers for the new index filters
  const handleProprietaryIndexChange = (event) => {
    setFilterProprietaryIndex(event.target.value);
  };

  const handleProducerIndexChange = (event) => {
    setFilterProducerIndex(event.target.value);
  };

  const handlePlannedProducersIndexChange = (event) => {
    setFilterPlannedProducersIndex(event.target.value);
  };

  const handleJrMinersIndexChange = (event) => {
    setFilterJrMinersIndex(event.target.value);
  };

  // Update the filtering logic
  const filteredData = etfData.filter((item) => {
    return (
      (filterCountry && filterCountry !== "All"
        ? item.Country.toLowerCase() === filterCountry.toLowerCase()
        : true) &&
      (filterStockExchange && filterStockExchange !== "All"
        ? item["Stock exchange"].toLowerCase() ===
          filterStockExchange.toLowerCase()
        : true) &&
      (filterETFTypes && filterETFTypes !== "All"
        ? item.Type === filterETFTypes
        : true) &&
      (filterMainLocation && filterMainLocation !== "All"
        ? item["Main Mine Location"] === filterMainLocation
        : true) &&
      (selectedURNM ? item.URNM : true) &&
      (selectedURNJ ? item.URNJ : true) &&
      (selectedURA ? item.URA : true) &&
      (selectedGEIGER ? item.GEIGER : true) &&
      (filterProprietaryIndex === "All" ||
        (filterProprietaryIndex === "Y" &&
          item["Utracker Proprietary Index"] === "Yes") ||
        (filterProprietaryIndex === "N" &&
          item["Utracker Proprietary Index"] !== "Yes")) &&
      (filterProducerIndex === "All" ||
        (filterProducerIndex === "Y" &&
          item["Utracker Producer Index"] === "Yes") ||
        (filterProducerIndex === "N" &&
          item["Utracker Producer Index"] !== "Yes")) &&
      (filterPlannedProducersIndex === "All" ||
        (filterPlannedProducersIndex === "Y" &&
          item["Utracker Planned Producers Index"] === "Yes") ||
        (filterPlannedProducersIndex === "N" &&
          item["Utracker Planned Producers Index"] !== "Yes")) &&
      (filterJrMinersIndex === "All" ||
        (filterJrMinersIndex === "Y" &&
          item["Utracker Jr Miners Index"] === "Yes") ||
        (filterJrMinersIndex === "N" &&
          item["Utracker Jr Miners Index"] !== "Yes"))
    );
  });

  // Calculate total pages
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  // Get the current data to display based on pagination
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  // Handle page change
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  // Function to get the flag SVG based on country name
  const getCountryFlag = (countryName) => {
    const country = flags.countries.find(
      (flag) => flag.name.toLowerCase() === countryName.toLowerCase()
    );
    return country ? country.svg : countryName; // Return SVG if found, otherwise return the country name
  };

  // Function to convert "Yes" to "Y" and handle "-" or "" as "N"
  const convertToYN = (value) => {
    if (value === "Yes") {
      return "Y";
    } else if (
      value === "-" ||
      value === "" ||
      value === null ||
      value === undefined
    ) {
      return "N";
    }
    return value; // Return the original value if it doesn't match the conditions
  };

  return (
    <div
      id="uraniumTrackerIndexes"
      className="w-full bg-zinc-800/30 p-2 py-4 md:p-8 rounded-md mb-24"
    >
      <h2 className="flex items-center text-[1rem] md:text-[1.4rem] frank mb-6 font-medium text-white capitalize">
        Uranium Tracker Indexes
      </h2>
      <ETFFilters
        selectedETFTypes={filterETFTypes}
        handleETFTypeChange={handleETFTypeChange}
        selectedCountry={filterCountry}
        handleCountryChange={handleCountryChange}
        selectedStockExchanges={filterStockExchange}
        handleStockExchangeChange={handleStockExchangeChange}
        selectedMainLocation={filterMainLocation}
        handleMainLocationChange={handleMainLocationChange}
        selectedURNM={selectedURNM}
        selectedURNJ={selectedURNJ}
        selectedURA={selectedURA}
        selectedGEIGER={selectedGEIGER}
        handleURNMChange={handleURNMChange}
        handleURNJChange={handleURNJChange}
        handleURAChange={handleURAChange}
        handleGEIGERChange={handleGEIGERChange}
        selectedProprietaryIndex={filterProprietaryIndex}
        handleProprietaryIndexChange={handleProprietaryIndexChange}
        selectedProducerIndex={filterProducerIndex}
        handleProducerIndexChange={handleProducerIndexChange}
        selectedPlannedProducersIndex={filterPlannedProducersIndex}
        handlePlannedProducersIndexChange={handlePlannedProducersIndexChange}
        selectedJrMinersIndex={filterJrMinersIndex}
        handleJrMinersIndexChange={handleJrMinersIndexChange}
      />
      {/* Responsive table wrapper */}
      <div className="overflow-x-auto">
        <table
          className="bg-black1"
          border="1"
          cellPadding="10"
          cellSpacing="0"
          style={{ width: "100%", textAlign: "left", minWidth: "600px" }}
        >
          <thead className="bg-bg text-white/30 border-b border-white/10">
            <tr>
              <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                Type
              </th>
              <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                Name
              </th>
              <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                Country
              </th>
              <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                Ticker
              </th>
              <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                Stock Exchange
              </th>
              <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                Main Mine Location
              </th>
              {/* <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                URNM
              </th>
              <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                URNJ
              </th>
              <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                URA
              </th>
              <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                GEIGER
              </th> */}
              <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                Utracker Proprietary Index
              </th>
              <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                Utracker Producer Index
              </th>
              <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                Utracker Planned Producers Index
              </th>
              <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                Utracker Jr Miners Index
              </th>
            </tr>
          </thead>
          <tbody className="bg-bg text-gray-300">
            {currentData.length > 0 ? (
              currentData.map((row, index) => (
                <tr
                  key={index}
                  className="hover:bg-zinc-800/30 py-2 border-b border-white/10 text-[13px] text-start"
                >
                  <td className="px-4 py-[16px] whitespace-nowrap truncate">
                    {row.Type === "Junior/Exploration Companies"
                      ? "Jr Explo"
                      : row.Type}
                  </td>
                  <td className="px-4 py-[16px] whitespace-nowrap truncate">
                    {row.Name}
                  </td>
                  <td
                    className="px-4 py-[25px]"
                    dangerouslySetInnerHTML={{
                      __html: getCountryFlag(row.Country),
                    }}
                  >
                    {/* {row.Country} */}
                  </td>
                  <td className="px-4 py-[16px]">{row.Ticker}</td>
                  <td className="px-4 py-[16px]">{row["Stock exchange"]}</td>
                  <td className="px-4 py-[16px]">
                    {row["Main Mine Location"]}
                  </td>
                  {/* <td className="px-4 py-[25px]">{row.URNM}</td>
                  <td className="px-4 py-[25px]">{row.URNJ}</td>
                  <td className="px-4 py-[25px]">{row.URA}</td>
                  <td className="px-4 py-[25px]">{row.GEIGER}</td> */}
                  <td className="px-4 py-[16px]">
                    {convertToYN(row["Utracker Proprietary Index"])}
                  </td>
                  <td className="px-4 py-[16px]">
                    {convertToYN(row["Utracker Producer Index"])}
                  </td>
                  <td className="px-4 py-[16px]">
                    {convertToYN(row["Utracker Planned Producers Index"])}
                  </td>
                  <td className="px-4 py-[16px]">
                    {convertToYN(row["Utracker Jr Miners Index"])}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="10"
                  style={{ textAlign: "center", padding: "15px" }}
                >
                  No data available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {/* Pagination Component */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </div>
  );
};

export default TableETF;
