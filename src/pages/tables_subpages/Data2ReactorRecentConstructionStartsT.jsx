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
        <div className="">
          <div className="mb-10">
            <h1 className="text-2xl font-bold text-green mb-5">
              Recent Construction Starts
            </h1>

            <p className="text-lightgray font-normal">
              As of December 2024, several countries have initiated construction
              on new nuclear power plants, reflecting a global commitment to
              expanding nuclear energy capacity.
            </p>
          </div>
        </div>
        <div className="">
          <Data2ReactorMostRecentConstructionStarts showFullTable={true} />
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Data2ReactorRecentConstructionStartsT;
