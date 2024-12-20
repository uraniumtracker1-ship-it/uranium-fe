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
        <div className="">
          <div className="mb-10">
            <h1 className="text-2xl font-bold text-green mb-5">
              Top Load Factor Reactors
            </h1>

            <p className="text-lightgray font-normal">
              This chart highlights the top-performing nuclear reactors
              worldwide, showcasing those with the highest load factors, a key
              measure of operational efficiency and reliability in electricity
              generation.
            </p>
          </div>
        </div>
        <div className="">
          <Data2ReactorTopLoadFactor showFullTable={true} />
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Data2ReactorTopLoadFactorT;
