import { useState } from "react";

// Accordion Item Component
const AccordionItemRight = ({ title, content }) => {
  // State to track whether the accordion is open
  const [isOpen, setIsOpen] = useState(false);

  // Function to handle click event
  const toggleAccordion = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="w-full bg-transparent border-b border-date/20 transition-all duration-200 px-1 pb-[25px] py-2 mt-4">
      {/* Accordion Header */}
      <div
        className="accordion cursor-pointer flex justify-between items-center text-black1/90 hover:text-green2 transition-all duration-200"
        onClick={toggleAccordion}
      >
        <h2 className="text-[18px] inter font-medium">{title}</h2>
        {/* SVG icon (rotates based on isOpen state) */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className={`h-5 w-6 transform transition-transform duration-200 text-lightgray hover:text-green2 ${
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
        className={`content mt-4 text-lightgray text-[16px] ${
          isOpen ? "" : "hidden"
        }`}
      >
        <p>{content}</p>
      </div>
    </div>
  );
};

// AccordionRight Component to map over glossary terms
const AccordionRight = ({ glossaryData }) => {
  // Get glossary terms from API data
  const glossaryTerms = glossaryData.glossary_terms || [];

  // Calculate the second half of the array length
  const halfLength = Math.ceil(glossaryTerms.length / 2);
  const secondHalfTerms = glossaryTerms.slice(halfLength);

  return (
    <div className="accordion-container">
      {secondHalfTerms.map((termData, index) => (
        <AccordionItemRight
          key={index}
          title={termData.term}
          content={termData.definition}
        />
      ))}
    </div>
  );
};

export default AccordionRight;
