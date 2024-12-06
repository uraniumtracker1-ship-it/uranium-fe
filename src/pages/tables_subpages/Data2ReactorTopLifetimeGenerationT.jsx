import React from "react";
import Breadcrumb from "./Breadcrumb";
import Footer from "../../components/Footer";
import Data2ReactorTopLifetimeGeneration from "../../components/Data2ReactorTopLifetimeGeneration";

const Data2ReactorTopLifetimeGenerationT = () => {
  return (
    <div>
      <Breadcrumb
        link="/table/top-lifetime-generation"
        tabName="Demand Database"
        tabhref="/data#demanddatabase"
        title="Top Lifetime Reactor Generation"
      />
      <div className="py-32 mt-5 px-2 md:px-16">
        <Data2ReactorTopLifetimeGeneration showFullTable={true} />
      </div>
      <Footer />
    </div>
  );
};

export default Data2ReactorTopLifetimeGenerationT;
