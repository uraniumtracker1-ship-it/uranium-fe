import React, { useEffect, useRef } from "react";

const InvestmentsETFIntradayReturnTickers = () => {
  const widgetRef = useRef(null);

  useEffect(() => {
    if (widgetRef.current) {
      // Cleanup previous content to avoid duplication
      widgetRef.current.innerHTML = "";
    }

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

    widgetRef.current.appendChild(script);

    return () => {
      // Cleanup the script when the component unmounts
      if (widgetRef.current) {
        widgetRef.current.innerHTML = "";
      }
    };
  }, []);

  return (
    <div className="tradingview-widget-container">
      <div
        ref={widgetRef}
        className="tradingview-widget-container__widget"
      ></div>
      <div className="tradingview-widget-copyright"></div>
    </div>
  );
};

export default InvestmentsETFIntradayReturnTickers;
