import React from "react";
import {
  FaRegNewspaper,
  FaDollarSign,
  FaCalendarAlt,
  FaGlobe,
} from "react-icons/fa"; // Importing icons

const UraniumCategoriesSidebar = ({ onCategoryClick }) => {
  const categories = [
    { name: "Latest News", hashtag: "#latestnews", icon: <FaRegNewspaper /> },
    { name: "Uranium Price", hashtag: "#uraniumprice", icon: <FaDollarSign /> },
    {
      name: "Uranium Industry Events",
      hashtag: "#uraniumindustryevents",
      icon: <FaCalendarAlt />,
    },
    {
      name: "Geopolitical News",
      hashtag: "#geopoliticalnews",
      icon: <FaGlobe />,
    },
  ];

  return (
    <aside className="w-62 h-full border-l border-gray-200 p-3 hidden xl:block lg:order-3 shadow-sm">
      <h3 className="text-lg font-bold mb-4 text-black1/90">Categories</h3>
      <div className="space-y-2">
        {categories.map((category) => (
          <button
            key={category.hashtag}
            onClick={() => onCategoryClick(category.hashtag.slice(1))}
            className="w-full flex items-center px-2 py-1 text-left text-green2 rounded-md bg-green/5 hover:bg-green/20
                     font-medium transition-colors duration-200"
          >
            <span className="mr-2 text-lg">{category.icon}</span>
            {category.name}
          </button>
        ))}
      </div>
    </aside>
  );
};

export default UraniumCategoriesSidebar;
