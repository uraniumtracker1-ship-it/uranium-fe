import { useContext } from "react";
import DataBreadcrumb from "../../components/DataBreadcrumb";
import Loader from "../../components/Loader";
import { DataContext } from "../../context/DataContext";
import Data1BullMarket from "../../components/Data1BullMarket";

const Data1BM = () => {
  const { bullMarketData, loading, error } = useContext(DataContext);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  return (
    <>
      <DataBreadcrumb
        link={"/bull-market"}
        title={"New Uranium Bull Market is Underway, Potentially with Room to Run"}
      />

      <div className="py-16 px-4 md:px-20 md:pb-28 md:pt-7 grid gap-y-8">
        {/* Chart */}
        <div className="mt-[4.1rem] md:mt-[3.9rem]">
          <Data1BullMarket data={bullMarketData} />
        </div>

        {/* Detail */}
        <div className="mt-10 space-y-6">
          <h1 className="text-2xl font-bold text-lime2 mb-5">
            New Uranium Bull Market is Underway, Potentially with Room to Run
          </h1>

          <p className="text-white/60 font-light text-base md:text-lg">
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
            amet.
          </p>

          <p className="text-white/60 font-light text-base md:text-lg">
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

export default Data1BM;
