import React, { useState } from "react";

// Replace this with your actual data import
// import { data } from "../etfTableData";

const TableETF = ({ data }) => {
  const [filterCountry, setFilterCountry] = useState("");
  const [filterStockExchange, setFilterStockExchange] = useState("");

  // Filter data based on selected filters
  const filteredData = data.filter((item) => {
    return (
      (filterCountry
        ? item.country.toLowerCase() === filterCountry.toLowerCase()
        : true) &&
      (filterStockExchange ? item.stock_exchange === filterStockExchange : true)
    );
  });

  return (
    <div>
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
            <option value="Kazakhstan">Kazakhstan</option>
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
            <option value="OTCMKTS">OTCMKTS</option>
          </select>
        </label>
      </div>

      <table
        border="1"
        cellPadding="10"
        cellSpacing="0"
        style={{ width: "100%", textAlign: "left" }}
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
            <th>Utracker Index</th>
          </tr>
        </thead>
        <tbody>
          {filteredData.length > 0 ? (
            filteredData.map((row, index) => (
              <tr key={index}>
                <td>{row.type}</td>
                <td>{row.name}</td>
                <td>{row.country}</td>
                <td>{row.ticker}</td>
                <td>{row.stock_exchange}</td>
                <td>{row.main_mine_location}</td>
                <td>{row.urnm}</td>
                <td>{row.urnj}</td>
                <td>{row.ura}</td>
                <td>{row.utracker_proprietary_index}</td>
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
  );
};

export default TableETF;
