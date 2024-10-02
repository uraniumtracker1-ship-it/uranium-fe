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
    <div className="py-16 px-1 md:px-20 md:pb-28 md:pt-7">
      <h1>Uranium Companies Table</h1>

      <div className="filters" style={{ marginBottom: "20px" }}>
        <label style={{ marginRight: "15px" }}>
          Filter by Country:
          <select
            value={filterCountry}
            onChange={(e) => setFilterCountry(e.target.value)}
            style={{ marginLeft: "10px" }}
          >
            <option value="">All</option>
            <option value="USA">USA</option>
            <option value="Australia">Australia</option>
            <option value="Canada">Canada</option>
          </select>
        </label>

        <label>
          Filter by Stock Exchange:
          <select
            value={filterStockExchange}
            onChange={(e) => setFilterStockExchange(e.target.value)}
            style={{ marginLeft: "10px" }}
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
              <th>Type</th>
              <th>Name</th>
              <th>Country</th>
              <th>Ticker</th>
              <th>Stock Exchange</th>
              <th>Main Mine Location</th>
              <th>URNM</th>
              <th>URNJ</th>
              <th>URA</th>
              <th>Utracker Proprietary Index</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.length > 0 ? (
              filteredData.map((row, index) => (
                <tr key={index}>
                  <td>{row.Type}</td>
                  <td>{row.Name}</td>
                  <td>{row.Country}</td>
                  <td>{row.Ticker}</td>
                  <td>{row["Stock exchange"]}</td>
                  <td>{row["Main Mine Location"]}</td>
                  <td>{row.URNM}</td>
                  <td>{row.URNJ}</td>
                  <td>{row.URA}</td>
                  <td>{row["Utracker Proprietary  Index"]}</td>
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
