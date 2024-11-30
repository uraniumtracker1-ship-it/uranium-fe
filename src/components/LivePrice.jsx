import React, { useEffect } from "react";

const TradingViewWidget = ({ ticker }) => {
  useEffect(() => {
    const script = document.createElement("script");
    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-single-quote.js";
    script.async = true;
    script.innerHTML = JSON.stringify({
      symbol: ticker, // Prepend ASX: to the ticker
      width: "100%",
      isTransparent: true,
      colorTheme: "light",
      locale: "en",
    });

    const widgetContainer = document.querySelector(
      `.tradingview-widget-container-${ticker}`
    );

    widgetContainer.innerHTML = ""; // Clear previous widget content
    widgetContainer.appendChild(script);

    return () => {
      widgetContainer.innerHTML = ""; // Cleanup on unmount
    };
  }, [ticker]);

  return (
    <div className={`tradingview-widget-container-${ticker}`}>
      <div className="tradingview-widget-container__widget"></div>
      <div className="tradingview-widget-copyright">
        <a
          href="https://www.tradingview.com/"
          rel="noopener nofollow"
          target="_blank"
        >
          <span className="blue-text">Track all markets on TradingView</span>
        </a>
      </div>
    </div>
  );
};

export default TradingViewWidget;
