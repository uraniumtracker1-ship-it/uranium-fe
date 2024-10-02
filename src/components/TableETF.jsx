import React, { useState } from "react";

// Replace this with your actual data import
import { etfData } from "../etfTableData";

const TableETF = () => {
  const [filterCountry, setFilterCountry] = useState("");
  const [filterStockExchange, setFilterStockExchange] = useState("");

  // Filter data based on selected filters
  const filteredData = etfData.filter((item) => {
    return (
      (filterCountry
        ? item.Country.toLowerCase() === filterCountry.toLowerCase()
        : true) &&
      (filterStockExchange
        ? item["Stock exchange"] === filterStockExchange
        : true)
    );
  });

  return (
    <div className="mt-10">
      <div className="filters" style={{ marginBottom: "20px" }}>
        <label style={{ marginRight: "15px" }}>
          Country
          <select
            value={filterCountry}
            onChange={(e) => setFilterCountry(e.target.value)}
            style={{ marginLeft: "10px", color: "black" }}
          >
            <option value="">All</option>
            <option value="USA">USA</option>
            <option value="Australia">Australia</option>
            <option value="Canada">Canada</option>
          </select>
        </label>

        <label>
          Exchange:
          <select
            value={filterStockExchange}
            onChange={(e) => setFilterStockExchange(e.target.value)}
            style={{ marginLeft: "10px", color: "black" }}
          >
            <option value="">All</option>
            <option value="Nasdaq">Nasdaq</option>
            <option value="ASX">ASX</option>
            <option value="TSE">TSE</option>
          </select>
        </label>
      </div>

      {/* Responsive table wrapper */}
      <div style={{ overflowX: "auto" }}>
        <table
          border="1"
          cellPadding="10"
          cellSpacing="0"
          style={{ width: "100%", textAlign: "left", minWidth: "1000px" }}
        >
          <thead>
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
              <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                URNM
              </th>
              <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                URNJ
              </th>
              <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                URA
              </th>
              <th className="px-2 py-2 md:px-4 md:py-[16px] text-left text-[10px] md:text-[11px] font-medium uppercase tracking-wider">
                Utracker Proprietary Index
              </th>
            </tr>
          </thead>
          <tbody className="bg-bg text-gray-300">
            {filteredData.length > 0 ? (
              filteredData.map((row, index) => (
                <tr
                  key={index}
                  className="hover:bg-zinc-800/30 py-2 border-b border-white/10 text-[13px] text-start"
                >
                  <td className="px-4 py-[16px]">{row.Type}</td>
                  <td className="px-4 py-[16px]">{row.Name}</td>
                  <td className="px-4 py-[16px]">{row.Country}</td>
                  <td className="px-4 py-[16px]">{row.Ticker}</td>
                  <td className="px-4 py-[16px]">{row["Stock exchange"]}</td>
                  <td className="px-4 py-[16px]">
                    {row["Main Mine Location"]}
                  </td>
                  <td className="px-4 py-[16px]">{row.URNM}</td>
                  <td className="px-4 py-[16px]">{row.URNJ}</td>
                  <td className="px-4 py-[16px]">{row.URA}</td>
                  <td className="px-4 py-[16px]">
                    {row["Utracker Proprietary  Index"]}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="10" style={{ textAlign: "center" }}>
                  No data available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TableETF;
