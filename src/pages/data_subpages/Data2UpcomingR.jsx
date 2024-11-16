import { useState, useEffect } from "react";
import DataBreadcrumb from "../../components/DataBreadcrumb";
import Loader from "../../components/Loader";
import Data2ReactorNuclear from "../../components/Data2ReactorNuclear";

const Data2UpcomingR = () => {
  const [reactorNuclearData, setReactorNuclearData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://web-production-d96b.up.railway.app/reactor/nuclear/"
        );
        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }
        const data = await response.json();
        setReactorNuclearData(data);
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
      <DataBreadcrumb link={"/upcoming-reactor"} title={"Upcoming Reactor"} />

      <div className="py-16 px-1 md:px-20 md:pb-28 md:pt-7 grid gap-y-8">
        {/* chart */}
        <div className="mt-[3.9rem]">
          <Data2ReactorNuclear data={reactorNuclearData} />
        </div>

        {/* detail */}
        <div className="mt-10">
          <h1 className="text-2xl font-bold text-green mb-5">
            Upcoming Reactor
          </h1>

          <p className="text-lightgray font-normal">
            This chart represents the gross megawatt electrical (MWe) capacity
            of various nuclear reactors. Displayed as a smooth wave-like area
            chart, it visually captures the capacity of each reactor in an
            elegant, minimalistic design. The use of a gradient fill creates a
            soft, flowing effect, emphasizing changes in capacity across the
            reactors. The dark theme enhances readability, with clean,
            unobtrusive grid lines and light-colored text for labels. The chart
            provides a clear comparison of the gross MWe values, making it easy
            to identify the reactors with the highest and lowest capacities
            while maintaining a modern and streamlined aesthetic.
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

export default Data2UpcomingR;
