import React from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Data2ReactorTopLoadFactor from "../../components/Data2ReactorTopLoadFactor";


const Data2ReactorTopLoadFactorT = () => {
  return (
    <div>
      <Navbar />
      <div className="py-32 mt-5 px-2 md:px-16">
        <Data2ReactorTopLoadFactor showFullTable={true} />
      </div>
      <Footer />
    </div>
  )
}

export default Data2ReactorTopLoadFactorT
