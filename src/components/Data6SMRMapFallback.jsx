import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Data6SMRMapFallback = () => {
  const [reactorData, setReactorData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showTableau, setShowTableau] = useState(true);

  useEffect(() => {
    // Fetch reactor worldwide data as fallback
    const fetchReactorData = async () => {
      try {
        const response = await axios.get('/api/reactor-worldwide/');
        setReactorData(response.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to load reactor data');
        setLoading(false);
      }
    };

    fetchReactorData();

    // Set a timeout to show fallback if Tableau doesn't load
    const tableauTimeout = setTimeout(() => {
      setShowTableau(false);
    }, 10000); // 10 seconds timeout

    return () => clearTimeout(tableauTimeout);
  }, []);

  const adjustVizSize = () => {
    const divElement = document.getElementById("viz1729787797944");
    if (!divElement) return;
    
    const vizElement = divElement.getElementsByTagName("object")[0];
    if (!vizElement) return;

    const width = divElement.offsetWidth;

    if (width > 800) {
      vizElement.style.width = "100%";
      vizElement.style.maxWidth = "1800px";
      vizElement.style.height = `${width * 0.75}px`;
      vizElement.style.maxHeight = "877px";
    } else if (width > 500) {
      vizElement.style.width = "100%";
      vizElement.style.maxWidth = "1800px";
      vizElement.style.height = `${width * 0.75}px`;
      vizElement.style.maxHeight = "877px";
    } else {
      vizElement.style.width = "100%";
      vizElement.style.height = "827px";
    }
  };

  useEffect(() => {
    if (!showTableau) return;

    const divElement = document.getElementById("viz1729787797944");
    if (!divElement) return;

    const vizElement = divElement.getElementsByTagName("object")[0];
    if (!vizElement) return;

    // Initial adjustment
    adjustVizSize();

    // Add the Tableau script
    const scriptElement = document.createElement("script");
    scriptElement.src = "https://public.tableau.com/javascripts/api/viz_v1.js";
    scriptElement.onerror = () => {
      console.log("Tableau failed to load, showing fallback");
      setShowTableau(false);
    };
    
    if (vizElement.parentNode) {
      vizElement.parentNode.insertBefore(scriptElement, vizElement);
    }

    // Adjust on window resize for responsiveness
    window.addEventListener("resize", adjustVizSize);

    // Clean up event listener on component unmount
    return () => {
      window.removeEventListener("resize", adjustVizSize);
    };
  }, [showTableau]);

  // Fallback component when Tableau fails
  const FallbackTable = () => {
    if (loading) {
      return (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green"></div>
        </div>
      );
    }

    if (error || !reactorData || reactorData.length === 0) {
      return (
        <div className="text-center p-8">
          <p className="text-lightgray">Unable to load reactor data at this time.</p>
        </div>
      );
    }

    const data = reactorData[0];
    const reactors = data.reactors || [];

    // Group reactors by country
    const reactorsByCountry = reactors.reduce((acc, reactor) => {
      const country = reactor['&nbsp'] || 'Unknown';
      if (!acc[country]) {
        acc[country] = [];
      }
      acc[country].push(reactor);
      return acc;
    }, {});

    return (
      <div className="bg-white rounded-lg border border-date/20 p-6">
        <h3 className="text-lg font-semibold text-black1/90 mb-4">
          Nuclear Reactors Under Construction Worldwide
        </h3>
        <p className="text-sm text-lightgray mb-6">
          Interactive map temporarily unavailable. Showing tabular data below.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-96 overflow-y-auto">
          {Object.entries(reactorsByCountry).map(([country, countryReactors]) => (
            <div key={country} className="border border-date/10 rounded-lg p-4">
              <h4 className="font-semibold text-black1/80 mb-2 text-sm">
                {country}
              </h4>
              <div className="space-y-2">
                {countryReactors.slice(0, 3).map((reactor, index) => (
                  <div key={index} className="text-xs">
                    <div className="font-medium text-black1/70">
                      {reactor.reactor}
                    </div>
                    <div className="text-lightgray">
                      {reactor.model} • {reactor.gross_mwe} MWe
                    </div>
                    <div className="text-green text-xs">
                      Expected: {reactor['start †']}
                    </div>
                  </div>
                ))}
                {countryReactors.length > 3 && (
                  <div className="text-xs text-lightgray">
                    +{countryReactors.length - 3} more reactors
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-4 text-xs text-lightgray">
          Total reactors under construction: {reactors.length}
        </div>
      </div>
    );
  };

  return (
    <div>
      {showTableau ? (
        <div
          className="tableauPlaceholder"
          id="viz1729787797944"
          style={{ position: "relative" }}
        >
          <noscript>
            <a href="#">
              <img
                alt="Dashboard 2"
                src="https://public.tableau.com/static/images/59/59Q4PP5YQ/1_rss.png"
                style={{ border: "none" }}
              />
            </a>
          </noscript>
          <object className="tableauViz" style={{ display: "none" }}>
            <param name="host_url" value="https%3A%2F%2Fpublic.tableau.com%2F" />
            <param name="embed_code_version" value="3" />
            <param
              name="path"
              value="views/SmallModularReactorSMRGlobalMap/Dashboard2?:language=en-US&:embed=true&:sid=&:redirect=auth"
            />
            <param name="toolbar" value="yes" />
            <param
              name="static_image"
              value="https://public.tableau.com/static/images/59/59Q4PP5YQ/1.png"
            />
            <param name="animate_transition" value="yes" />
            <param name="display_static_image" value="yes" />
            <param name="display_spinner" value="yes" />
            <param name="display_overlay" value="yes" />
            <param name="display_count" value="yes" />
            <param name="language" value="en-US" />
          </object>
        </div>
      ) : (
        <FallbackTable />
      )}
    </div>
  );
};

export default Data6SMRMapFallback;