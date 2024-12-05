import React from "react";
import Navbar from "../../components/Navbar";
import Data2ReactorMostRecentGridConnection from "../../components/Data2ReactorMostRecentGridConnection";
import Footer from "../../components/Footer";

const Data2ReactorRecentGridConnectionsT = () => {
  return (
    <div>
      <Navbar />
      <div className="py-32 mt-5 px-2 md:px-16">
        <Data2ReactorMostRecentGridConnection showFullTable={true} />
      </div>
      <Footer />
    </div>
  );
};

export default Data2ReactorRecentGridConnectionsT;
