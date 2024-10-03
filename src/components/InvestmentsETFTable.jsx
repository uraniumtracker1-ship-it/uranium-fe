import React from "react";
import DataETF from "./DataETF";

const InvestmentsETFTable = () => {
  return (
    <div className="bg-zinc-800/30  mb-32 rounded-md">
      <h2 className="pt-8 pl-8 flex items-center text-[1rem] md:text-[1.4rem] frank font-medium text-white capitalize">
        ETF/Trust Holdings
      </h2>
      <DataETF />
    </div>
  );
};

export default InvestmentsETFTable;
