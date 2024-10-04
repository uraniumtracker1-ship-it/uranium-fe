import React from "react";
import Data3DrivingForcesClean from "./Data3DrivingForcesClean";
import Data3DrivingForcesSafe from "./Data3DrivingForcesSafe";
import Data3DrivingForcesNuclearUses from "./Data3DrivingForcesNuclearUses";
import Data2ODFNationsCommitting from "./Data2ODFNationsCommitting";

const Data3DrivingForces = ({ nationsCommittingData }) => {
  return (
    <div className="bg-black1  rounded-sm w-full">
      {" "}
      {/* Make div full width */}
      <h1 className="font-bold text-black1 text-start text-xl mt-3 bg-gradient-to-r from-lime2 via-lime2/80 to-transparent py-1 pl-4 pr-14 w-fit">
        Driving Forces Behind Uranium{" "}
      </h1>
      <div className="flex flex-col flex-wrap">
        <Data3DrivingForcesClean />
        <div className="-mt-3">
          <Data2ODFNationsCommitting data={nationsCommittingData} />
        </div>
        <Data3DrivingForcesSafe />
        <Data3DrivingForcesNuclearUses />
      </div>
    </div>
  );
};

export default Data3DrivingForces;
