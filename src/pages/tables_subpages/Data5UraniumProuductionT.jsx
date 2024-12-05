import React from "react";
import Navbar from "../../components/Navbar";
import Data5SupplyUraniumProduction from "../../components/Data5SupplyUraniumProduction";
import Footer from "../../components/Footer";

const Data5UraniumProduction = () => {
  return (
    <div>
      <Navbar />
      <div className=" py-12 px-2 md:px-16">
        <Data5SupplyUraniumProduction showFullTable={true} />
      </div>
      <Footer />
    </div>
  );
};

export default Data5UraniumProduction;
