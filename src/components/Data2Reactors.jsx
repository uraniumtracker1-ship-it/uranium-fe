import React from "react";
import Data2ReactorNuclear from "./Data2ReactorNuclear";

const Data2Reactors = ({ reactorNuclearData }) => {
  return (
    <div className="bg-black1 p-6 px-8 rounded-sm w-full">
      {" "}
      {/* Make div full width */}
      <h1 className="font-bold text-white frank">Reactor</h1>
      <Data2ReactorNuclear data={reactorNuclearData} />
    </div>
  );
};

export default Data2Reactors;
