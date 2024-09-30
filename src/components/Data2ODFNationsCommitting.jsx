import React from "react";
import { Pie } from "react-chartjs-2";
import { MapContainer, TileLayer, GeoJSON } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const Data2ODFNationsCommitting = ({ data }) => {
  const commitmentTypes = data.commitment_types || {
    "Net-zero Target in Law": 0,
    "Net-zero Target in Policy Document": 0,
    "Net-zero Target in Political Pledge": 0,
    "No Document Submitted": 0,
  };

  const geographicalInsights = data.geographical_insights || {
    countries_with_law_targets: [],
    countries_with_policy_targets: [],
    countries_with_political_pledges: [],
  };

  const geoJsonData = data.geojson_data || null;

  // Pie chart data
  const pieChartData = {
    labels: [
      "Net-zero Target in Law",
      "Net-zero Target in Policy Document",
      "Net-zero Target in Political Pledge",
      "No Document Submitted",
    ],
    datasets: [
      {
        data: [
          commitmentTypes["Net-zero Target in Law"] || 0,
          commitmentTypes["Net-zero Target in Policy Document"] || 0,
          commitmentTypes["Net-zero Target in Political Pledge"] || 0,
          commitmentTypes["No Document Submitted"] || 0,
        ],
        backgroundColor: ["#f9c74f", "#4361ee", "#f3722c", "#adb5bd"],
        hoverBackgroundColor: ["#f9844a", "#4cc9f0", "#f94144", "#6c757d"],
      },
    ],
  };

  const countryStyles = {
    yellow: { color: "#f9c74f", weight: 2 },
    blue: { color: "#4361ee", weight: 2 },
    orange: { color: "#f3722c", weight: 2 },
    grey: { color: "#adb5bd", weight: 1 },
  };

  const percentageCovered = data.pie_chart
    ? data.pie_chart.percentage_covered || 0
    : 0;

  return (
    <div className="bg-zinc-800/20 p-6 w-full mt-10">
      <h1 className="font-bold text-white frank">{data.title || "Title"}</h1>
      <p className="text-white/50 text-[15px] w-full sm:w-1/2 mt-2 flex items-center">
        <span className="text-5xl font-bold text-lime2 mr-2">
          {data.main_statistic.parties || 0}
        </span>{" "}
        parties, representing {data.main_statistic.countries || 0} countries and{" "}
        {data.main_statistic.percentage_of_global_emissions || 0}% of global
        greenhouse gas emissions (GHGs), have communicated a net-zero target.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2">
        {/* Pie chart */}
        <div className="py-3 mt-10 w-full flex flex-col justify-center">
          <div className="mx-auto" style={{ width: "250px", height: "250px" }}>
            <Pie
              data={pieChartData}
              options={{
                maintainAspectRatio: false,
              }}
            />
          </div>
          <p className="text-white/50 mt-4 text-center">
            {percentageCovered}% of global emissions are covered by these
            targets.
          </p>
        </div>

        {/* Leaflet World Map */}
        <div className="mt-10 w-full flex justify-center">
          <div style={{ width: "100%", height: "400px" }}>
            <MapContainer
              style={{ height: "100%", width: "100%" }}
              center={[20, 0]}
              zoom={2}
              scrollWheelZoom={false}
            >
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              {geoJsonData && (
                <GeoJSON
                  data={geoJsonData}
                  style={(feature) => {
                    const country = feature.properties.NAME;
                    let style = countryStyles.grey;

                    if (
                      geographicalInsights.countries_with_law_targets.includes(
                        country
                      )
                    ) {
                      style = countryStyles.yellow;
                    } else if (
                      geographicalInsights.countries_with_policy_targets.includes(
                        country
                      )
                    ) {
                      style = countryStyles.blue;
                    } else if (
                      geographicalInsights.countries_with_political_pledges.includes(
                        country
                      )
                    ) {
                      style = countryStyles.orange;
                    }

                    // Log country name and the applied style for debugging
                    console.log("Country:", country, "Style:", style);

                    return { color: style.color, weight: style.weight };
                  }}
                />
              )}
            </MapContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Data2ODFNationsCommitting;
