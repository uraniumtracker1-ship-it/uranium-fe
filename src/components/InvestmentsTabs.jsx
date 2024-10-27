// import React from "react";

// const InvestmentTabs = ({ activeTab, setActiveTab, tabs }) => {
//   return (
//     <div className="flex flex-wrap justify-start gap-3 py-8 border-white/10 items-center mb-6 rounded-md mt-24">
//       {tabs.map((tab) => (
//         <button
//           key={tab.id}
//           onClick={() => setActiveTab(tab.id)}
//           className={`border border-white/45 rounded-full px-4 py-2 text-center ${
//             activeTab === tab.id
//               ? "bg-lime2 text-black1 font-semibold"
//               : "text-white/90 hover:bg-zinc-800/50"
//           } flex items-center justify-center transition-all`}
//         >
//           <span
//             className={`${
//               activeTab === tab.id ? "text-black1 " : ""
//             } frank text-[11px] sm:text-[12px] md:text-[13px] lg:text-[13.5px]`}
//           >
//             {tab.label}
//           </span>
//         </button>
//       ))}
//     </div>
//   );
// };

// export default InvestmentTabs;

import React from "react";
import * as NavigationMenuPrimitives from "@radix-ui/react-navigation-menu";

// Utility function to combine classes (if you don't have cn/cx utility)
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

const InvestmentTabs = React.forwardRef(
  ({ activeTab, setActiveTab, tabs, className, ...props }, ref) => {
    return (
      <NavigationMenuPrimitives.Root
        ref={ref}
        className="relative w-full mt-24"
        {...props}
      >
        <NavigationMenuPrimitives.List
          className={cx(
            // Base styles
            "flex items-center justify-start whitespace-nowrap",
            "overflow-x-auto scrollbar-hide",
            "border-b border-white/10", // This gives the border at the bottom
            // Additional styles from your original component
            "mb-10 rounded-md mt-[120px]",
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
                  // Base styles
                  "group relative flex shrink-0 select-none items-center justify-center",
                  "px-4 py-3 cursor-pointer",
                  // Text styles
                  "frank text-sm md:text-base font-medium",
                  // Hover and focus states
                  "hover:bg-zinc-800/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime2/50",
                  // Border and transition

                  // Active state styling with distinct border
                  activeTab === tab.id
                    ? "border-b-2 border-lime2 text-lime2" // Set the border color for the active tab
                    : "text-white/75 hover:text-white/90"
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
    );
  }
);

InvestmentTabs.displayName = "InvestmentTabs";

export default InvestmentTabs;
