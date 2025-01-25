import React from "react";

const InsiderTransactionsNav = () => {
  const scrollToTable = (tableId) => {
    const element = document.getElementById(tableId);
    if (element) {
      const offset = 100; // Adjust this value based on your header height
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="flex flex-wrap gap-2 mb-8 justify-center sm:gap-4">
      <button
        onClick={() => scrollToTable("us-transactions")}
        className="px-4 py-2 text-sm bg-green/40 text-black1/90  rounded-full hover:bg-green/20 transition-colors sm:px-6 sm:py-2 "
      >
        US Transactions
      </button>

      <button
        onClick={() => scrollToTable("canada-transactions")}
        className="px-4 py-2 text-sm bg-green/40 text-black1/90 rounded-full hover:bg-green/20 transition-colors sm:px-6 sm:py-2 "
      >
        Canada Transactions
      </button>

      <button
        onClick={() => scrollToTable("aus-transactions")}
        className="px-4 py-2 text-sm bg-green/40 text-black1/90 rounded-full hover:bg-green/20 transition-colors sm:px-6 sm:py-2 "
      >
        Australia Transactions
      </button>
    </div>
  );
};

export default InsiderTransactionsNav;
