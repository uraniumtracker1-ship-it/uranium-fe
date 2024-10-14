// import { useState } from "react";

// const DataNavbar = ({ onSelectCategory }) => {
//   const [activeLink, setActiveLink] = useState("#pricepremium"); // Default active link to 'All Categories'

//   const handleLinkClick = (event, href, category) => {
//     event.preventDefault();
//     setActiveLink(href);
//     onSelectCategory(category); // Call the parent function to set the selected category
//   };

//   return (
//     <div className="z-[10000] w-full py-3 bg-zinc-800/2 text-black1 flex flex-col lg:flex-row justify-between items-center px-6 lg:px-20">
//       <ul className="flex justify-start gap-x-3 py-8 mt-5 border-white/10 flex-wrap items-center text-[13.9px] font-light uppercase">
//         {/* <li>
//           <a
//             className={`border border-white/45 rounded-full px-5 lato py-2 text-[13.4px] ${
//               activeLink === "#all"
//                 ? "activelink"
//                 : "text-white/90 hover:bg-zinc-800/50"
//             }`}
//             href="#all"
//             onClick={(event) => handleLinkClick(event, "#all", "all")}
//           >
//             All Categories
//           </a>
//         </li> */}
//         <li>
//           <a
//             className={`border border-white/45 rounded-full px-5 lato py-2 text-[13.4px] ${
//               activeLink === "#pricepremium"
//                 ? "activelink"
//                 : "text-white/90 hover:bg-zinc-800/50"
//             }`}
//             href="#pricepremium"
//             onClick={(event) =>
//               handleLinkClick(event, "#pricepremium", "pricepremium")
//             }
//           >
//             Price and Premiums
//           </a>
//         </li>
//         <li>
//           <a
//             className={`border border-white/45 rounded-full px-5 lato py-2 text-[13.4px] ${
//               activeLink === "#demanddatabase"
//                 ? "activelink"
//                 : "text-white/90 hover:bg-zinc-800/50"
//             }`}
//             href="#demanddatabase"
//             onClick={(event) =>
//               handleLinkClick(event, "#demanddatabase", "demanddatabase")
//             }
//           >
//             Demand Database
//           </a>
//         </li>
//         <li>
//           <a
//             className={`border border-white/45 rounded-full px-5 lato py-2 text-[13.4px] ${
//               activeLink === "#supply"
//                 ? "activelink"
//                 : "text-white/90 hover:bg-zinc-800/50"
//             }`}
//             href="#supply"
//             onClick={(event) => handleLinkClick(event, "#supply", "supply")}
//           >
//             Supply
//           </a>
//         </li>
//         <li>
//           <a
//             className={`border border-white/45 rounded-full px-5 lato py-2 text-[13.4px] ${
//               activeLink === "#etf"
//                 ? "activelink"
//                 : "text-white/90 hover:bg-zinc-800/50"
//             }`}
//             href="#etf"
//             onClick={(event) => handleLinkClick(event, "#etf", "etf")}
//           >
//             ETF/Trust Holdings
//           </a>
//         </li>
//         <li>
//           <a
//             className={`border border-white/45 rounded-full px-5 lato py-2 text-[13.4px] ${
//               activeLink === "#miscelaneous"
//                 ? "activelink"
//                 : "text-white/90 hover:bg-zinc-800/50"
//             }`}
//             href="#miscelaneous"
//             onClick={(event) =>
//               handleLinkClick(event, "#miscelaneous", "miscelaneous")
//             }
//           >
//             Miscellaneous
//           </a>
//         </li>
//       </ul>
//     </div>
//   );
// };

// export default DataNavbar;

import { useState } from "react";

const DataNavbar = ({ onSelectCategory }) => {
  const [activeLink, setActiveLink] = useState("#pricepremium"); // Default active link

  const handleLinkClick = (event, href, category) => {
    event.preventDefault();
    setActiveLink(href);
    onSelectCategory(category); // Call the parent function to set the selected category
  };

  return (
    <div className="w-full z-[10000] py-3 flex flex-wrap justify-center sm:justify-start gap-3 px-6 lg:px-20 mt-5 mb-6">
      <ul className="flex flex-wrap gap-3 py-2 items-center text-[13.9px] font-light uppercase">
        <li>
          <a
            href="#pricepremium"
            onClick={(event) =>
              handleLinkClick(event, "#pricepremium", "pricepremium")
            }
            className={`border border-white/45 rounded-full px-5 py-2 text-center flex items-center justify-center ${
              activeLink === "#pricepremium"
                ? "bg-lime2 text-black1 font-semibold"
                : "text-white/90 hover:bg-zinc-800/50"
            } transition-all`}
          >
            <span className="frank text-[12px] sm:text-[13px] md:text-[13.4px]">
              Price and Premiums
            </span>
          </a>
        </li>
        <li>
          <a
            href="#demanddatabase"
            onClick={(event) =>
              handleLinkClick(event, "#demanddatabase", "demanddatabase")
            }
            className={`border border-white/45 rounded-full px-5 py-2 text-center flex items-center justify-center ${
              activeLink === "#demanddatabase"
                ? "bg-lime2 text-black1 font-semibold"
                : "text-white/90 hover:bg-zinc-800/50"
            } transition-all`}
          >
            <span className="frank text-[12px] sm:text-[13px] md:text-[13.4px]">
              Demand Database
            </span>
          </a>
        </li>
        <li>
          <a
            href="#supply"
            onClick={(event) => handleLinkClick(event, "#supply", "supply")}
            className={`border border-white/45 rounded-full px-5 py-2 text-center flex items-center justify-center ${
              activeLink === "#supply"
                ? "bg-lime2 text-black1 font-semibold"
                : "text-white/90 hover:bg-zinc-800/50"
            } transition-all`}
          >
            <span className="frank text-[12px] sm:text-[13px] md:text-[13.4px]">
              Supply
            </span>
          </a>
        </li>
        <li>
          <a
            href="#etf"
            onClick={(event) => handleLinkClick(event, "#etf", "etf")}
            className={`border border-white/45 rounded-full px-5 py-2 text-center flex items-center justify-center ${
              activeLink === "#etf"
                ? "bg-lime2 text-black1 font-semibold"
                : "text-white/90 hover:bg-zinc-800/50"
            } transition-all`}
          >
            <span className="frank text-[12px] sm:text-[13px] md:text-[13.4px]">
              ETF/Trust Holdings
            </span>
          </a>
        </li>
        <li>
          <a
            href="#miscelaneous"
            onClick={(event) =>
              handleLinkClick(event, "#miscelaneous", "miscelaneous")
            }
            className={`border border-white/45 rounded-full px-5 py-2 text-center flex items-center justify-center ${
              activeLink === "#miscelaneous"
                ? "bg-lime2 text-black1 font-semibold"
                : "text-white/90 hover:bg-zinc-800/50"
            } transition-all`}
          >
            <span className="frank text-[12px] sm:text-[13px] md:text-[13.4px]">
              Miscellaneous
            </span>
          </a>
        </li>
      </ul>
    </div>
  );
};

export default DataNavbar;
