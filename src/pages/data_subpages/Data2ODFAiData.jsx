import { useState, useEffect } from "react";
import DataBreadcrumb from "../../components/DataBreadcrumb";
import Loader from "../../components/Loader";
import Data2ODFAiChart1 from "../../components/Data2ODFAiChart1";
import Data2ODFAiDataArticleData from "./Data2ODFAiDataArticleData";
import UraniumLiveSpotPrice from "../../components/UraniumLiveSpotPrice";
const Data2ODFAiData = () => {
  const [aiDataCenterData, setAiDataCenterData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAiDataCenterData = async () => {
      try {
        const response = await fetch(
          "https://web-production-d96b.up.railway.app/other-demand/ai-data-center/"
        );
        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }
        const data = await response.json();
        setAiDataCenterData(data);
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchAiDataCenterData();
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
        link={"/ai-data-center"}
        title={"AI and Data Center Demand"}
      />
      <UraniumLiveSpotPrice />

      <div className=" px-1 md:px-20 md:pb-10">
        {/* detail */}
        {/* <div className="mt-10">
          <h1 className="text-2xl font-bold text-green mb-5">
            AI and Data Center Demand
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
        </div> */}
      </div>

      <Data2ODFAiDataArticleData />

      {/* chart */}
      <div className="mt-14 px-4 md:px-20 py-16">
        <Data2ODFAiChart1
          data={aiDataCenterData}
          fontSize={13}
          legend={true}
          height={350}
        />
      </div>
    </>
  );
};

export default Data2ODFAiData;
