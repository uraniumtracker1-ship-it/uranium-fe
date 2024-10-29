// import { useState } from "react";

// const DataNavbar = ({ onSelectCategory }) => {
//   const [activeLink, setActiveLink] = useState("#pricepremium"); // Default active link

//   const handleLinkClick = (event, href, category) => {
//     event.preventDefault();
//     setActiveLink(href);
//     onSelectCategory(category); // Call the parent function to set the selected category
//   };

//   return (
//     <div className="w-full z-[10000] py-3 flex flex-wrap justify-center sm:justify-start gap-3 px-2 md:px-6 lg:px-20 mt-5 mb-6">
//       <ul className="flex flex-wrap gap-2 md:gap-3 py-1 md:py-2 items-center text-[13.9px] font-light uppercase">
//         <li>
//           <a
//             href="#pricepremium"
//             onClick={(event) =>
//               handleLinkClick(event, "#pricepremium", "pricepremium")
//             }
//             className={`border border-white/45 rounded-full px-5 py-2 text-center flex items-center justify-center ${
//               activeLink === "#pricepremium"
//                 ? "bg-lime2 text-black1 font-semibold"
//                 : "text-white/90 hover:bg-zinc-800/50"
//             } transition-all`}
//           >
//             <span className="frank text-[12px] sm:text-[13px] md:text-[13.4px]">
//               Price and Premiums
//             </span>
//           </a>
//         </li>
//         <li>
//           <a
//             href="#demanddatabase"
//             onClick={(event) =>
//               handleLinkClick(event, "#demanddatabase", "demanddatabase")
//             }
//             className={`border border-white/45 rounded-full px-5 py-2 text-center flex items-center justify-center ${
//               activeLink === "#demanddatabase"
//                 ? "bg-lime2 text-black1 font-semibold"
//                 : "text-white/90 hover:bg-zinc-800/50"
//             } transition-all`}
//           >
//             <span className="frank text-[12px] sm:text-[13px] md:text-[13.4px]">
//               Demand Database
//             </span>
//           </a>
//         </li>
//         <li>
//           <a
//             href="#supply"
//             onClick={(event) => handleLinkClick(event, "#supply", "supply")}
//             className={`border border-white/45 rounded-full px-5 py-2 text-center flex items-center justify-center ${
//               activeLink === "#supply"
//                 ? "bg-lime2 text-black1 font-semibold"
//                 : "text-white/90 hover:bg-zinc-800/50"
//             } transition-all`}
//           >
//             <span className="frank text-[12px] sm:text-[13px] md:text-[13.4px]">
//               Supply
//             </span>
//           </a>
//         </li>
//         {/* <li>
//           <a
//             href="#etf"
//             onClick={(event) => handleLinkClick(event, "#etf", "etf")}
//             className={`border border-white/45 rounded-full px-5 py-2 text-center flex items-center justify-center ${
//               activeLink === "#etf"
//                 ? "bg-lime2 text-black1 font-semibold"
//                 : "text-white/90 hover:bg-zinc-800/50"
//             } transition-all`}
//           >
//             <span className="frank text-[12px] sm:text-[13px] md:text-[13.4px]">
//               ETF/Trust Holdings
//             </span>
//           </a>
//         </li> */}
//         <li>
//           <a
//             href="#smr"
//             onClick={(event) => handleLinkClick(event, "#smr", "smr")}
//             className={`border border-white/45 rounded-full px-5 py-2 text-center flex items-center justify-center ${
//               activeLink === "#smr"
//                 ? "bg-lime2 text-black1 font-semibold"
//                 : "text-white/90 hover:bg-zinc-800/50"
//             } transition-all`}
//           >
//             <span className="frank text-[12px] sm:text-[13px] md:text-[13.4px]">
//               SMR
//             </span>
//           </a>
//         </li>
//         <li>
//           <a
//             href="#miscelaneous"
//             onClick={(event) =>
//               handleLinkClick(event, "#miscelaneous", "miscelaneous")
//             }
//             className={`border border-white/45 rounded-full px-5 py-2 text-center flex items-center justify-center ${
//               activeLink === "#miscelaneous"
//                 ? "bg-lime2 text-black1 font-semibold"
//                 : "text-white/90 hover:bg-zinc-800/50"
//             } transition-all`}
//           >
//             <span className="frank text-[12px] sm:text-[13px] md:text-[13.4px]">
//               Miscellaneous
//             </span>
//           </a>
//         </li>
//       </ul>
//     </div>
//   );
// };

// export default DataNavbar;

// import React, { useState } from "react";
// import * as NavigationMenuPrimitives from "@radix-ui/react-navigation-menu";

// // Utility function to combine classes
// const cx = (...classes) => classes.filter(Boolean).join(" ");

