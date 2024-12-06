import React from "react";
import Breadcrumb from "./Breadcrumb";
import Data5SupplyUraniumProduction from "../../components/Data5SupplyUraniumProduction";
import Footer from "../../components/Footer";

const Data5UraniumProduction = () => {
  return (
    <div>
      <Breadcrumb
        link="/table/uranium-production"
        tabName="Supply"
        tabhref="/data#supply"
        title="Uranium Production"
      />
      <div className=" py-28 px-2 md:px-16">
        <Data5SupplyUraniumProduction showFullTable={true} />
      </div>
      <Footer />
    </div>
  );
};

export default Data5UraniumProduction;
