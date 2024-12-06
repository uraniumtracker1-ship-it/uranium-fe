import React from "react";
import Breadcrumb from "./Breadcrumb";
import CitiBaseTable from "../../components/citiBasetable";
import Footer from "../../components/Footer";

const Data3NuclearGenByCountryT = () => {
  return (
    <div>
      <Breadcrumb
        link="/table/citi-base-table"
        tabName="Supply"
        tabhref="/data#supply"
        title="Uranium Supply/Demand Model by Citibank"
      />
      <div className="py-28 px-2 md:px-16">
        <CitiBaseTable showFullTable={true} />
      </div>
      <Footer />
    </div>
  );
};

export default Data3NuclearGenByCountryT;
