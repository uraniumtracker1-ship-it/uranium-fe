import React from "react";
import Data3DrivingForcesClean from "./Data3DrivingForcesClean";
import Data3DrivingForcesSafe from "./Data3DrivingForcesSafe";
import Data3DrivingForcesNuclearUses from "./Data3DrivingForcesNuclearUses";
import Data2ODFNationsCommitting from "./Data2ODFNationsCommitting";

const Data3DrivingForces = () => {
  return (
    <div className="bg-white  rounded-sm w-full -mb-24">
      <div className="flex flex-col flex-wrap mt-5 md:mt-0">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <a href="/uranium-trend-drivers-clean-energy">
            <Data3DrivingForcesClean />
          </a>

          <Data3DrivingForcesNuclearUses />
        </div>

        <div className="-mt-3">
          <Data2ODFNationsCommitting />
        </div>
        <Data3DrivingForcesSafe />
      </div>
    </div>
  );
};

export default Data3DrivingForces;
