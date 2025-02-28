import React from "react";
import Breadcrumb from "./Breadcrumb";
import Footer from "../../components/Footer";
import { FullUraniumMarketsTable } from "../../components/Data1UraniumMarketsTable";
import SEO from "../../components/SEO";

const UraniumMarketsTableT = () => {
  return (
    <div>
      <SEO
        title="Uranium Markets Table | Forward Curve & Price Projections"
        description="Explore the uranium market forward curve with expected future prices based on current market conditions. Get insights into uranium price trends, market sentiment, and supply-demand dynamics."
        keywords="Uranium market table, Uranium forward curve, Future uranium prices, Uranium price projections, Market trends, Supply and demand analysis"
        path="/table/uranium-market-table"
      />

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
