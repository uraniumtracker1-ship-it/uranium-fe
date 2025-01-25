import React, { useState } from "react";
import * as NavigationMenuPrimitives from "@radix-ui/react-navigation-menu";
import { Link } from "react-router-dom";

// Utility function to combine classes
const cx = (...classes) => classes.filter(Boolean).join(" ");

// Define your tabs
const tabs = [
  { id: "pricepremium", label: "Price and Premiums", category: "pricepremium" },
  {
    id: "demanddatabase",
    label: "Demand Database",
    category: "demanddatabase",
  },
  { id: "reactor", label: "Reactors", category: "reactor" },
  { id: "supply", label: "Supply", category: "supply" },
  { id: "country", label: "Country Results", category: "country" },
  { id: "smr", label: "SMR", category: "smr" },
  {
    id: "miscelaneous",
    label: "Uranium Trend Drivers",
    category: "miscelaneous",
  },
  {
    id: "uraniumlibrary",
    label: "Uranium Library",
    category: "uraniumlibrary",
  },
];

const DataNavbar = ({ onSelectCategory }) => {
  const activeTabFromUrl =
    window.location.hash.replace("#", "") || "pricepremium";
  const [activeTab, setActiveTab] = useState(activeTabFromUrl);

  const handleTabClick = (category) => {
    setActiveTab(category);
    onSelectCategory(category);
  };

  return (
    <NavigationMenuPrimitives.Root className="relative w-full mt-5">
      <div className="px-4 md:px-20">
        <NavigationMenuPrimitives.List
          className={cx(
            "flex items-center justify-start whitespace-nowrap",
            "overflow-x-auto [&::-webkit-scrollbar]:hidden",
            "[-ms-overflow-style:none] [scrollbar-width:none]",
            "mb-6"
          )}
        >
          {tabs.map((tab) => (
            <NavigationMenuPrimitives.Item key={tab.id} className="flex">
              <Link
                to={`#${tab.id}`}
                onClick={() => handleTabClick(tab.category)}
                className={cx(
                  "group relative flex shrink-0 select-none items-center justify-center",
                  "px-4 py-3 cursor-pointer frank text-xs md:text-sm font-semibold",
                  activeTab === tab.id
                    ? "text-green border-b-2 border-green"
                    : "text-lightgray",
                  "hover:text-green"
                )}
              >
                <span className="whitespace-nowrap">{tab.label}</span>
              </Link>
            </NavigationMenuPrimitives.Item>
          ))}
        </NavigationMenuPrimitives.List>
      </div>
    </NavigationMenuPrimitives.Root>
  );
};

export default DataNavbar;