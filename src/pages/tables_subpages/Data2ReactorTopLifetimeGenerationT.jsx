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
        <div className="">
          <div className="mb-10">
            <h1 className="text-2xl font-bold text-green mb-5">
              Top Lifetime Reactor Generation
            </h1>

            <p className="text-lightgray font-normal">
              The table highlights the top lifetime reactor generators,
              showcasing significant contributions to global energy production.
              These reactors, primarily located in Germany and the United
              States, represent advanced Pressurized Water Reactor (PWR) and
              Boiling Water Reactor (BWR) technologies. Their consistent and
              long-term operations have played a vital role in meeting energy
              demands while demonstrating the reliability of nuclear power.
              German reactors, including Grohnde, Isar 2, and Emsland, dominate
              the list, reflecting the country’s historic leadership in nuclear
              energy. The United States also features prominently with reactors
              like Peach Bottom 2, Peach Bottom 3, and Grand Gulf 1,
              highlighting its strong nuclear infrastructure. Collectively,
              these reactors underscore the importance of nuclear energy in
              sustainable power generation worldwide.
            </p>
          </div>
        </div>
        <Data2ReactorTopLifetimeGeneration showFullTable={true} />
      </div>
      <Footer />
    </div>
  );
};

export default Data2ReactorTopLifetimeGenerationT;
