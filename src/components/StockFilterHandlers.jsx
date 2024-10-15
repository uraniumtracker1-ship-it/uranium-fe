// // StockFilterHandlers.js
// import { useState, useEffect } from "react";

// const StockFilterHandlers = (stocksInvestmentsTable) => {
//   const [filteredData, setFilteredData] = useState([]);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [selectedTypes, setSelectedTypes] = useState("All");
//   const [selectedExchanges, setSelectedExchanges] = useState("All");
//   const [selectedCountries, setSelectedCountries] = useState(["All"]);
//   const [selectedMineCountries, setSelectedMineCountries] = useState(["All"]);
//   const [selectedMarketCap, setSelectedMarketCap] = useState("All");
//   const [selectedYTD, setSelectedYTD] = useState("All");

//   useEffect(() => {
//     if (
//       Array.isArray(stocksInvestmentsTable) &&
//       stocksInvestmentsTable.length
//     ) {
//       setFilteredData(stocksInvestmentsTable);
//     } else {
//       setFilteredData([]);
//     }
//   }, [stocksInvestmentsTable]);

//   const handleTypeChange = (event) => {
//     setSelectedTypes(event.target.value);
//     setCurrentPage(1);
//   };

//   const handleExchangeChange = (event) => {
//     setSelectedExchanges(event.target.value);
//     setCurrentPage(1);
//   };

//   const handleCountryChange = (event) => {
//     const { options } = event.target;
//     const values = Array.from(options)
//       .filter((o) => o.selected)
//       .map((o) => o.value);
//     setSelectedCountries(values.length ? values : ["All"]);
//     setCurrentPage(1);
//   };

//   const handleMineLocationChange = (event) => {
//     const { options } = event.target;
//     const values = Array.from(options)
//       .filter((o) => o.selected)
//       .map((o) => o.value);
//     setSelectedMineCountries(values.length ? values : ["All"]);
//     setCurrentPage(1);
//   };

//   const handleMarketCapChange = (event) => {
//     const value = event.target.value;
//     setSelectedMarketCap(
//       value !== "All" ? value.split(",").map(Number) : "All"
//     );
//     setCurrentPage(1);
//   };

//   const handleYTDChange = (event) => {
//     const value = event.target.value;
//     setSelectedYTD(value !== "All" ? value.split(",").map(Number) : "All");
//     setCurrentPage(1);
//   };

//   const filteredByAllCriteria = filteredData.filter((stock) => {
//     const typeMatch =
//       selectedTypes === "All" || selectedTypes === stock.stock_type;
//     const exchangeMatch =
//       selectedExchanges === "All" || selectedExchanges === stock.stock_exchange;
//     const countryMatch =
//       selectedCountries.includes("All") ||
//       selectedCountries.includes(stock.domiciled);
//     const mineLocationMatch =
//       selectedMineCountries.includes("All") ||
//       selectedMineCountries.includes(stock.mine_location);

//     let marketCapMatch =
//       selectedMarketCap === "All" || stock.marketcap <= selectedMarketCap;
//     let ytdMatch = selectedYTD === "All" || stock.ytd >= selectedYTD;

//     return (
//       typeMatch &&
//       exchangeMatch &&
//       countryMatch &&
//       mineLocationMatch &&
//       marketCapMatch &&
//       ytdMatch
//     );
//   });

//   return {
//     filteredByAllCriteria,
//     currentPage,
//     setCurrentPage,
//     selectedTypes,
//     selectedExchanges,
//     selectedCountries,
//     selectedMineCountries,
//     selectedMarketCap,
//     selectedYTD,
//     handleTypeChange,
//     handleExchangeChange,
//     handleCountryChange,
//     handleMineLocationChange,
//     handleMarketCapChange,
//     handleYTDChange,
//   };
// };

// export default StockFilterHandlers;
import { useState, useEffect } from "react";

