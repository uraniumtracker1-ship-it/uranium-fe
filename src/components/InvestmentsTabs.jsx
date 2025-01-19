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

// const InvestmentTabs = React.forwardRef(
//   ({ activeTab, setActiveTab, tabs, className, ...props }, ref) => {
//     return (
//       <NavigationMenuPrimitives.Root
//         ref={ref}
//         className="relative w-full mt-4"
//         {...props}
//       >
//         <NavigationMenuPrimitives.List
//           className={cx(
//             "flex items-center justify-start whitespace-nowrap",
//             "overflow-x-auto scrollbar-hide",
//             "mb-10 rounded-md ",
//             className
//           )}
//         >
//           {tabs.map((tab) => (
//             <NavigationMenuPrimitives.Item key={tab.id} className="flex">
//               <NavigationMenuPrimitives.Link
//                 active={activeTab === tab.id}
//                 onSelect={(event) => {
//                   event.preventDefault();
//                   setActiveTab(tab.id);
//                 }}
//                 className={cx(
//                   "group relative flex shrink-0 select-none items-center justify-center",
//                   "px-4 py-3 cursor-pointer",
//                   "frank text-xs md:text-sm font-semibold", // Adjusted font size
//                   activeTab === tab.id
//                     ? "text-green border-b-2 border-green"
//                     : "text-lightgray",
//                   "hover:text-green"
//                 )}
//               >
//                 {getSubtree(
//                   { asChild: false, children: tab.label },
//                   (children) => (
//                     <span className="whitespace-nowrap">{children}</span>
//                   )
//                 )}
//               </NavigationMenuPrimitives.Link>
//             </NavigationMenuPrimitives.Item>
//           ))}
//         </NavigationMenuPrimitives.List>
//       </NavigationMenuPrimitives.Root>
//     );
//   }
// );

// InvestmentTabs.displayName = "InvestmentTabs";

// export default InvestmentTabs;

//.......................................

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

const InvestmentTabs = React.forwardRef(
  ({ activeTab, setActiveTab, tabs, className, ...props }, ref) => {
    return (
      <NavigationMenuPrimitives.Root
        ref={ref}
        className="relative w-full mt-4"
        {...props}
      >
        <NavigationMenuPrimitives.List
          className={cx(
            "flex items-center justify-start whitespace-nowrap",
            "overflow-x-auto",
            "mb-10 rounded-md",
            "scrollbar-none", 
            "[-ms-overflow-style:none]",
            "[scrollbar-width:none]", 
            "[&::-webkit-scrollbar]:hidden",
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
                  "frank text-[0.9rem] md:text-sm font-semibold",
                  activeTab === tab.id
                    ? "text-green border-b-2 border-green"
                    : "text-lightgray",
                  "hover:text-green"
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