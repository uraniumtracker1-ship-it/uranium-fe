import React from "react";
import Breadcrumb from "./Breadcrumb";
import Data5SupplyNuclearGenerationCountry from "../../components/Data5SupplyNuclearGenerationCountry";
import Footer from "../../components/Footer";

const Data3NuclearGenByCountryT = () => {
  return (
    <div>
      <Breadcrumb
        link="/table/nuclear-gen-country"
        tabName="Supply"
        tabhref="/data#supply"
        title="Nuclear Generation By Country"
      />
      <div className="py-16 mt-5 px-2 md:px-20">
        <Data5SupplyNuclearGenerationCountry showFullTable={true} />
      </div>
      <Footer />
    </div>
  );
};

export default Data3NuclearGenByCountryT;