const StockFilterHandlers = (stocksInvestmentsTable) => {
  const [filteredData, setFilteredData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedTypes, setSelectedTypes] = useState("All");
  const [selectedExchanges, setSelectedExchanges] = useState("All");
  const [selectedCountries, setSelectedCountries] = useState(["All"]);
  const [selectedMineCountries, setSelectedMineCountries] = useState(["All"]);
  const [selectedMarketCap, setSelectedMarketCap] = useState("All");
  const [selectedYTD, setSelectedYTD] = useState("All");
  const [urnmFilter, setUrnmFilter] = useState("");
  const [urnjFilter, setUrnjFilter] = useState("");
  const [uraFilter, setUraFilter] = useState("");
  const [geigerFilter, setGeigerFilter] = useState("");

  const parseMarketCap = (value) => {
    if (typeof value === "number") return value;
    const num = parseFloat(value.replace(/[A-Za-z]/g, ""));
    const multiplier = value.includes("B")
      ? 1e9
      : value.includes("M")
      ? 1e6
      : 1;
    return num * multiplier;
  };

  useEffect(() => {
    if (
      Array.isArray(stocksInvestmentsTable) &&
      stocksInvestmentsTable.length
    ) {
      setFilteredData(stocksInvestmentsTable);
    } else {
      setFilteredData([]);
    }
  }, [stocksInvestmentsTable]);

  const handleTypeChange = (event) => {
    setSelectedTypes(event.target.value);
    setCurrentPage(1);
  };

  const handleExchangeChange = (event) => {
    setSelectedExchanges(event.target.value);
    setCurrentPage(1);
  };

  const handleCountryChange = (event) => {
    const { options } = event.target;
    const values = Array.from(options)
      .filter((o) => o.selected)
      .map((o) => o.value);
    setSelectedCountries(values.length ? values : ["All"]);
    setCurrentPage(1);
  };

  const handleMineLocationChange = (event) => {
    const { options } = event.target;
    const values = Array.from(options)
      .filter((o) => o.selected)
      .map((o) => o.value);
    setSelectedMineCountries(values.length ? values : ["All"]);
    setCurrentPage(1);
  };

  // const handleMarketCapChange = (event) => {
  //   const value = event.target.value;
  //   if (value === "All") {
  //     setSelectedMarketCap("All");
  //   } else {
  //     const range = value.split(",").map(Number);
  //     setSelectedMarketCap(range);
  //   }
  //   setCurrentPage(1);
  // };

  const handleMarketCapChange = (event) => {
    const value = event.target.value;
    setSelectedMarketCap(value);
    setCurrentPage(1);
  };

  // const handleYTDChange = (event) => {
  //   const value = event.target.value;
  //   if (value === "All") {
  //     setSelectedYTD("All");
  //   } else {
  //     const range = value.split(",").map(Number); // Expecting a range like "0,10" for example
  //     setSelectedYTD(range);
  //   }
  //   setCurrentPage(1);
  // };
  const handleYTDChange = (event) => {
    setSelectedYTD(event.target.value);
    setCurrentPage(1);
  };

  const handleUrnmFilterChange = (event) => {
    setUrnmFilter(event.target.value);
    setCurrentPage(1);
  };

  const handleUrnjFilterChange = (event) => {
    setUrnjFilter(event.target.value);
    setCurrentPage(1);
  };

  const handleUraFilterChange = (event) => {
    setUraFilter(event.target.value);
    setCurrentPage(1);
  };

  const handleGeigerFilterChange = (event) => {
    setGeigerFilter(event.target.value);
    setCurrentPage(1);
  };

  const formatField = (value) => {
    if (value === "X") return "Y";
    if (value === "") return "N";
    return value;
  };

  const filteredByAllCriteria = filteredData.filter((stock) => {
    const typeMatch =
      selectedTypes === "All" || selectedTypes === stock.stock_type;
    const exchangeMatch =
      selectedExchanges === "All" || selectedExchanges === stock.stock_exchange;
    const countryMatch =
      selectedCountries.includes("All") ||
      selectedCountries.includes(stock.domiciled);
    const mineLocationMatch =
      selectedMineCountries.includes("All") ||
      selectedMineCountries.includes(stock.mine_location);

    // // Market cap match logic
    // let marketCapMatch =
    //   selectedMarketCap === "All" ||
    //   (Array.isArray(selectedMarketCap) &&
    //     stock.marketcap >= selectedMarketCap[0] &&
    //     stock.marketcap <= selectedMarketCap[1]);

    const stockMarketCap = parseMarketCap(stock.marketcap);
    let marketCapMatch = selectedMarketCap === "All";
    if (!marketCapMatch) {
      const [min, max] = selectedMarketCap.split(",").map(Number);
      marketCapMatch =
        stockMarketCap >= min && (max ? stockMarketCap <= max : true);
    }

    // Adjusted YTD match logic
    // let ytdMatch =
    //   selectedYTD === "All" ||
    //   (Array.isArray(selectedYTD) &&
    //     stock.ytd >= selectedYTD[0] &&
    //     stock.ytd <= selectedYTD[1]);

    // Optimized YTD match logic
    const ytd = parseFloat(stock.ytd);
    const ytdMatch =
      selectedYTD === "All" ||
      (selectedYTD === "below0" && ytd < 0) ||
      (selectedYTD === "0to50" && ytd >= 0 && ytd < 50) ||
      (selectedYTD === "50to100" && ytd >= 50 && ytd < 100) ||
      (selectedYTD === "above100" && ytd >= 100);

    const urnmMatch =
      urnmFilter === "" || formatField(stock.urnm) === urnmFilter;
    const urnjMatch =
      urnjFilter === "" || formatField(stock.urnj) === urnjFilter;
    const uraMatch = uraFilter === "" || formatField(stock.ura) === uraFilter;
    const geigerMatch =
      geigerFilter === "" || formatField(stock.geiger) === geigerFilter;

    return (
      typeMatch &&
      exchangeMatch &&
      countryMatch &&
      mineLocationMatch &&
      marketCapMatch &&
      ytdMatch &&
      urnmMatch &&
      urnjMatch &&
      uraMatch &&
      geigerMatch
    );
  });

  return {
    filteredByAllCriteria,
    currentPage,
    setCurrentPage,
    selectedTypes,
    selectedExchanges,
    selectedCountries,
    selectedMineCountries,
    selectedMarketCap,
    selectedYTD,
    handleTypeChange,
    handleExchangeChange,
    handleCountryChange,
    handleMineLocationChange,
    handleMarketCapChange,
    handleYTDChange,
    urnmFilter,
    urnjFilter,
    uraFilter,
    geigerFilter,
    handleUrnmFilterChange,
    handleUrnjFilterChange,
    handleUraFilterChange,
    handleGeigerFilterChange,
  };
};

export default StockFilterHandlers;
