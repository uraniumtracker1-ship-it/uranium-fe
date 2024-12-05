import React from "react";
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

const Data2ReactorOperable = ({ data }) => {
  return (
    <div className="mt- w-full">
      {/* Charts */}

      <div className="py-3 mt-5 grid grid-cols-1 sm:grid-cols-1 gap-6 sm:gap-20">
        {/* <a href="/reactor-grid-connections">
          <Data2ReactorMostRecentGridConnection data={data} />
        </a> */}

        {/* <a href="/reactor-top-generation">
          <Data2ReactorTopGeneration data={data} />
        </a> */}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <a href="/reactor-country-voltage">
            <Data2ReactorCountryVoltageData data={data} />
          </a>
          <a href="/reactor-under-construction">
            <Data2ReactorUnderConstruction />
          </a>
          <a href="/reactor-global-nuclear-generation">
            <Data2ReactorGlobalNuclearGeneration />
          </a>
        </div>

        {/* <Data2ReactorMostRecentGridConnection data={data} /> */}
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
        {/* <Data2ReactorTopLoadFactor /> */}
        {/* <Data2ReactorTopGeneration data={data} /> */}
        {/* <Data2ReactorTopLifetimeGeneration /> */}
      </div>
    </div>
  );
};

export default Data2ReactorOperable;
