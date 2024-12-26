import React, { useEffect, useRef } from "react";

const Data4ETFChartTickers = ({ ticker }) => {
  const widgetRef = useRef(null);

  useEffect(() => {
    if (widgetRef.current) {
      // Clear previous content to avoid duplication
      widgetRef.current.innerHTML = "";
    }

    // Dynamically inject the TradingView widget script
    const script = document.createElement("script");
    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-single-quote.js";
    script.async = true;
    script.innerHTML = JSON.stringify({
      symbol: ticker,
      width: "100%",
      isTransparent: false,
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
  }, [ticker]); // Re-run effect when the ticker changes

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

export default Data4ETFChartTickers;
