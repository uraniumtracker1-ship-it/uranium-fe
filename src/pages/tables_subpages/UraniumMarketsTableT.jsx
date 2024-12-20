import React from "react";
import Breadcrumb from "./Breadcrumb";
import Footer from "../../components/Footer";
import { FullUraniumMarketsTable } from "../../components/Data1UraniumMarketsTable";

const UraniumMarketsTableT = () => {
  return (
    <div>
      <Breadcrumb
        link="/table/uranium-market-table"
        tabName="Price and Premiums"
        tabhref="/data#pricepremium"
        title="Uranium Markets Table"
      />

      <div className="py-10  px-2 md:px-16">
        <FullUraniumMarketsTable />
      </div>
      <Footer />
    </div>
  );
};

export default UraniumMarketsTableT;
