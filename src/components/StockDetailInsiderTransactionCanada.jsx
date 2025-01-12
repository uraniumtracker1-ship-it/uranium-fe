// import React, { useState, useEffect } from "react";
// import useAxiosPrivate from "../hooks/useAxiosPrivate";

// const StockDetailInsiderTransactionCanada = ({ ticker }) => {
//   const [transactions, setTransactions] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const axiosPrivate = useAxiosPrivate();

//   useEffect(() => {
//     const fetchCanadianInsiderTransactions = async () => {
//       try {
//         const response = await axiosPrivate.get(
//           `/api/canada-insider-transactions/?ticker=${ticker}`
//         );
//         setTransactions(response.data);
//         setLoading(false);
//       } catch (error) {
//         console.error("Error fetching Canadian insider transactions:", error);
//         setError(error);
//         setLoading(false);
//       }
//     };

//     if (ticker) {
//       fetchCanadianInsiderTransactions();
//     }
//   }, [ticker, axiosPrivate]);

//   const formatDate = (dateString) => {
//     const date = new Date(dateString);
//     const year = date.getFullYear();
//     const month = String(date.getMonth() + 1).padStart(2, "0");
//     const day = String(date.getDate()).padStart(2, "0");
//     return `${year}-${month}-${day}`;
//   };

//   const formatCurrency = (value) => {
//     if (!value) return "N/A";
//     return new Intl.NumberFormat("en-US", {
//       style: "currency",
//       currency: "USD",
//     }).format(value);
//   };

//   if (loading) {
//     return (
//       <div>
//         <h2 className="flex frank items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/90 capitalize border-b border-black1/20 pb-2 mb-5">
//           Canadian Insider Transactions
//         </h2>
//         <p className="text-center text-gray-500">Loading transactions...</p>
//       </div>
//     );
//   }

//   if (error || transactions.length === 0) {
//     return (
//       <div>
//         <h2 className="flex frank items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/90 capitalize border-b border-black1/20 pb-2 mb-5">
//           Canadian Insider Transactions
//         </h2>
//         <p className="text-start text-lightgray text-[14px] md:text-[16px]">
//           No insider transactions available
//         </p>
//       </div>
//     );
//   }

//   return (
//     <div>
//       <h2 className="flex frank items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/90 capitalize border-b border-black1/20 pb-2 mb-5">
//         Canadian Insider Transactions
//       </h2>

//       <table className="w-full uranium-stocks-table min-w-[600px] mb-8">
//         <thead className="bg-bg text-date/50 font-semibold border-b border-date/10">
//           <tr>
//             {[
//               "Ticker",
//               "Insider Name",
//               "Transaction Date",
//               "Filing Date",
//               "Transaction ID",
//               "Transaction Code",
//               "Share",
//               "Transaction Price",
//               "Change",
//               "Is Derivative",
//             ].map((heading) => (
//               <th
//                 key={heading}
//                 className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-semibold uppercase tracking-wider"
//               >
//                 {heading}
//               </th>
//             ))}
//           </tr>
//         </thead>
//         <tbody className="bg-bg text-black1/90">
//           {transactions.map((transaction, index) => (
//             <tr
//               key={transaction.id || index}
//               className="hover:bg-green/10 py-2 border-b border-date/10 text-[13px] text-start"
//             >
//               <td className="px-5 py-[10px] font-semibold">
//                 {transaction.ticker || "N/A"}
//               </td>
//               <td className="px-5 py-[10px]">
//                 {transaction.insider_name || "N/A"}
//               </td>
//               <td className="px-4 py-[10px]">
//                 {formatDate(transaction.transaction_date) || "N/A"}
//               </td>
//               <td className="px-4 py-[10px]">
//                 {formatDate(transaction.filing_date) || "N/A"}
//               </td>
//               <td className="px-5 py-[10px]">
//                 {transaction.transaction_id || "N/A"}
//               </td>
//               <td className="px-5 py-[10px]">
//                 {transaction.transaction_code || "N/A"}
//               </td>
//               <td className="px-5 py-[10px]">
//                 {transaction.share.toLocaleString() || "N/A"}
//               </td>
//               <td className="px-5 py-[10px]">
//                 {formatCurrency(transaction.transaction_price)}
//               </td>
//               <td className="px-5 py-[10px]">
//                 {formatCurrency(transaction.change)}
//               </td>
//               <td className="px-5 py-[10px]">
//                 {transaction.is_derivative ? "Yes" : "No"}
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default StockDetailInsiderTransactionCanada;

// import React, { useState, useEffect } from "react";
// import useAxiosPrivate from "../hooks/useAxiosPrivate";
// import { flags } from "../flagsData";

