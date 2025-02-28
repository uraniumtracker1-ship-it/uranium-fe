import React, { useEffect, useState } from "react";
import Breadcrumb from "./Breadcrumb";
import Footer from "../../components/Footer";
import Data2ReactorTopGeneration from "../../components/Data2ReactorTopGeneration";
import SEO from "../../components/SEO";

const Data2ReactorTopGenerationT = () => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://web-production-d96b.up.railway.app/api/reactor-database/"
        );
        const result = await response.json();

        // Validate if data is null, empty, or undefined
        if (result && Object.keys(result).length > 0) {
          setData(result);
        } else {
          setData(null);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
        setData(null);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!data) {
    return <div>No Data Available</div>;
  }
  return (
    <div>
      <SEO
        title="Top Reactor Generation | Leading Nuclear Power Producers"
        description="Explore the top nuclear reactors by generation, showcasing their major contributions to global electricity production through consistent and efficient operation."
        keywords="Top reactor generation, Leading nuclear power plants, High-output reactors, Nuclear electricity production, Efficient nuclear reactors, Global energy generation"
        path="/table/top-reactor-generation"
      />

      <Breadcrumb
        link="/table/top-reactor-generation"
        tabName="Reactors"
        tabhref="/data#reactor"
        title="Top Reactor Generation"
      />
      <div className="py-32 mt-5 px-2 md:px-16">
        <div className="">
          <div className="mb-10">
            <h1 className="text-2xl font-bold text-green mb-5">
              Top Reactor Generation
            </h1>

            <p className="text-lightgray font-normal">
              This chart showcases the top nuclear reactors by generation,
              highlighting their significant contributions to global electricity
              production through consistent and efficient operation.
            </p>
          </div>
        </div>
        <div className="">
          <Data2ReactorTopGeneration data={data} showFullTable={true} />
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Data2ReactorTopGenerationT;
