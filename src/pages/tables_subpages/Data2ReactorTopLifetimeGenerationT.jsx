import React, { useEffect, useState } from "react";
import Breadcrumb from "./Breadcrumb";
import Footer from "../../components/Footer";
import Data2ReactorTopLifetimeGeneration from "../../components/Data2ReactorTopLifetimeGeneration";
import SEO from "../../components/SEO";

const Data2ReactorTopLifetimeGenerationT = () => {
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
        title="Top Lifetime Reactor Generation | Most Productive Nuclear Reactors"
        description="Discover the top lifetime nuclear reactor generators, highlighting major contributors to global electricity production, including reactors from Germany and the United States."
        keywords="Top lifetime reactors, High-output nuclear plants, Nuclear power generation, Historic reactor performance, Global energy leaders, Pressurized Water Reactor, Boiling Water Reactor"
        path="/table/top-lifetime-generation"
      />

      <Breadcrumb
        link="/table/top-lifetime-generation"
        tabName="Reactors"
        tabhref="/data#reactor"
        title="Top Lifetime Reactor Generation"
      />
      <div className="py-32 mt-5 px-2 md:px-16">
        <div className="">
          <div className="mb-10">
            <h1 className="text-2xl font-bold text-green mb-5">
              Top Lifetime Reactor Generation
            </h1>

            <p className="text-lightgray font-normal">
              The table highlights the top lifetime reactor generators,
              showcasing significant contributions to global energy production.
              These reactors, primarily located in Germany and the United
              States, represent advanced Pressurized Water Reactor (PWR) and
              Boiling Water Reactor (BWR) technologies. Their consistent and
              long-term operations have played a vital role in meeting energy
              demands while demonstrating the reliability of nuclear power.
              German reactors, including Grohnde, Isar 2, and Emsland, dominate
              the list, reflecting the country’s historic leadership in nuclear
              energy. The United States also features prominently with reactors
              like Peach Bottom 2, Peach Bottom 3, and Grand Gulf 1,
              highlighting its strong nuclear infrastructure. Collectively,
              these reactors underscore the importance of nuclear energy in
              sustainable power generation worldwide.
            </p>
          </div>
        </div>
        <Data2ReactorTopLifetimeGeneration data={data} showFullTable={true} />
      </div>
      <Footer />
    </div>
  );
};

export default Data2ReactorTopLifetimeGenerationT;
