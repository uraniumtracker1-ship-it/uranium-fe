import React from "react";
import Data3DrivingForcesClean from "./Data3DrivingForcesClean";
import Data3DrivingForcesSafe from "./Data3DrivingForcesSafe";
import Data3DrivingForcesNuclearUses from "./Data3DrivingForcesNuclearUses";
import Data2ODFNationsCommitting from "./Data2ODFNationsCommitting";

const Data3DrivingForces = ({ nationsCommittingData }) => {
  return (
    <div className="bg-black1 p-6 px-8 rounded-sm w-full">
      {" "}
      {/* Make div full width */}
      <h1 className="font-bold text-white frank">
        Driving Forces Behind Uranium{" "}
      </h1>
      <div className="flex flex-col flex-wrap">
        <Data3DrivingForcesClean />
        <Data3DrivingForcesSafe />
        <Data3DrivingForcesNuclearUses />
        <Data2ODFNationsCommitting data={nationsCommittingData} />
      </div>
    </div>
  );
};

export default Data3DrivingForces;
