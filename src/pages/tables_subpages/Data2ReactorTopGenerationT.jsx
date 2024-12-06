import React from "react";
import Breadcrumb from "./Breadcrumb";
import Footer from "../../components/Footer";
import Data2ReactorTopGeneration from "../../components/Data2ReactorTopGeneration";

const Data2ReactorTopGenerationT = () => {
  return (
    <div>
      <Breadcrumb
        link="/table/top-reactor-generation"
        tabName="Demand Database"
        tabhref="/data#demanddatabase"
        title="Top Reactor Generation"
      />
      <div className="py-32 mt-5 px-2 md:px-16">
        <Data2ReactorTopGeneration showFullTable={true} />
      </div>
      <Footer />
    </div>
  );
};

export default Data2ReactorTopGenerationT;
