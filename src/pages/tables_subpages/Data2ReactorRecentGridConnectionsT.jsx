import React, { useEffect, useState } from "react";
// import Navbar from "../../components/Navbar";
import Breadcrumb from "./Breadcrumb";
import Data2ReactorMostRecentGridConnection from "../../components/Data2ReactorMostRecentGridConnection";
import Footer from "../../components/Footer";
import SEO from "../../components/SEO";

const Data2ReactorRecentGridConnectionsT = () => {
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
        title="Recent Grid Connections | New Nuclear Reactors & Energy Expansion"
        description="Explore recently connected nuclear reactors contributing to electricity production. Track global nuclear energy expansion, infrastructure growth, and milestones in low-carbon power generation."
        keywords="Recent nuclear grid connections, New nuclear reactors, Nuclear energy expansion, Electricity production, Low-carbon power, Nuclear infrastructure, Global reactor updates"
        path="/table/recent-grid-connections"
      />

      <Breadcrumb
        link="/table/recent-grid-connections"
        tabName="Reactors"
        tabhref="/data#reactor"
        title="Recent Grid Connections"
      />
      <div className="py-32 mt-5 px-2 md:px-16">
        <div className="">
          <div className="mb-10">
            <h1 className="text-2xl font-bold text-green mb-5">
              Recent Grid Connections
            </h1>

            <p className="text-lightgray font-normal">
              This table highlights recently connected nuclear reactors to the
              grid, marking significant milestones in global nuclear energy
              expansion. Each entry represents a reactor that has begun
              contributing to electricity production, reflecting progress in the
              adoption of nuclear power. The data underscores the ongoing
              efforts of various nations to enhance their energy infrastructure
              with reliable and low-carbon nuclear technology.
            </p>
          </div>
        </div>
        <div className="">
          <Data2ReactorMostRecentGridConnection
            data={data}
            showFullTable={true}
          />
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Data2ReactorRecentGridConnectionsT;
