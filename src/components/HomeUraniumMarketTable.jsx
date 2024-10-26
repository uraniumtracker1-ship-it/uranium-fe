import React from "react";
import { LimitedU3O8Table } from "./Data1UraniumMarketsTable";
import { Link } from "react-router-dom";

const HomeUraniumMarketTable = () => {
  return (
    <div className="md:px-20 px-6 py-16">
      <h2 className="flex items-center text-[1rem] md:text-[1.4rem] font-medium text-white capitalize mb-6 lg:mb-12">
        <i className="ri-menu-4-fill text-lime1 text-xl mr-2"></i>
        Uranium Market
      </h2>

      <Link to="/data">
      <LimitedU3O8Table />
      </Link>
    </div>
  );
};

export default HomeUraniumMarketTable;
