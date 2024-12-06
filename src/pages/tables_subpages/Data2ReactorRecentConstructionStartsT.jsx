import React from "react";
// import Navbar from "../../components/Navbar";
import Breadcrumb from "./Breadcrumb";
import Footer from "../../components/Footer";
import Data2ReactorMostRecentConstructionStarts from "../../components/Data2ReactorMostRecentConstructionStarts";

const Data2ReactorRecentConstructionStartsT = () => {
  return (
    <div>
      <Breadcrumb
        link="/table/recent-construction-starts"
        tabName="Demand Database"
        tabhref="/data#demanddatabase"
        title="Recent Construction Starts"
      />
      <div className="py-32 mt-5 px-2 md:px-16">
        <Data2ReactorMostRecentConstructionStarts showFullTable={true} />
      </div>
      <Footer />
    </div>
  );
};

export default Data2ReactorRecentConstructionStartsT;
