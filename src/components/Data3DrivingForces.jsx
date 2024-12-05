import React from "react";
import Data3DrivingForcesClean from "./Data3DrivingForcesClean";
import Data3DrivingForcesSafe from "./Data3DrivingForcesSafe";
import Data3DrivingForcesNuclearUses from "./Data3DrivingForcesNuclearUses";
import Data2ODFNationsCommitting from "./Data2ODFNationsCommitting";

const Data3DrivingForces = ({ nationsCommittingData }) => {
  return (
    <div className="bg-white  rounded-sm w-full -mb-24">
      {" "}
      {/* Make div full width */}
      {/* <h1 className="flex frank items-center text-[1rem] md:text-[1.1rem] font-bold text-black1/80 capitaliz">
        Driving Forces Behind Uranium{" "}
      </h1> */}
      <div className="flex flex-col flex-wrap mt-5 md:mt-0">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <a href="/uranium-trend-drivers-clean-energy">
            <Data3DrivingForcesClean />
          </a>

          <Data3DrivingForcesNuclearUses />
        </div>

        <div className="-mt-3">
          <Data2ODFNationsCommitting data={nationsCommittingData} />
        </div>
        <Data3DrivingForcesSafe />
      </div>
    </div>
  );
};

export default Data3DrivingForces;
