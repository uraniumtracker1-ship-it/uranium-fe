import React from "react";
import Navbar from "../../components/Navbar";
import Data5SupplyNuclearGenerationCountry from "../../components/Data5SupplyNuclearGenerationCountry";
import Footer from "../../components/Footer";

const Data3NuclearGenByCountryT = () => {
  return (
    <div>
      <Navbar />
      <div className="py-16 mt-5 px-2">
        <Data5SupplyNuclearGenerationCountry showFullTable={true} />
      </div>
      <Footer />
    </div>
  );
};

export default Data3NuclearGenByCountryT;
