import { useContext } from "react";
import DataBreadcrumb from "../../components/DataBreadcrumb";
import Loader from "../../components/Loader";
import { DataContext } from "../../context/DataContext";
import Data2ReactorCountryVoltageData from "../../components/Data2ReactorCountryVoltageData";

const Data2CountryVoltage = () => {
  const { reactorOperableData, loading, error } = useContext(DataContext); // Changed homeData to data

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }
  return (
    <>
      <DataBreadcrumb
        link={"/reactor-country-voltage"}
        title={"Total Operable Reactor Net Capacity (Top 10)"}
      />

      <div className='"py-16 px-1 md:px-20 md:pb-28 md:pt-7 grid gap-y-8'>
        {/* chart  */}
        <div className="mt-[3.9rem]">
          <Data2ReactorCountryVoltageData data={reactorOperableData} />
        </div>

        {/* detail  */}
        <div className="mt-10">
          <h1 className="text-2xl font-bold text-lime2 mb-5">
            Total Operable Reactor Net Capacity (Top 10)
          </h1>

          <p className="text-white/60 font-light">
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

          <p className="text-white/60 font-light">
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

export default Data2CountryVoltage;
