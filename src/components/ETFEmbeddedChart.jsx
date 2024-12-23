// // TradingViewWidget.jsx
// import React, { useEffect, useRef, memo } from "react";

// function TradingViewWidget() {
//   const container = useRef();

//   useEffect(() => {
//     const script = document.createElement("script");
//     script.src =
//       "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
//     script.type = "text/javascript";
//     script.async = true;
//     script.innerHTML = `
//         {
//           "width": "100%",
//           "height": "500",
//           "symbol": "AMEX:URNM",
//           "interval": "D",
//           "timezone": "Etc/UTC",
//           "theme": "light",
//           "style": "2",
//           "locale": "en",
//           "hide_top_toolbar": true,
//           "allow_symbol_change": true,
//           "compareSymbols": [
//             {
//               "symbol": "NASDAQ:URNJ",
//               "position": "SameScale"
//             },
//             {
//               "symbol": "AMEX:URA",
//               "position": "SameScale"
//             },
//             {
//               "symbol": "NEO:HURA",
//               "position": "SameScale"
//             }
//           ],
//           "calendar": false,
//           "hide_volume": true,
//           "support_host": "https://www.tradingview.com"
//         }`;
//     container.current.appendChild(script);
//   }, []);

//   return (
//     <div className="tradingview-widget-container" ref={container}>
//       <div className="tradingview-widget-container__widget"></div>
//       <div className="tradingview-widget-copyright">
//         <a
//           href="https://www.tradingview.com/"
//           rel="noopener nofollow"
//           target="_blank"
//         >
//           <span className="blue-text">Track all markets on TradingView</span>
//         </a>
//       </div>
//     </div>
//   );
// }

// export default memo(TradingViewWidget);

// ==========================================================================================
// chart 2 with 6 etf and watchlist ===================================================

// import React, { useEffect, useRef, memo } from "react";

// function TradingViewWidget() {
//   const container = useRef();

//   useEffect(() => {
//     const script = document.createElement("script");
//     script.src =
//       "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
//     script.type = "text/javascript";
//     script.async = true;
//     script.innerHTML = `
//         {
//           "width": "100%",
//           "height": "500",
//           "symbol": "AMEX:URNM",
//           "interval": "D",
//           "timezone": "Etc/UTC",
//           "theme": "light",
//           "style": "2",
//           "locale": "en",
//           "hide_top_toolbar": true,
//           "hide_legend": true,
//           "allow_symbol_change": true,
//           "save_image": false,
//           "watchlist": [
//             "NEO:HURA",
//             "AMEX:URA",
//             "NASDAQ:URNJ",
//             "AMEX:NUKZ",
//             "AMEX:NLR",
//             "AMEX:URNM"
//           ],
//           "compareSymbols": [
//             {
//               "symbol": "AMEX:NLR",
//               "position": "SameScale"
//             },
//             {
//               "symbol": "AMEX:NUKZ",
//               "position": "SameScale"
//             },
//             {
//               "symbol": "NASDAQ:URNJ",
//               "position": "SameScale"
//             },
//             {
//               "symbol": "AMEX:URA",
//               "position": "SameScale"
//             },
//             {
//               "symbol": "NEO:HURA",
//               "position": "SameScale"
//             }
//           ],
//           "calendar": false,
//           "hide_volume": true,
//           "support_host": "https://www.tradingview.com"
//         }`;
//     container.current.appendChild(script);
//   }, []);

//   return (
//     <div className="tradingview-widget-container" ref={container}>
//       <div className="tradingview-widget-container__widget"></div>
//       <div className="tradingview-widget-copyright">
//         <a
//           href="https://www.tradingview.com/"
//           rel="noopener nofollow"
//           target="_blank"
//         >
//           <span className="blue-text">Track all markets on TradingView</span>
//         </a>
//       </div>
//     </div>
//   );
// }

// export default memo(TradingViewWidget);

// =======================================================================================================
// chart 3 with tabs ===============================================================================
// TradingViewWidget.jsx
import React, { useEffect, useRef, memo } from "react";

function TradingViewWidget() {
  const container = useRef();

  useEffect(() => {
    const script = document.createElement("script");
    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-symbol-overview.js";
    script.type = "text/javascript";
    script.async = true;
    script.innerHTML = `
        {
          "symbols": [
            [
              "AMEX:URNM|1D"
            ],
            [
              "AMEX:URA|1D"
            ],
            [
              "NASDAQ:URNJ|1D"
            ],
            [
              "NEO:HURA|1D"
            ],
            [
              "AMEX:NLR|1D"
            ],
            [
              "AMEX:NUKZ|1D"
            ]
          ],
          "chartOnly": false,
          "width": "100%",
          "height": "500",
          "locale": "en",
          "colorTheme": "light",
          "autosize": false,
          "showVolume": false,
          "showMA": false,
          "hideDateRanges": false,
          "hideMarketStatus": false,
          "hideSymbolLogo": false,
          "scalePosition": "right",
          "scaleMode": "Normal",
          "fontFamily": "-apple-system, BlinkMacSystemFont, Trebuchet MS, Roboto, Ubuntu, sans-serif",
          "fontSize": "10",
          "noTimeScale": false,
          "valuesTracking": "1",
          "changeMode": "price-and-percent",
          "chartType": "line",
          "maLineColor": "#2962FF",
          "maLineWidth": 1,
          "maLength": 9,
          "headerFontSize": "medium",
          "lineWidth": 3,
          "lineType": 0,
          "dateRanges": [
            "1d|1",
            "1m|30",
            "3m|60",
            "12m|1D",
            "60m|1W",
            "all|1M"
          ]
        }`;
    container.current.appendChild(script);
  }, []);

  return (
    <div className="tradingview-widget-container" ref={container}>
      <div className="tradingview-widget-container__widget"></div>
      <div className="tradingview-widget-copyright">
        {/* <a
          href="https://www.tradingview.com/"
          rel="noopener nofollow"
          target="_blank"
        >
          <span className="blue-text">Track all markets on TradingView</span>
        </a> */}
      </div>
    </div>
  );
}

export default memo(TradingViewWidget);