// const StockDetailInsiderTransactionCanada = ({ ticker }) => {
//   const [transactions, setTransactions] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const axiosPrivate = useAxiosPrivate();

//   useEffect(() => {
//     const fetchCanadianInsiderTransactions = async () => {
//       try {
//         const response = await axiosPrivate.get(
//           `/api/canada-insider-transactions/?ticker=${ticker}`
//         );
//         setTransactions(response.data);
//         setLoading(false);
//       } catch (error) {
//         console.error("Error fetching Canadian insider transactions:", error);
//         setError(error);
//         setLoading(false);
//       }
//     };

//     if (ticker) {
//       fetchCanadianInsiderTransactions();
//     }
//   }, [ticker, axiosPrivate]);

//   const getColorClass = (value) => {
//     const num = parseFloat((value || "").replace(/[^\d.-]/g, ""));
//     if (isNaN(num)) return "";
//     return num < 0 ? "text-red-500" : "text-green";
//   };

//   const formatLargeNumber = (value) => {
//     if (!value) return "N/A";
//     const num = parseFloat(value);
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
//     return `$${result}`;
//   };

//   const getCountryFlag = (countryName) => {
//     const name = countryName || "Canada";
//     const country = flags.countries.find(
//       (flag) => flag.name.toLowerCase() === name.toLowerCase()
//     );
//     return country ? country.svg : name;
//   };

//   if (loading) {
//     return (
//       <div>
//         <h2 className="flex frank items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/90 capitalize border-b border-black1/20 pb-2 mb-5">
//           Canadian Insider Transactions
//         </h2>
//         <p className="text-center text-gray-500">Loading transactions...</p>
//       </div>
//     );
//   }

//   if (error || transactions.length === 0) {
//     return (
//       <div>
//         <h2 className="flex frank items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/90 capitalize border-b border-black1/20 pb-2 mb-5">
//           Canadian Insider Transactions
//         </h2>
//         <p className="text-start text-lightgray text-[14px] md:text-[16px]">
//           No insider transactions available
//         </p>
//       </div>
//     );
//   }

//   return (
//     <div>
//       <h2 className="flex frank items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/90 capitalize border-b border-black1/20 pb-2 mb-5">
//         Canadian Insider Transactions
//       </h2>

//       <div className="w-full mb-10 lg:mb-0">
//         <div className="overflow-x-auto bg-white">
//           <table className="w-full canada-stocks-table min-w-[600px] mb-8">
//             <thead className="bg-bg text-date/50 font-semibold border-b border-date/10">
//               <tr>
//                 {[
//                   "Country",
//                   "Company Name",
//                   "Ticker",
//                   "Insider Name",
//                   "Title",
//                   "Trade Type",
//                   "Price",
//                   "Quantity",
//                   "Amount",
//                   "Transaction Date",
//                 ].map((heading) => (
//                   <th
//                     key={heading}
//                     className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-semibold uppercase tracking-wider"
//                   >
//                     {heading}
//                   </th>
//                 ))}
//               </tr>
//             </thead>
//             <tbody className="bg-bg text-black1/90">
//               {transactions.map((transaction, index) => (
//                 <tr
//                   key={transaction.id || index}
//                   className="hover:bg-green/10 py-2 border-b border-date/10 text-[13px] text-start"
//                 >
//                   <td
//                     className="px-4 py-[10px] scale-90"
//                     dangerouslySetInnerHTML={{
//                       __html: getCountryFlag(transaction.country),
//                     }}
//                   />
//                   <td className="px-4 py-[10px]">
//                     {transaction.company_name || "N/A"}
//                   </td>
//                   <td className="px-4 py-[10px]">
//                     {transaction.ticker || "N/A"}
//                   </td>
//                   <td className="px-4 py-[10px]">
//                     {transaction.insider_name || "N/A"}
//                   </td>
//                   <td className="px-5 py-[10px]">
//                     {transaction.title || "N/A"}
//                   </td>
//                   <td className="px-5 py-[10px]">
//                     {transaction.transaction_code || "N/A"}
//                   </td>
//                   <td className="px-4 py-[10px] text-black">
//                     {formatLargeNumber(transaction.transaction_price)}
//                   </td>
//                   <td
//                     className={`px-4 py-[10px] ${getColorClass(
//                       transaction.share
//                     )}`}
//                   >
//                     {formatLargeNumber(transaction.share)}
//                   </td>
//                   <td
//                     className={`px-5 py-[10px] ${getColorClass(
//                       transaction.change
//                     )}`}
//                   >
//                     {formatLargeNumber(transaction.change)}
//                   </td>
//                   <td className="px-4 py-[10px]">
//                     {transaction.transaction_date || "N/A"}
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default StockDetailInsiderTransactionCanada;

