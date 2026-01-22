import { useState, useEffect } from "react";
import Data2ReactorMostRecentGridConnection from "./Data2ReactorMostRecentGridConnection";
import Data2ReactorCountryVoltageData from "./Data2ReactorCountryVoltageData";
import Data2ReactorTopGeneration from "./Data2ReactorTopGeneration";
import Data2ReactorUnderConstruction from "./Data2ReactorUnderConstruction";
import Data2ReactorGlobalNuclearGeneration from "./Data2ReactorGlobalNuclearGeneration";
import Data2ReactorMostRecentConstructionStarts from "./Data2ReactorMostRecentConstructionStarts";
import Data2ReactorTopLoadFactor from "./Data2ReactorTopLoadFactor";
import Data2ReactorTopLifetimeGeneration from "./Data2ReactorTopLifetimeGeneration";
import ScrollToTopLink from "./ScrollToTopLink";
import { REACTOR_DATABASE } from "../api/uraniumAPI";

const Data2ReactorOperable = () => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(REACTOR_DATABASE);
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

  return (
    <div className="mt- w-full">
      {/* Charts */}
      <div className="py-3 mt-5 grid grid-cols-1 sm:grid-cols-1 gap-6 sm:gap-20">
        <div className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-8 lg:gap-10">
          <a href="/reactor-country-voltage">
            <Data2ReactorCountryVoltageData
              fontSize={9}
              desc="This table showcases the uranium market forward curve, detailing
          expected prices at future intervals based on..."
            />
          </a>
          <a href="/reactor-under-construction">
            <Data2ReactorUnderConstruction
              fontSize={9}
              desc="This chart highlights nuclear reactors currently under construction
        around the world, offering a glimpse into the..."
            />
          </a>
          <a href="/reactor-global-nuclear-generation">
            <Data2ReactorGlobalNuclearGeneration
              fontSize={9}
              desc="This chart presents the total global nuclear energy generation over
        time, showcasing the contribution of nuclear power to..."
            />
          </a>
        </div>

        {/* API-dependent components */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-10 gap-y-12">
            <div>Loading...</div>
          </div>
        ) : !data ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-10 gap-y-12">
            <div>No API Data Available for Tables</div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-10 gap-y-12">
            <ScrollToTopLink to="/table/recent-grid-connections">
              <Data2ReactorMostRecentGridConnection
                desc="This table highlights recently connected nuclear reactors to the grid,
            marking significant milestones in global..."
                data={data}
                showFullTable={false}
                visibleRows={3}
              />
            </ScrollToTopLink>
            <ScrollToTopLink to="/table/recent-construction-starts">
              <Data2ReactorMostRecentConstructionStarts
                desc="As of December 2024, several countries have initiated construction on
            new nuclear power plants, reflecting..."
                data={data}
                showFullTable={false}
                visibleRows={3}
              />
            </ScrollToTopLink>
            <ScrollToTopLink to="/table/top-load-factor">
              <Data2ReactorTopLoadFactor
                desc="This chart highlights the top-performing nuclear reactors worldwide,
            showcasing those with the highest load..."
                data={data}
                showFullTable={false}
                visibleRows={3}
              />
            </ScrollToTopLink>
            <ScrollToTopLink to="/table/top-reactor-generation">
              <Data2ReactorTopGeneration
                desc="This chart showcases the top nuclear reactors by generation,
            highlighting their significant contributions..."
                data={data}
                showFullTable={false}
                visibleRows={3}
              />
            </ScrollToTopLink>
            <ScrollToTopLink to="/table/top-lifetime-generation">
              <Data2ReactorTopLifetimeGeneration
                desc="The table highlights the top lifetime reactor generators, showcasing
            significant contributions to global energy production..."
                data={data}
                showFullTable={false}
                visibleRows={3}
              />
            </ScrollToTopLink>
          </div>
        )}
      </div>
    </div>
  );
};

export default Data2ReactorOperable;
