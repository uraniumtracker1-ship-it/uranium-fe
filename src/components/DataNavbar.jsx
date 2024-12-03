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
  { id: "#country", label: "Country Results", category: "country" },
  { id: "#smr", label: "SMR", category: "smr" },
  {
    id: "#miscelaneous",
    label: "Uranium Trend Drivers ",
    category: "miscelaneous",
  },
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
                  "px-4 py-3 cursor-pointer frank text-xs md:text-sm font-semibold",
                  activeTab === tab.id
                    ? "text-green border-b-2 border-[#1c7d50b0]"
                    : "text-lightgray",
                  "hover:text-green"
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
