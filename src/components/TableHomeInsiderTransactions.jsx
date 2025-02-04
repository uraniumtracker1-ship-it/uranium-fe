import React, { useState } from "react";
import { flags } from "../flagsData";

const TableHomeInsiderTransactions = ({
  homeData,
  rows,
  sortColumn,
  sortDirection,
  onSort,
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = rows || 10;

  const totalPages = Math.ceil(homeData.length / rowsPerPage);

  const getColorClass = (value) => {
    const num = parseFloat((value || "").replace(/[^\d.-]/g, ""));
    if (isNaN(num)) return "";
    return num < 0 ? "text-red-500" : "text-green2";
  };

  // const formatLargeNumber = (value) => {
  //   const valueStr = value || "";
  //   const hasDollarSign = valueStr.includes("$");
  //   const num = parseFloat(valueStr.replace(/[^\d.-]/g, ""));
  //   if (isNaN(num)) return value;

  //   const absNum = Math.abs(num);
  //   let result;
  //   if (absNum >= 1000000000) {
  //     result = (num / 1000000000).toFixed(2) + "B";
  //   } else if (absNum >= 1000000) {
  //     result = (num / 1000000).toFixed(2) + "M";
  //   } else if (absNum >= 1000) {
  //     result = (num / 1000).toFixed(0) + "K";
  //   } else {
  //     result = num.toFixed(2);
  //   }
  //   return hasDollarSign ? `$${result}` : result;
  // };

  const formatLargeNumber = (value) => {
    const valueStr = value || "";
    const hasDollarSign = valueStr.includes("$");
    const num = parseFloat(valueStr.replace(/[^\d.-]/g, ""));
    if (isNaN(num)) return value;

    const absNum = Math.abs(num);
    let result;
    if (absNum >= 1000000000) {
      result = (num / 1000000000).toFixed(2) + "B"; // Keep 'B' abbreviation
    } else if (absNum >= 1000000) {
      result = (num / 1000000).toFixed(2) + "M"; // Keep 'M' abbreviation
    } else if (absNum >= 1000) {
      result = num.toLocaleString(); // Convert 'K' values to full numbers (e.g., 200K → 200,000)
    } else {
      result = num.toFixed(2); // Keep normal numbers unchanged
    }

    return hasDollarSign ? `$${result}` : result;
  };

  const getCountryFlag = (countryName) => {
    const name = countryName || "US";
    const country = flags.countries.find(
      (flag) => flag.name.toLowerCase() === name.toLowerCase()
    );
    return country ? country.svg : name;
  };

  if (!homeData || homeData.length === 0) {
    return <p className="text-black1">No transactions available</p>;
  }

  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const dataToShow = homeData.slice(startIndex, endIndex);

  const sortableColumns = ["Price", "Quantity", "Amount", "Owned"];

  return (
    <div className="w-full mb-10 lg:mb-0" id="uranium-table-section">
      <div id="uranium-compo" className="overflow-x-auto bg-white ">
        <table className="w-full uranium-stocks-table min-w-[600px] mb-8">
          <thead className="bg-bg text-date/50 font-semibold border-b border-date/10">
            <tr>
              {[
                "Country",
                "Company Name",
                "Ticker",
                "Insider Name",
                "Title",
                "Trade Type",
                "Price",
                "Quantity",
                "Amount",
                "Transaction Date",
              ].map((heading) => (
                <th
                  key={heading}
                  className={`px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-semibold uppercase tracking-wider ${
                    sortableColumns.includes(heading)
                      ? "cursor-pointer hover:bg-gray-100"
                      : ""
                  }`}
                  onClick={() =>
                    sortableColumns.includes(heading) &&
                    onSort(heading.toLowerCase())
                  }
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-bg text-black1/90">
            {dataToShow.map((data) => (
              <tr
                key={data.id}
                className="hover:bg-green/10 py-2 border-b border-date/10 text-[13px] text-start"
              >
                <td
                  className="px-1 py-[4px] scale-90"
                  dangerouslySetInnerHTML={{
                    __html: getCountryFlag(data.country),
                  }}
                />
                <td className="px-2 py-[4px]">{data.company_name || "N/A"}</td>
                <td className="px-2 py-[4px]">{data.ticker || "N/A"}</td>
                <td className="px-2 py-[4px] ">{data.insider_name || "N/A"}</td>
                <td className="px-2 py-[4px] ">{data.title || "N/A"}</td>
                <td className="px-2 py-[4px] ">{data.trade_type || "N/A"}</td>
                <td className="px-2 py-[4px]">
                  {formatLargeNumber(data.price || "0.00")}
                </td>
                <td className={`px-2 py-[4px] ${getColorClass(data.qty)}`}>
                  {formatLargeNumber(data.qty || "0.00")}
                </td>
                <td className={`px-2 py-[4px] ${getColorClass(data.value)}`}>
                  {formatLargeNumber(data.value || "0.00")}
                </td>
                <td className="px-2 py-[4px]">
                  {data.transaction_date || "N/A"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TableHomeInsiderTransactions;

// import React, { useState } from "react";
// import { flags } from "../flagsData";

// const TableHomeInsiderTransactions = ({
//   homeData,
//   rows,
//   sortColumn,
//   sortDirection,
//   onSort,
// }) => {
//   const [currentPage, setCurrentPage] = useState(1);
//   const rowsPerPage = rows || 10;

//   const totalPages = Math.ceil(homeData.length / rowsPerPage);

//   const getColorClass = (value) => {
//     const num = parseFloat((value || "").replace(/[^\d.-]/g, ""));
//     if (isNaN(num)) return "";
//     return num < 0 ? "text-red-500" : "text-green2";
//   };

//   const formatLargeNumber = (value) => {
//     const valueStr = value || "";
//     const hasDollarSign = valueStr.includes("$");
//     const num = parseFloat(valueStr.replace(/[^\d.-]/g, ""));
//     if (isNaN(num)) return value;

//     const absNum = Math.abs(num);
//     let result;
//     if (absNum >= 1000000000) {
//       result = (num / 1000000000).toFixed(2) + "B";
//     } else if (absNum >= 1000000) {
//       result = (num / 1000000).toFixed(2) + "M";
//     } else if (absNum >= 1000) {
//       result = (num / 1000).toFixed(2) + "K";
//     } else {
//       result = num.toFixed(2);
//     }
//     return hasDollarSign ? `$${result}` : result;
//   };

//   const getCountryFlag = (countryName) => {
//     const name = countryName || "US";
//     const country = flags.countries.find(
//       (flag) => flag.name.toLowerCase() === name.toLowerCase()
//     );
//     return country ? country.svg : name;
//   };

//   const truncateText = (text, maxWords) => {
//     if (!text) return "N/A";
//     const words = text.split(" ");
//     return words.length > maxWords
//       ? `${words.slice(0, maxWords).join(" ")}...`
//       : text;
//   };

//   if (!homeData || homeData.length === 0) {
//     return <p className="text-black1">No transactions available</p>;
//   }

//   const startIndex = (currentPage - 1) * rowsPerPage;
//   const endIndex = startIndex + rowsPerPage;
//   const dataToShow = homeData.slice(startIndex, endIndex);

//   const sortableColumns = ["Price", "Quantity", "Amount", "Owned"];

//   return (
//     <div className="w-full mb-10 lg:mb-0" id="uranium-table-section">
//       <div id="uranium-compo" className="overflow-x-auto bg-white">
//         <table className="w-full uranium-stocks-table min-w-[600px] mb-8">
//           <thead className="bg-bg text-date/50 font-semibold border-b border-date/10">
//             <tr>
//               {[
//                 "Country",
//                 "Company Name",
//                 "Ticker",
//                 "Insider Name",
//                 "Title",
//                 "Trade Type",
//                 "Price",
//                 "Quantity",
//                 "Amount",
//                 "Transaction Date",
//               ].map((heading) => (
//                 <th
//                   key={heading}
//                   className={`px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-semibold uppercase tracking-wider ${
//                     sortableColumns.includes(heading)
//                       ? "cursor-pointer hover:bg-gray-100"
//                       : ""
//                   }`}
//                   onClick={() =>
//                     sortableColumns.includes(heading) &&
//                     onSort(heading.toLowerCase())
//                   }
//                 >
//                   {heading}
//                 </th>
//               ))}
//             </tr>
//           </thead>
//           <tbody className="bg-bg text-black1/90">
//             {dataToShow.map((data) => (
//               <tr
//                 key={data.id}
//                 className="hover:bg-green/10 py-2 border-b border-date/10 text-[13px] text-start"
//               >
//                 <td
//                   className="px-1 py-[4px] scale-90"
//                   dangerouslySetInnerHTML={{
//                     __html: getCountryFlag(data.country),
//                   }}
//                 />
//                 <td className="px-2 py-[4px]">{data.company_name || "N/A"}</td>
//                 <td className="px-2 py-[4px]">{data.ticker || "N/A"}</td>
//                 <td className="px-2 py-[4px]">{data.insider_name || "N/A"}</td>
//                 <td className="px-2 py-[4px]">{truncateText(data.title, 4)}</td>
//                 <td className="px-2 py-[4px]">
//                   {truncateText(data.trade_type, 4)}
//                 </td>
//                 <td className="px-2 py-[4px]">
//                   {formatLargeNumber(data.price || "0.00")}
//                 </td>
//                 <td className={`px-2 py-[4px] ${getColorClass(data.qty)}`}>
//                   {formatLargeNumber(data.qty || "0.00")}
//                 </td>
//                 <td className={`px-2 py-[4px] ${getColorClass(data.value)}`}>
//                   {formatLargeNumber(data.value || "0.00")}
//                 </td>
//                 <td className="px-2 py-[4px]">
//                   {data.transaction_date || "N/A"}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default TableHomeInsiderTransactions;
