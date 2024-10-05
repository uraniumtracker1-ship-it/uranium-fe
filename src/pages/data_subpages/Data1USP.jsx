import React from "react";
import DataBreadcrumb from "../../components/DataBreadcrumb";

const Data1USP = () => {
  return (
    <>
      <DataBreadcrumb link={"/uranium-spot-price"} title={"Uranium Spot Price"} />
      <div className='"py-16 px-1 md:px-20 md:pb-28 md:pt-7 grid gap-y-8'></div>
    </>
  );
};

export default Data1USP;
