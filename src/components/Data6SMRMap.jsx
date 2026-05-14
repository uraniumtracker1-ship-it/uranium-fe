// import { useEffect, useState } from "react";

// const TableauEmbed = () => {
//   const [loadingFailed, setLoadingFailed] = useState(false);
//   const [isLoading, setIsLoading] = useState(true);

//   const adjustVizSize = () => {
//     const divElement = document.getElementById("viz1729787797944");
//     const vizElement = divElement?.getElementsByTagName("object")[0];

//     if (divElement && vizElement) {
//       const width = divElement.offsetWidth;

//       if (width > 800) {
//         vizElement.style.width = "100%";
//         vizElement.style.maxWidth = "1800px";
//         vizElement.style.height = `${width * 0.75}px`;
//         vizElement.style.maxHeight = "877px";
//       } else if (width > 500) {
//         vizElement.style.width = "100%";
//         vizElement.style.maxWidth = "1800px";
//         vizElement.style.height = `${width * 0.75}px`;
//         vizElement.style.maxHeight = "877px";
//       } else {
//         vizElement.style.width = "100%";
//         vizElement.style.height = "827px";
//       }
//     }
//   };

//   useEffect(() => {
//     const divElement = document.getElementById("viz1729787797944");
//     const vizElement = divElement?.getElementsByTagName("object")[0];

//     if (!divElement || !vizElement) {
//       setLoadingFailed(true);
//       setIsLoading(false);
//       return;
//     }

//     // Set a timeout to detect if Tableau fails to load
//     const loadTimeout = setTimeout(() => {
//       setLoadingFailed(true);
//       setIsLoading(false);
//     }, 15000); // 15 seconds timeout

//     // Initial adjustment
//     adjustVizSize();

//     // Add the Tableau script
//     const scriptElement = document.createElement("script");
//     scriptElement.src = "https://public.tableau.com/javascripts/api/viz_v1.js";
    
//     scriptElement.onload = () => {
//       setIsLoading(false);
//       clearTimeout(loadTimeout);
//     };
    
//     scriptElement.onerror = () => {
//       setLoadingFailed(true);
//       setIsLoading(false);
//       clearTimeout(loadTimeout);
//     };
    
//     vizElement.parentNode?.insertBefore(scriptElement, vizElement);

//     // Adjust on window resize for responsiveness
//     window.addEventListener("resize", adjustVizSize);

//     // Clean up event listener on component unmount
//     return () => {
//       window.removeEventListener("resize", adjustVizSize);
//       clearTimeout(loadTimeout);
//     };
//   }, []);

//   if (loadingFailed) {
//     return (
//       <div className="bg-white rounded-lg border border-date/20 p-8 text-center">
//         <div className="text-lightgray mb-4">
//           <svg className="mx-auto h-12 w-12 text-lightgray" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//           </svg>
//         </div>
//         <h3 className="text-lg font-medium text-black1/80 mb-2">
//           Interactive Map Temporarily Unavailable
//         </h3>
//         <p className="text-lightgray text-sm mb-4">
//           The SMR global map visualization is currently unavailable. This may be due to network connectivity or external service issues.
//         </p>
//         <p className="text-lightgray text-xs">
//           Please try refreshing the page or check back later.
//         </p>
//       </div>
//     );
//   }

//   return (
//     <div>
//       {isLoading && (
//         <div className="flex justify-center items-center h-64 bg-white rounded-lg border border-date/20">
//           <div className="text-center">
//             <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green mx-auto mb-4"></div>
//             <p className="text-lightgray text-sm">Loading SMR Global Map...</p>
//           </div>
//         </div>
//       )}
//       <div
//         className={`tableauPlaceholder ${isLoading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-500`}
//         id="viz1729787797944"
//         style={{ position: "relative" }}
//       >
//         <noscript>
//           <a href="#">
//             <img
//               alt="Dashboard 2"
//               src="https://public.tableau.com/static/images/59/59Q4PP5YQ/1_rss.png"
//               style={{ border: "none" }}
//             />
//           </a>
//         </noscript>
//         <object className="tableauViz" style={{ display: "none" }}>
//           <param name="host_url" value="https%3A%2F%2Fpublic.tableau.com%2F" />
//           <param name="embed_code_version" value="3" />
//           <param
//             name="path"
//             value="views/SmallModularReactorSMRGlobalMap/Dashboard2?:language=en-US&:embed=true&:sid=&:redirect=auth"
//           />
//           <param name="toolbar" value="yes" />
//           <param
//             name="static_image"
//             value="https://public.tableau.com/static/images/59/59Q4PP5YQ/1.png"
//           />
//           <param name="animate_transition" value="yes" />
//           <param name="display_static_image" value="yes" />
//           <param name="display_spinner" value="yes" />
//           <param name="display_overlay" value="yes" />
//           <param name="display_count" value="yes" />
//           <param name="language" value="en-US" />
//         </object>
//       </div>
//     </div>
//   );
// };

// export default TableauEmbed;
