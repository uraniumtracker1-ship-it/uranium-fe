import React from "react";
import Navbar from "../../components/Navbar";
import Data5SupplyUraniumProduction from "../../components/Data5SupplyUraniumProduction";
import Footer from "../../components/Footer";

const Data5UraniumProduction = () => {
  return (
    <div>
      <Navbar />
      <div className="py-32 mt-5 px-2">
        <Data5SupplyUraniumProduction showFullTable={true} />
      </div>
      <Footer />
    </div>
  );
};

export default Data5UraniumProduction;
