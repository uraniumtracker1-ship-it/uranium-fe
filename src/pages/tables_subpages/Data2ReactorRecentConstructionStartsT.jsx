import React, { useEffect, useState } from "react";
// import Navbar from "../../components/Navbar";
import Breadcrumb from "./Breadcrumb";
import Footer from "../../components/Footer";
import Data2ReactorMostRecentConstructionStarts from "../../components/Data2ReactorMostRecentConstructionStarts";
import SEO from "../../components/SEO";

const Data2ReactorRecentConstructionStartsT = () => {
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
    return <div></div>;
  }

  if (!data) {
    return <div>No Data Available</div>;
  }

  return (
    <div>
      <SEO
        title="Recent Nuclear Construction Starts | Global Reactor Expansion"
        description="Explore the latest nuclear power plant construction starts as of December 2024, highlighting global efforts to expand nuclear energy capacity and meet rising electricity demands."
        keywords="Nuclear construction starts, New reactor projects, Global nuclear expansion, Nuclear energy capacity, Power plant development, Future nuclear reactors"
        path="/table/recent-construction-starts"
      />

      <Breadcrumb
        link="/table/recent-construction-starts"
        tabName="Reactors"
        tabhref="/data#reactor"
        title="Recent Construction Starts"
      />
      <div className="py-32 mt-5 px-2 md:px-16">
        <div className="">
          <div className="mb-10">
            <h1 className="text-2xl font-bold text-green mb-5">
              Recent Construction Starts
            </h1>

            <p className="text-lightgray font-normal">
              As of December 2024, several countries have initiated construction
              on new nuclear power plants, reflecting a global commitment to
              expanding nuclear energy capacity.
            </p>
          </div>
        </div>
        <div className="">
          <Data2ReactorMostRecentConstructionStarts
            data={data}
            showFullTable={true}
          />
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Data2ReactorRecentConstructionStartsT;
