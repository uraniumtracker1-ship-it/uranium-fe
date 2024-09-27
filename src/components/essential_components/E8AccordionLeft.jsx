import { useState } from "react";

// Accordion Item Component
const AccordionItemLeft = ({ title, content }) => {
  // State to track whether the accordion is open
  const [isOpen, setIsOpen] = useState(false);
  // console.log(glossaryData);
  // Function to handle click event
  const toggleAccordion = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="w-full bg-transparent border-b border-white/10 transition-all duration-200 px-1 pb-[25px] py-2 mt-4">
      {/* Accordion Header */}
      <div
        className="accordion cursor-pointer flex justify-between items-center text-white hover:text-lime2 transition-all duration-200"
        onClick={toggleAccordion}
      >
        <h2 className="text-[18px] inter font-medium">{title}</h2>
        {/* SVG icon (rotates based on isOpen state) */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className={`h-5 w-6 transform transition-transform duration-200 text-white/50 hover:text-white/90 ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>

      {/* Accordion Content (hidden/shown based on isOpen state) */}
      <div
        className={`content mt-4 text-white/40 text-[16px] font-light ${
          isOpen ? "" : "hidden"
        }`}
      >
        <p>{content}</p>
      </div>
    </div>
  );
};

// Accordion Component to map over glossary terms
const AccordionLeft = ({ glossaryData }) => {
  // Calculate half of the array length
  const halfLength = Math.ceil(glossaryData.length / 2);

  return (
    <div className="accordion-container">
      {glossaryData.slice(0, halfLength).map((termData, index) => (
        <AccordionItemLeft
          key={index}
          title={termData.title}
          content={termData.content}
        />
      ))}
    </div>
  );
};

export default AccordionLeft;
