import React, { useState } from "react";
import { FaChevronDown } from "react-icons/fa";

const TableFilters = ({ label, options, selectedValue, onChange }) => {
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
      <button
        className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider"
        onClick={toggleDropdown}
      >
        {label}
        <FaChevronDown className="ml-2 text-xs" />
      </button>

      {isOpen && (
        <div className="absolute left-0 mt-1 bg-white border border-gray-300 rounded-md shadow-lg z-10 min-w-[150px]">
          <ul className="py-1 text-xs text-gray-700">
            {options.map((option, index) => (
              <li
                key={index}
                className={`cursor-pointer px-3 py-2 hover:bg-gray-100 ${
                  selectedValue === option.value
                    ? "font-medium bg-gray-100"
                    : ""
                } whitespace-nowrap overflow-hidden text-ellipsis`}
                onClick={() => handleOptionClick(option.value)}
                title={option.label}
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

export default TableFilters;
