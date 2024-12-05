import React from "react";
import Navbar from "../../components/Navbar";
import CitiBaseTable from "../../components/citiBasetable";
import Footer from "../../components/Footer";

const Data3NuclearGenByCountryT = () => {
  return (
    <div>
      <Navbar />
      <div className="py-32 mt-5 px-2 md:px-16">
        <CitiBaseTable showFullTable={true} />
      </div>
      <Footer />
    </div>
  );
};

export default Data3NuclearGenByCountryT;
