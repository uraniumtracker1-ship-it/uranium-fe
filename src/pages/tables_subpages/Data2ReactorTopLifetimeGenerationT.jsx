import React from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Data2ReactorTopLifetimeGeneration from "../../components/Data2ReactorTopLifetimeGeneration";

const Data2ReactorTopLifetimeGenerationT = () => {
  return (
    <div>
      <Navbar />
      <div className="py-32 mt-5 px-2 md:px-16">
        <Data2ReactorTopLifetimeGeneration showFullTable={true} />
      </div>
      <Footer />
    </div>
  )
}

export default Data2ReactorTopLifetimeGenerationT
