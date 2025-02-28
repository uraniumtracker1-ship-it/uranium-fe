import React, { useEffect, useState } from "react";
import Breadcrumb from "./Breadcrumb";
import Footer from "../../components/Footer";
import Data2ReactorTopLoadFactor from "../../components/Data2ReactorTopLoadFactor";
import SEO from "../../components/SEO";

const Data2ReactorTopLoadFactorT = () => {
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
        title="Top Load Factor Reactors | Most Efficient Nuclear Plants"
        description="Discover the world's top-performing nuclear reactors with the highest load factors, a key indicator of operational efficiency and reliability in electricity generation."
        keywords="Top nuclear reactors, Load factor efficiency, Nuclear power performance, Reliable nuclear plants, Highest load factor reactors, Nuclear electricity generation"
        path="/table/top-load-factor"
      />

      <Breadcrumb
        link="/table/top-load-factor"
        tabName="Reactors"
        tabhref="/data#reactor"
        title="⁠Top Load Factor Reactor"
      />
      <div className="py-32 mt-5 px-2 md:px-16">
        <div className="">
          <div className="mb-10">
            <h1 className="text-2xl font-bold text-green mb-5">
              Top Load Factor Reactors
            </h1>

            <p className="text-lightgray font-normal">
              This chart highlights the top-performing nuclear reactors
              worldwide, showcasing those with the highest load factors, a key
              measure of operational efficiency and reliability in electricity
              generation.
            </p>
          </div>
        </div>
        <div className="">
          <Data2ReactorTopLoadFactor data={data} showFullTable={true} />
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Data2ReactorTopLoadFactorT;
