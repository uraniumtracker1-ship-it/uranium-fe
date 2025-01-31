// import React from "react";

// const DashboardStocksScreenerTableFilters = ({
//   label,
//   options,
//   selectedValue,
//   onChange,
// }) => {
//   return (
//     <div className="relative flex flex-col items-start">
//       <label
//         htmlFor={label}
//         className="absolute top-[-8px] left-[8px] px-1 bg-white text-green text-[0.7rem] rounded-lg"
//       >
//         {label}
//       </label>
//       <select
//         id={label}
//         value={selectedValue}
//         onChange={(e) => onChange(e.target.value)}
//         className="p-2 bg-white text-black1 rounded border border-date/10 focus:outline-none text-[10px] mt-1"
//       >
//         {options.map((option, index) => (
//           <option key={index} value={option.value}>
//             {option.label}
//           </option>
//         ))}
//       </select>
//     </div>
//   );
// };

// export default DashboardStocksScreenerTableFilters;

import React, { useState } from "react";
import { FaChevronDown } from "react-icons/fa"; // Use an icon library for the arrow

const DashboardStocksScreenerTableFilters = ({
  label,
  options,
  selectedValue,
  onChange,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleOptionClick = (value) => {
    onChange(value);
    setIsOpen(false);
  };

  return (
    <div className="relative inline-block text-left">
      {/* Label as button */}
      <button
        className="flex items-center px-4 py-[15px] text-left text-[11px] font-semibold uppercase tracking-wider"
        onClick={toggleDropdown}
      >
        {label}
        <FaChevronDown className="ml-2 text-xs" />
      </button>

      {/* Dropdown options */}
      {isOpen && (
        <div className="absolute left-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
          <ul className="py-1">
            {options.map((option, index) => (
              <li
                key={index}
                className={`cursor-pointer px-4 py-2 text-sm text-lightgray hover:bg-gray-100 ${
                  selectedValue === option.value ? "font-bold" : ""
                }`}
                onClick={() => handleOptionClick(option.value)}
              >
                {option.label}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default DashboardStocksScreenerTableFilters;
