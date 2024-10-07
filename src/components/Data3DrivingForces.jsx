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
      <h1 className="font-bold frank text-white text-start text-[16px] md:text-[25px] mt-3 py-1 w-fit">
        Driving Forces Behind Uranium{" "}
      </h1>
      <div className="flex flex-col flex-wrap -mt-4">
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
