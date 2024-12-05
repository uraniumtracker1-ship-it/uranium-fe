import React from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { FullUraniumMarketsTable } from "../../components/Data1UraniumMarketsTable";

const UraniumMarketsTableT = () => {
  return (
    <div>
      
      <Navbar />
      <div className="py-10 mt-5 px-2 md:px-16">
        <FullUraniumMarketsTable />
      </div>
      <Footer />
    </div>
  )
}

export default UraniumMarketsTableT
