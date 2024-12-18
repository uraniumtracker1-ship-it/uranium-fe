import { useContext } from "react";
import DataBreadcrumb from "../../components/DataBreadcrumb";
import Loader from "../../components/Loader";
import { DataContext } from "../../context/DataContext";
import Data2NuclearElectricity from "../../components/Data2NuclearElectricity";
import UraniumLiveSpotPrice from "../../components/UraniumLiveSpotPrice";

const Data2NElectricity = () => {
  const { loading, error } = useContext(DataContext); // Changed homeData to data

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }
  return (
    <>
      <DataBreadcrumb
        link={"/demand-nuclear-electricity"}
        title={"Nuclear Electricity Generation"}
      />
      <UraniumLiveSpotPrice />

      <div className='" px-1 md:px-20 md:pb-28 grid gap-y-8'>
       

        {/* detail  */}
        <div className="mt-5">
          <h1 className="text-2xl font-bold text-green mb-5">
            Nuclear Electricity Generation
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

         {/* chart  */}
         <div className="mt-10 ">
          <Data2NuclearElectricity fontSize={13} legend={true} height={450}/>
        </div>
      </div>
    </>
  );
};

export default Data2NElectricity;
