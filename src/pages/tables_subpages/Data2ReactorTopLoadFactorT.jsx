import React from "react";
import Breadcrumb from "./Breadcrumb";
import Footer from "../../components/Footer";
import Data2ReactorTopLoadFactor from "../../components/Data2ReactorTopLoadFactor";

const Data2ReactorTopLoadFactorT = () => {
  return (
    <div>
      <Breadcrumb
        link="/table/top-load-factor"
        tabName="Demand Database"
        tabhref="/data#demanddatabase"
        title="⁠Top Load Factor Reactor"
      />
      <div className="py-32 mt-5 px-2 md:px-16">
        <Data2ReactorTopLoadFactor showFullTable={true} />
      </div>
      <Footer />
    </div>
  );
};

export default Data2ReactorTopLoadFactorT;
