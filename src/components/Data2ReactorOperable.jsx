import React, { useState, useEffect } from "react";
import Data2ReactorMostRecentGridConnection from "./Data2ReactorMostRecentGridConnection";
import Data2ReactorCountryVoltageData from "./Data2ReactorCountryVoltageData";
import Data2ReactorTopGeneration from "./Data2ReactorTopGeneration";
import Data2ReactorUnderConstruction from "./Data2ReactorUnderConstruction";
import Data2ReactorGlobalNuclearGeneration from "./Data2ReactorGlobalNuclearGeneration";
import Data2ReactorMostRecentConstructionStarts from "./Data2ReactorMostRecentConstructionStarts";
import Data2ReactorTopLoadFactor from "./Data2ReactorTopLoadFactor";
import Data2ReactorTopLifetimeGeneration from "./Data2ReactorTopLifetimeGeneration";
import { Link } from "react-router-dom";
import ScrollToTopLink from "./ScrollToTopLink";

const Data2ReactorOperable = () => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://web-production-d96b.up.railway.app/reactor/operable/"
        ); // Replace with your API endpoint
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
    <div className="mt- w-full">
      {/* Charts */}
      <div className="py-3 mt-5 grid grid-cols-1 sm:grid-cols-1 gap-6 sm:gap-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <a href="/reactor-country-voltage">
            <Data2ReactorCountryVoltageData data={data} fontSize={9} />
          </a>
          <a href="/reactor-under-construction">
            <Data2ReactorUnderConstruction fontSize={9} />
          </a>
          <a href="/reactor-global-nuclear-generation">
            <Data2ReactorGlobalNuclearGeneration fontSize={9} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 gap-y-10">
          <ScrollToTopLink to="/table/recent-grid-connections">
            <Data2ReactorMostRecentGridConnection
              showFullTable={false}
              visibleRows={3}
            />
          </ScrollToTopLink>
          <ScrollToTopLink to="/table/recent-construction-starts">
            <Data2ReactorMostRecentConstructionStarts
              showFullTable={false}
              visibleRows={3}
            />
          </ScrollToTopLink>
          <ScrollToTopLink to="/table/top-load-factor">
            <Data2ReactorTopLoadFactor showFullTable={false} visibleRows={3} />
          </ScrollToTopLink>
          <ScrollToTopLink to="/table/top-reactor-generation">
            <Data2ReactorTopGeneration
              data={data}
              showFullTable={false}
              visibleRows={3}
            />
          </ScrollToTopLink>
          <ScrollToTopLink to="/table/top-lifetime-generation">
            <Data2ReactorTopLifetimeGeneration
              showFullTable={false}
              visibleRows={3}
            />
          </ScrollToTopLink>
        </div>
      </div>
    </div>
  );
};

export default Data2ReactorOperable;
