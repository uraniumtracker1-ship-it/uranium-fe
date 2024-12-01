import { useState, useEffect } from "react";
import DataBreadcrumb from "../../components/DataBreadcrumb";
import Loader from "../../components/Loader";
import Data2ODFElectricityDemand from "../../components/Data2ODFElectricityDemand";
import UraniumLiveSpotPrice from "../../components/UraniumLiveSpotPrice";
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
      <DataBreadcrumb
        link={"/projected-electricity-demand"}
        title={"Projected Electricity Demand Growth Through 2050"}
      />

      <UraniumLiveSpotPrice />

      <div className="py-10 px-1 md:px-20 md:pb-28 md:pt-7 grid gap-y-8">
        {/* chart */}
        <div className="">
          <Data2ODFElectricityDemand data={electricityDemandData} />
        </div>

        {/* detail */}
        <div className="mt-10">
          <h1 className="text-2xl font-bold text-green mb-5">
            Projected Electricity Demand Growth Through 2050
          </h1>

          <p className="text-lightgray font-normal">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nisi
            aspernatur, et, est magnam nemo animi debitis voluptatum consequatur
            exercitationem, atque provident accusantium saepe cum? Adipisci
            veritatis explicabo odit earum itaque? Lorem ipsum dolor sit, amet
            consectetur adipisicing elit. Exercitationem consectetur aperiam
            quam sunt odio culpa quos error accusantium facere quidem dolores
            beatae ea tenetur est tempora, ipsum facilis eos molestiae? Lorem
            ipsum dolor sit amet consectetur adipisicing elit. Doloribus
            consequatur dolor excepturi non deserunt. Impedit debitis, harum
            quia asperiores non pariatur expedita rerum soluta ipsam voluptatem
            exercitationem voluptate, vel accusantium? Lorem ipsum dolor sit
            amet
          </p>

          <br />

          <p className="text-lightgray font-normal">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nisi
            aspernatur, et, est magnam nemo animi debitis voluptatum consequatur
            exercitationem, atque provident accusantium saepe cum? Adipisci
            veritatis explicabo odit earum itaque? Lorem ipsum dolor sit, amet
            consectetur adipisicing elit. Exercitationem consectetur aperiam
            quam sunt odio culpa quos error accusantium facere quidem dolores
            beatae ea tenetur est tempora, ipsum facilis eos molestiae? Lorem
            ipsum dolor sit amet consectetur adipisicing elit.
          </p>
        </div>
      </div>
    </>
  );
};

export default Data2ODFProjectedElectricity;
