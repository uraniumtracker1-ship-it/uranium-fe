import React from "react";
import Data2ReactorNuclear from "./Data2ReactorNuclear";
import Data2ReactorOperable from "./Data2ReactorOperable";

const Data2Reactors = ({ reactorNuclearData, reactorOperableData }) => {
  return (
    <div className="bg-black1 p-6 px-8 rounded-sm w-full">
      {" "}
      {/* Make div full width */}
      <h1 className="font-bold text-white frank">Reactor</h1>
      <Data2ReactorNuclear data={reactorNuclearData} />
      <Data2ReactorOperable data={reactorOperableData} />
    </div>
  );
};

export default Data2Reactors;
