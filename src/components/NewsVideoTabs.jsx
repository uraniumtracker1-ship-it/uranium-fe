// import React from "react";

// const NewsVideoTabs = ({ activeTab, setActiveTab, tabs }) => {
//   return (
//     <div className="flex flex-wrap justify-center sm:justify-start gap-3 pt-8 border-white/10 items-center rounded-md mt-24">
//       {tabs.map((tab) => (
//         <button
//           key={tab.id}
//           onClick={() => setActiveTab(tab.id)}
//           className={`border border-white/45 rounded-full px-5 py-2 text-center ${
//             activeTab === tab.id
//               ? "bg-lime2 text-black1 font-semibold"
//               : "text-white/90 hover:bg-zinc-800/50"
//           } flex items-center justify-center transition-all`}
//           // style={{ minWidth: "150px" }} // Fixed width for tabs
//         >
//           <span
//             className={`${
//               activeTab === tab.id ? "text-black1" : ""
//             } frank text-[12px] sm:text-[13px] md:text-[13.4px]`} // Adjust font size for small and larger screens
//           >
//             {tab.label}
//           </span>
//         </button>
//       ))}
//     </div>
//   );
// };

// export default NewsVideoTabs;
// import React from "react";
// import * as NavigationMenuPrimitives from "@radix-ui/react-navigation-menu";

// // Utility function to combine classes
// const cx = (...classes) => classes.filter(Boolean).join(" ");

// function getSubtree(options, content) {
//   const { asChild, children } = options;
//   if (!asChild)
//     return typeof content === "function" ? content(children) : content;
//   const firstChild = React.Children.only(children);
//   return React.cloneElement(firstChild, {
//     children:
//       typeof content === "function"
//         ? content(firstChild.props.children)
//         : content,
//   });
// }

// const NewsVideoTabs = React.forwardRef(
//   ({ activeTab, setActiveTab, tabs, className, heading, ...props }, ref) => {
//     return (
//       <div className="w-full mt-24">
//         {/* Heading for the tabs section */}
//         {heading && <h2 className="text-xl font-semibold mb-4">{heading}</h2>}

//         {/* Container for tabs with horizontal scroll on small screens */}
//         <NavigationMenuPrimitives.Root
//           ref={ref}
//           className="relative w-full mt-32"
//           {...props}
//         >
//           <NavigationMenuPrimitives.List
//             className={cx(
//               // Base styles for the tabs container
//               "flex items-center justify-start whitespace-nowrap",
//               "overflow-x-auto scrollbar-hide", // Enable horizontal scrolling
//               "mb-4",
//               // Removed the border from here
//               className
//             )}
//           >
//             {tabs.map((tab) => (
//               <NavigationMenuPrimitives.Item key={tab.id} className="flex">
//                 <NavigationMenuPrimitives.Link
//                   active={activeTab === tab.id}
//                   onSelect={(event) => {
//                     event.preventDefault();
//                     setActiveTab(tab.id);
//                   }}
//                   className={cx(
//                     // Base styles for each tab
//                     "group relative flex shrink-0 select-none items-center justify-center",
//                     "px-4 py-3 cursor-pointer",
//                     // Text styles
//                     "frank text-sm md:text-base font-medium",
//                     // Active state: underline only under the active tab
//                     activeTab === tab.id
//                       ? "border-b-2 border-lime2 text-lime2" // Active tab with lime underline
//                       : "text-white/50", // Inactive tabs have faded text
//                     "hover:text-white/90"
//                   )}
//                 >
//                   {getSubtree(
//                     { asChild: false, children: tab.label },
//                     (children) => (
//                       <span className="whitespace-nowrap">{children}</span>
//                     )
//                   )}
//                 </NavigationMenuPrimitives.Link>
//               </NavigationMenuPrimitives.Item>
//             ))}
//           </NavigationMenuPrimitives.List>
//         </NavigationMenuPrimitives.Root>
//       </div>
//     );
//   }
// );

// NewsVideoTabs.displayName = "NewsVideoTabs";

// export default NewsVideoTabs;

import React from "react";
import * as NavigationMenuPrimitives from "@radix-ui/react-navigation-menu";

// Utility function to combine classes
const cx = (...classes) => classes.filter(Boolean).join(" ");

function getSubtree(options, content) {
  const { asChild, children } = options;
  if (!asChild)
    return typeof content === "function" ? content(children) : content;
  const firstChild = React.Children.only(children);
  return React.cloneElement(firstChild, {
    children:
      typeof content === "function"
        ? content(firstChild.props.children)
        : content,
  });
}

const NewsVideoTabs = React.forwardRef(
  ({ activeTab, setActiveTab, tabs, className, heading, ...props }, ref) => {
    return (
      <div className="w-full mt-24">
        {/* Heading for the tabs section */}
        {heading && <h2 className="text-xl font-semibold mb-4">{heading}</h2>}

        {/* Container for tabs with horizontal scroll on small screens */}
        <NavigationMenuPrimitives.Root
          ref={ref}
          className="relative w-full mt-32"
          {...props}
        >
          <NavigationMenuPrimitives.List
            className={cx(
              "flex items-center justify-start whitespace-nowrap",
              "overflow-x-auto scrollbar-hide",
              "mb-4",
              className
            )}
          >
            {tabs.map((tab) => (
              <NavigationMenuPrimitives.Item key={tab.id} className="flex">
                <NavigationMenuPrimitives.Link
                  active={activeTab === tab.id}
                  onSelect={(event) => {
                    event.preventDefault();
                    setActiveTab(tab.id);
                  }}
                  className={cx(
                    "group relative flex shrink-0 select-none items-center justify-center",
                    "px-4 py-3 cursor-pointer",
                    // Adjusted font size and underline shadow
                    "frank text-xs md:text-sm font-medium",
                    activeTab === tab.id
                      ? "text-lime2 shadow-underline"
                      : "text-white/50",
                    "hover:text-white/90"
                  )}
                >
                  {getSubtree(
                    { asChild: false, children: tab.label },
                    (children) => (
                      <span className="whitespace-nowrap">{children}</span>
                    )
                  )}
                </NavigationMenuPrimitives.Link>
              </NavigationMenuPrimitives.Item>
            ))}
          </NavigationMenuPrimitives.List>
        </NavigationMenuPrimitives.Root>
      </div>
    );
  }
);

NewsVideoTabs.displayName = "NewsVideoTabs";

export default NewsVideoTabs;
