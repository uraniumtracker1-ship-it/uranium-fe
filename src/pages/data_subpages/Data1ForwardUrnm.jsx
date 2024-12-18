import DataBreadcrumb from "../../components/DataBreadcrumb";
import Data1ForwardUranium from "../../components/Data1ForwardUranium";
import UraniumLiveSpotPrice from "../../components/UraniumLiveSpotPrice";

const Data1ForwardUrnm = () => {
  //   const { pjmData, loading, error } = useContext(DataContext); // Changed homeData to data

  //   if (loading) {
  //     return <Loader />;
  //   }

  //   if (error) {
  //     return <div>Error: {error.message}</div>;
  //   }

  return (
    <>
      <DataBreadcrumb
        link={"/forward-uranium"}
        title={"Uranium Forward Curve"}
      />
      <UraniumLiveSpotPrice />

      <div className="py-10 px-4 md:px-20 md:pb-28 md:pt-7 grid gap-y-8">
        {/* Detail */}
        <div className=" space-y-6">
          <h1 className="text-2xl font-bold text-green mb-5">
            Uranium Forward Curve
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
            amet.
          </p>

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
        {/* Chart */}
        <div className="py-16 md:px-20">
          <Data1ForwardUranium fontSize={13} legend={true} height={360} />
        </div>
      </div>
    </>
  );
};

export default Data1ForwardUrnm;
