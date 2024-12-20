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
            Nuclear power generation has seen remarkable growth across various
            regions since the 1970s. Initially dominated by West & Central
            Europe and North America, nuclear energy steadily expanded into East
            Europe, Russia, and Asia. By the late 20th century, significant
            contributions emerged from South America, reflecting a global shift
            toward nuclear as a reliable energy source. While growth rates
            varied, regions like Asia showcased consistent increases, driven by
            technological advancements and rising energy demands. This trend
            underscores the importance of nuclear energy in meeting global
            electricity needs sustainably.
          </p>
        </div>

        {/* chart  */}
        <div className="mt-10 ">
          <Data2NuclearElectricity fontSize={13} legend={true} height={450} />
        </div>
      </div>
    </>
  );
};

export default Data2NElectricity;
