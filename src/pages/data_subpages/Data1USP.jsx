import { useContext } from "react";
import DataBreadcrumb from "../../components/DataBreadcrumb";
import Data1UraniumSpotPrice from "../../components/Data1UraniumSpotPrice";
import Loader from "../../components/Loader";
import { DataContext } from "../../context/DataContext";

const Data1USP = () => {
  const { pricesData, loading, error } = useContext(DataContext); // Changed homeData to data

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }
  return (
    <>
      <DataBreadcrumb
        link={"/uranium-spot-price"}
        title={"Uranium Spot Price"}
      />

      <div className='"py-16 px-1 md:px-20 md:pb-28 md:pt-7 grid gap-y-8'>
        {/* chart  */}
        <div className="mt-[3.9rem]">
          <Data1UraniumSpotPrice data={pricesData} />
        </div>

        {/* detail  */}
        <div className="mt-10">
          <h1 className="text-2xl font-bold text-lime2 mb-5">
            U3O8 3-Year Spot Price Overview
          </h1>

          <p className="text-white/60 font-light">
            From March 17, 2021, to July 30, 2024, uranium spot prices have
            exhibited an overall upward trend, marked by significant volatility.
            Starting at $30 in 2021, prices increased steadily, reaching $50 by
            the end of the year, driven by increased demand, potential supply
            constraints, and renewed interest in nuclear energy. In 2022, the
            market experienced fluctuations, with prices peaking at $70 before
            ending the year at $60, reflecting a volatile trend with peaks and
            dips due to geopolitical factors impacting energy markets.
          </p>

          <br />

          <p className="text-white/60 font-light">
            In 2023, uranium prices saw a steady rise, reaching a record high of
            $105 by November 2, 2023, due to intensified demand, supply
            shortages, and new nuclear energy policies. This sharp increase was
            followed by a decline in 2024, with prices starting at $90 and
            ending at $75, reflecting market rebalancing and increased uranium
            supply. Over the three-year period, prices ranged from a low of $30
            in early 2021 to a high of $105 in late 2023, highlighting the
            impact of global energy shifts and geopolitical events on the
            uranium market.
          </p>
        </div>
      </div>
    </>
  );
};

export default Data1USP;
