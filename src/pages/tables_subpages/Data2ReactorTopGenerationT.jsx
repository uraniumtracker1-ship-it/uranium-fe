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
        <div className="">
          <div className="mb-10">
            <h1 className="text-2xl font-bold text-green mb-5">
              Top Reactor Generation
            </h1>

            <p className="text-lightgray font-normal">
              This chart showcases the top nuclear reactors by generation,
              highlighting their significant contributions to global electricity
              production through consistent and efficient operation.
            </p>
          </div>
        </div>
        <div className="">
          <Data2ReactorTopGeneration showFullTable={true} />
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Data2ReactorTopGenerationT;
