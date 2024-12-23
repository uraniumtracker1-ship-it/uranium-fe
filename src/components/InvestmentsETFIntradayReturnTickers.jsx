import React, { useEffect } from "react";

const InvestmentsETFIntradayReturnTickers = () => {
  useEffect(() => {
    // Dynamically inject the TradingView widget script
    const script = document.createElement("script");
    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-tickers.js";
    script.async = true;
    script.innerHTML = JSON.stringify({
      symbols: [
        { description: "URNM", proName: "AMEX:URNM" },
        { description: "URA", proName: "AMEX:URA" },
        { description: "URNJ", proName: "NASDAQ:URNJ" },
        { description: "HURA", proName: "TSX:HURA" },
        { description: "NLR", proName: "AMEX:NLR" },
        { description: "NUKZ", proName: "AMEX:NUKZ" },
      ],
      isTransparent: false,
      showSymbolLogo: true,
      colorTheme: "light",
      locale: "en",
    });

    const container = document.querySelector(
      ".tradingview-widget-container__widget"
    );
    container.appendChild(script);

    return () => {
      // Cleanup the script when the component unmounts
      container.innerHTML = "";
    };
  }, []);

  return (
    <div className="tradingview-widget-container">
      <div className="tradingview-widget-container__widget"></div>
    </div>
  );
};

export default InvestmentsETFIntradayReturnTickers;
