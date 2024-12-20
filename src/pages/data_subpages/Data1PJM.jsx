import { useContext } from "react";
import DataBreadcrumb from "../../components/DataBreadcrumb";
import Loader from "../../components/Loader";
import { DataContext } from "../../context/DataContext";
import Data1BullMarket from "../../components/Data1BullMarket";
import Data1PJM2Resource from "../../components/Data1PJM2Resource";
import UraniumLiveSpotPrice from "../../components/UraniumLiveSpotPrice";

const Data1PJM = () => {
  const { pjmData, loading, error } = useContext(DataContext); // Changed homeData to data

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  return (
    <>
      <DataBreadcrumb link={"/pjm"} title={"⁠Clearing Price vs U308"} />
      <UraniumLiveSpotPrice />
      <div className="py-10 px-4 md:px-20 md:pb-28 md:pt-7 grid gap-y-8">
        {/* Detail */}
        <div className=" space-y-6 md:px-20">
          <h1 className="text-2xl font-bold text-green mb-5">
            ⁠Clearing Price vs U308
          </h1>

          <p className="text-lightgray font-normal">
            This chart compares the clearing price of uranium with the spot
            price of U3O8, offering insights into market trends and pricing
            dynamics. The clearing price reflects the contracted rates for
            uranium transactions, often differing from spot prices due to
            long-term agreements and market conditions.
          </p>
        </div>
        {/* Chart */}
        <div className="py-16 mt=5 md:px-20">
          <Data1PJM2Resource
            data={pjmData}
            fontSize={13}
            legend={true}
            height={380}
          />
        </div>
      </div>
    </>
  );
};

export default Data1PJM;
