import { useState, useEffect } from "react";
import DataBreadcrumb from "../../components/DataBreadcrumb";
import Loader from "../../components/Loader";
import Data2ReactorCountryVoltageData from "../../components/Data2ReactorCountryVoltageData";
import UraniumLiveSpotPrice from "../../components/UraniumLiveSpotPrice";
import SEO from "../../components/SEO";
const Data2CountryVoltage = () => {
  const [reactorOperableData, setReactorOperableData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://web-production-d96b.up.railway.app/reactor/operable/"
        );
        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }
        const data = await response.json();
        setReactorOperableData(data);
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
        title="Reactor Net Capacity | Global Nuclear Power Output & Trends"
        description="Explore global reactor net capacity data, detailing nuclear power output and its role in energy markets. Analyze capacity trends and their impact on uranium demand."
        keywords="Reactor net capacity, Nuclear power output, Global energy capacity, Uranium demand, Nuclear energy trends, Reactor performance data, Power generation insights"
        path="/reactor-country-voltage"
      />
      <DataBreadcrumb
        link={"/reactor-country-voltage"}
        title={"⁠Reactor Net Capacity"}
      />

      <UraniumLiveSpotPrice />

      <div className="py-10 px-1 md:px-20 md:pb-28 md:pt-7 grid gap-y-8">
        {/* detail */}
        <div className="md:px-20">
          <h1 className="text-2xl font-bold text-green mb-5">
            ⁠Reactor Net Capacity
          </h1>

          <p className="text-lightgray font-normal">
            <p className="text-lightgray font-normal">
              This table showcases the uranium market forward curve, detailing
              expected prices at future intervals based on current market
              conditions.
            </p>
          </p>
        </div>
        {/* chart */}
        <div className="mt-5 md:px-20">
          <Data2ReactorCountryVoltageData
            data={reactorOperableData}
            fontSize={13}
            legend={true}
            height={380}
          />
        </div>
      </div>
    </>
  );
};

export default Data2CountryVoltage;
