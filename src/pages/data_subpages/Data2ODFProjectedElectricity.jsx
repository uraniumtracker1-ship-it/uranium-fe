import { useState, useEffect } from "react";
import DataBreadcrumb from "../../components/DataBreadcrumb";
import Loader from "../../components/Loader";
import Data2ODFElectricityDemand from "../../components/Data2ODFElectricityDemand";
import UraniumLiveSpotPrice from "../../components/UraniumLiveSpotPrice";
import SEO from "../../components/SEO";
const Data2ODFProjectedElectricity = () => {
  const [electricityDemandData, setElectricityDemandData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://web-production-d96b.up.railway.app/other-demand/future-estimated-electricity/"
        );
        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }
        const data = await response.json();
        setElectricityDemandData(data);
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  return (
    <>
      <SEO
        title="Projected Electricity Demand Growth | Global Energy Consumption Trends"
        description="Explore global electricity demand growth trends, with record-breaking projections from the U.S. Energy Information Administration. Discover how nuclear power supports rising energy needs and decarbonization goals."
        keywords="Electricity demand growth, Global energy consumption, Energy market trends, Power demand forecast, Nuclear energy role, Decarbonization, Energy infrastructure"
        path="/projected-electricity-demand"
      />
      <DataBreadcrumb
        link={"/projected-electricity-demand"}
        title={"Projected Electricity Demand Growth"}
      />

      <UraniumLiveSpotPrice />

      <div className="py-10 px-1 md:px-20 lg:px-40 md:pb-28 md:pt-7 grid gap-y-8">
        {/* detail */}
        <div className="mt-0">
          <h1 className="text-2xl font-bold text-green mb-5">
            Projected Electricity Demand Growth
          </h1>

          <p className="text-lightgray font-normal">
            Global electricity demand is on the rise, with the U.S. Energy
            Information Administration (EIA) forecasting record-breaking
            consumption this year and beyond. Demand for power in 2024 is
            expected to reach an unprecedented 4.086 trillion kWh, with
            projections for 2025 climbing even higher to 4.165 trillion kWh.
            This surge in electricity consumption underscores the growing need
            for reliable energy sources, with nuclear power playing a critical
            role in meeting these demands while supporting decarbonization
            goals. The chart reflects these trends, highlighting the increasing
            pressure on energy infrastructure worldwide.
          </p>
        </div>

        {/* chart */}
        <div className="mt-14">
          <Data2ODFElectricityDemand data={electricityDemandData} />
        </div>
      </div>
    </>
  );
};

export default Data2ODFProjectedElectricity;