// const tabs = [
//   {
//     id: "#pricepremium",
//     label: "Price and Premiums",
//     category: "pricepremium",
//   },
//   {
//     id: "#demanddatabase",
//     label: "Demand Database",
//     category: "demanddatabase",
//   },
//   { id: "#supply", label: "Supply", category: "supply" },
//   { id: "#smr", label: "SMR", category: "smr" },
//   { id: "#miscelaneous", label: "Miscellaneous", category: "miscelaneous" },
// ];

// const DataNavbar = ({ onSelectCategory }) => {
//   const [activeTab, setActiveTab] = useState("#pricepremium");

//   const handleTabClick = (event, tabId, category) => {
//     event.preventDefault();
//     setActiveTab(tabId);
//     onSelectCategory(category);
//   };

//   return (
//     <NavigationMenuPrimitives.Root className="relative w-full mt-5">
//       <div className="px-4 md:px-20">
//         {/* Container for tabs with horizontal scroll on small screens */}
//         <NavigationMenuPrimitives.List
//           className={cx(
//             "flex items-center justify-start whitespace-nowrap",
//             "overflow-x-auto scrollbar-hide",
//             "mb-6" // Removed the bottom border from here
//           )}
//         >
//           {tabs.map((tab) => (
//             <NavigationMenuPrimitives.Item key={tab.id} className="flex">
//               <NavigationMenuPrimitives.Link
//                 active={activeTab === tab.id}
//                 onSelect={(event) =>
//                   handleTabClick(event, tab.id, tab.category)
//                 }
//                 className={cx(
//                   "group relative flex shrink-0 select-none items-center justify-center",
//                   "px-4 py-3 cursor-pointer frank text-sm md:text-base font-medium",
//                   // Active state: underline only under the active tab
//                   activeTab === tab.id
//                     ? "border-b-2 border-lime2 text-lime2" // Active tab with lime underline
//                     : "border-transparent text-white/50", // Inactive tabs have faded text
//                   // Transition for hover and focus states
//                   "hover:text-white/90"
//                 )}
//               >
//                 <span className="whitespace-nowrap">{tab.label}</span>
//               </NavigationMenuPrimitives.Link>
//             </NavigationMenuPrimitives.Item>
//           ))}
//         </NavigationMenuPrimitives.List>
//       </div>
//     </NavigationMenuPrimitives.Root>
//   );
// };

// export default DataNavbar;

import React, { useState } from "react";
import * as NavigationMenuPrimitives from "@radix-ui/react-navigation-menu";

// Utility function to combine classes
const cx = (...classes) => classes.filter(Boolean).join(" ");

const tabs = [
  {
    id: "#pricepremium",
    label: "Price and Premiums",
    category: "pricepremium",
  },
  {
    id: "#demanddatabase",
    label: "Demand Database",
    category: "demanddatabase",
  },
  { id: "#supply", label: "Supply", category: "supply" },
  { id: "#smr", label: "SMR", category: "smr" },
  { id: "#miscellaneous", label: "Miscellaneous", category: "miscellaneous" },
];

const DataNavbar = ({ onSelectCategory }) => {
  const [activeTab, setActiveTab] = useState("#pricepremium");

  const handleTabClick = (event, tabId, category) => {
    event.preventDefault();
    setActiveTab(tabId);
    onSelectCategory(category);
  };

  return (
    <NavigationMenuPrimitives.Root className="relative w-full mt-5">
      <div className="px-4 md:px-20">
        <NavigationMenuPrimitives.List
          className={cx(
            "flex items-center justify-start whitespace-nowrap",
            "overflow-x-auto scrollbar-hide",
            "mb-6"
          )}
        >
          {tabs.map((tab) => (
            <NavigationMenuPrimitives.Item key={tab.id} className="flex">
              <NavigationMenuPrimitives.Link
                active={activeTab === tab.id}
                onSelect={(event) =>
                  handleTabClick(event, tab.id, tab.category)
                }
                className={cx(
                  "group relative flex shrink-0 select-none items-center justify-center",
                  "px-4 py-3 cursor-pointer frank text-xs md:text-sm font-medium",
                  activeTab === tab.id
                    ? "text-lime2 shadow-underline" // Active tab with lime underline effect
                    : "border-transparent text-white/50", // Inactive tabs have faded text
                  "hover:text-white/90"
                )}
              >
                <span className="whitespace-nowrap">{tab.label}</span>
              </NavigationMenuPrimitives.Link>
            </NavigationMenuPrimitives.Item>
          ))}
        </NavigationMenuPrimitives.List>
      </div>
    </NavigationMenuPrimitives.Root>
  );
};

export default DataNavbar;