import React, { useState } from "react";
import { flags } from "../flagsData";
import { IoIosArrowForward } from "react-icons/io";
import { IoIosArrowBack } from "react-icons/io";
import Pagination from "./InvestmentsStockListPagination"; // Assuming Pagination is in the same directory

const StockDetailInsiderTransactionCanada = ({ data }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 7;

  // Check if data is null, undefined, or empty
  if (!data || !Array.isArray(data) || data.length === 0) {
    return <p className="text-black1">No data available</p>;
  }

  // Helper function to determine color based on value
  const getColorClass = (value) => {
    const num = parseFloat((value || "").replace(/[^\d.-]/g, "")); // Remove non-numeric characters
    if (isNaN(num)) return ""; // If not a valid number, return no class
    return num < 0 ? "text-red-500" : "text-green";
  };

  const formatLargeNumber = (value) => {
    // Check if the value contains a dollar sign
    const hasDollarSign = value?.includes("$");

    // Parse the numeric value from the input
    const num = parseFloat((value || "").replace(/[^\d.-]/g, ""));
    if (isNaN(num)) return value; // Return the original value if invalid

    // Get the absolute value for checking size
    const absNum = Math.abs(num);

    // Format with suffixes and two decimal points
    let result;
    if (absNum >= 1000000000) {
      result = (num / 1000000000).toFixed(2) + "B";
    } else if (absNum >= 1000000) {
      result = (num / 1000000).toFixed(2) + "M";
    } else if (absNum >= 1000) {
      result = (num / 1000).toFixed(2) + "K";
    } else {
      result = num.toFixed(2); // Ensure two decimal points for small numbers
    }

    // Prepend the dollar sign if the original value had it
    return hasDollarSign ? `$${result}` : result;
  };

  // Function to get the flag SVG based on country name
  const getCountryFlag = (countryName) => {
    const name = countryName || "Canada";
    const country = flags.countries.find(
      (flag) => flag.name.toLowerCase() === name.toLowerCase()
    );
    return country ? country.svg : name;
  };

  // Calculate pagination values
  const totalPages = Math.ceil(data.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentData = data.slice(startIndex, endIndex);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="w-full mb-10 lg:mb-0" id="uranium-table-section">
      <div id="uranium-compo" className="overflow-x-auto bg-white">
        <h2 className="flex frank items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/90 capitalize border-b border-black1/20 pb-2 mb-5">
          Canadian Insider Transaction
        </h2>
        <table className="w-full uranium-stocks-table min-w-[600px] mb-8">
          <thead className="bg-bg text-date/50 font-semibold border-b border-date/10">
            <tr>
              {[
                "Country",
                "Company Name",
                "Insider Name",
                "Title",
                "Trade Type",
                "Price",
                "Quantity",
                "Amount",
                "Owned",
                "Transaction Date",
              ].map((heading) => (
                <th
                  key={heading}
                  className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-semibold uppercase tracking-wider"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-bg text-black1/90">
            {currentData.map((d) => (
              <tr
                key={d.id}
                className="hover:bg-green/10 py-2 border-b border-date/10 text-[13px] text-start"
              >
                <td
                  className="px-4 py-[10px] scale-90"
                  dangerouslySetInnerHTML={{
                    __html: getCountryFlag(d.country),
                  }}
                />
                <td className="px-5 py-[10px] font-semibold">
                  {d.company_name || "N/A"}
                </td>
                <td className="px-4 py-[10px]">{d.insider_name || "N/A"}</td>
                <td className="px-5 py-[10px] text-[14px]">
                  {d.title || "N/A"}
                </td>
                <td className="px-5 py-[10px] text-[14px]">
                  {d.trade_type || "N/A"}
                </td>
                <td className="px-4 py-[10px] text-black">
                  {formatLargeNumber(d.price || "0.00")}
                </td>
                <td className={`px-4 py-[10px] ${getColorClass(d.qty)}`}>
                  {formatLargeNumber(d.qty || "0")}
                </td>
                <td className={`px-5 py-[10px] ${getColorClass(d.value)}`}>
                  {formatLargeNumber(d.value || "0.00")}
                </td>
                <td className={`px-4 py-[10px]`}>
                  {formatLargeNumber(d.owned || "0")}
                </td>
                <td className="px-4 py-[10px]">
                  {d.transaction_date || "N/A"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        )}
      </div>
    </div>
  );
};

export default StockDetailInsiderTransactionCanada;
