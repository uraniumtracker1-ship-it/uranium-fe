import React, { useState } from "react";
import Chart from "react-apexcharts";
import { PiSolarPanelFill } from "react-icons/pi";
import { PiNuclearPlantLight } from "react-icons/pi";
import { MdOutlineWindPower } from "react-icons/md";
import { PiSpinnerBallDuotone } from "react-icons/pi";
import { RiLeafLine } from "react-icons/ri";
import { LiaFlaskSolid } from "react-icons/lia";
import { RiOilLine } from "react-icons/ri";
import { GiCoalPile } from "react-icons/gi";

const mortalityData = [
  { icon: <PiSolarPanelFill />, source: "Solar", rate: 0.02 },
  { icon: <PiNuclearPlantLight />, source: "Nuclear", rate: 0.03 },
  { icon: <MdOutlineWindPower />, source: "Wind", rate: 0.04 },
  { icon: <PiSpinnerBallDuotone />, source: "Hydro", rate: 1.3 },
  { icon: <RiLeafLine />, source: "Natural Gas", rate: 2.8 },
  { icon: <LiaFlaskSolid />, source: "Biomass", rate: 4.6 },
  { icon: <RiOilLine />, source: "Oil", rate: 18.4 },
  { icon: <GiCoalPile />, source: "Coal", rate: 24.6 },
];

const Data3DrivingForcesSafe = () => {
  const [chartData] = useState({
    series: [
      {
        name: "Activity",
        data: [125, 50, 25, 12, 8, 6, 5, 4], // Corresponding to "activity" values
      },
    ],
    options: {
      chart: {
        type: "line",
        background: "#", // Dark theme background
        toolbar: {
          show: false,
        },
        zoom: {
          enabled: false,
        },
      },
      stroke: {
        curve: "smooth", // Smooth curve for wave-like effect
      },
      xaxis: {
        categories: [0, 5, 10, 15, 20, 25, 30, 40], // Corresponding to "years"
        title: {
          text: "Years Ex-Reactor",
          style: {
            color: "#494949a1", // White title text for dark theme
            fontSize: 10,
            fontWeight: 200,
          },
        },
        labels: {
          style: {
            colors: "#494949a1", // White X-axis ticks for dark theme
          },
        },
      },
      yaxis: {
        title: {
          text: "Activity",
          style: {
            color: "#494949a1", // White Y-axis title for dark theme
            fontSize: 10,
            fontWeight: 200,
          },
        },
        labels: {
          style: {
            colors: "#494949a1", // White Y-axis ticks for dark theme
          },
        },
      },
      dataLabels: {
        enabled: false, // Disable data labels for a cleaner look
      },
      grid: {
        borderColor: "#3333333e", // Dark grid lines for subtle contrast
      },
      colors: ["#1DA77C"], // Keep the same color for the line
      legend: {
        labels: {
          colors: "#494949a1", // White legend text for dark theme
        },
      },
      title: {
        // text: "Post Reactor Radiation Levels (years)",
        align: "left",
        style: {
          fontSize: "16px",
          color: "#494949a1", // White title for dark theme
        },
      },
      tooltip: {
        theme: "light", // Dark theme for tooltips
      },
    },
  });

  return (
    <div className=" border border-date/20 rounded-lg  p-5 mt-10">
      <h1 className="font-bold text-black1/90 text-lg lg:text-xl mt-4">
        3. Safety
      </h1>
      <ul className="text-lightgray text-[14px] mt-1 list-disc pl-4">
        <li>
          Uranium is responsible for the lowest mortality rate per terawatt hour
          (TWh) of energy produced
        </li>
        <li>
          Post-reactor radioactivity shows significant reductions after just 10
          years
        </li>
      </ul>
      <p className="mt-1 font-normal text-date text-sm">
        source:{" "}
        <a
          target="_blank"
          className="text-date hover:text-green transition-all duration-200"
          href="https://ourworldindata.org/nuclear-energy"
        >
          ourworldindata.org/nuclear-energy
        </a>
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
        {/* Mortality Rate Table */}
        <div className="bg-green/10 border border-date/10 h-fit rounded-md  p-8 mt-10 w-full">
          <h2 className="font-bold text-black1/90 text-md mb-4">
            Mortality Rate per TWh of Energy Produced
          </h2>
          <table className="min-w-full table-auto">
            <thead>
              <tr>
                <th className="px-4 py-2 text-date text-[13px] border-b border-date/10 text-left"></th>
                <th className="px-4 py-2 text-date text-[13px] border-b border-date/10 text-left">
                  Energy Source
                </th>
                <th className="px-4 py-2 text-date text-[13px] border-b border-date/10 text-left">
                  Mortality Rate (per TWh)
                </th>
              </tr>
            </thead>
            <tbody>
              {mortalityData.map((item, index) => (
                <tr key={index}>
                  <td className="border-b border-date/10 font-normal text-[15px] px-8 py-[6px] text-date">
                    {item.icon}
                  </td>
                  <td className="border-b border-date/10 font-normal text-[13px] px-4 py-[6px] text-date">
                    {item.source}
                  </td>
                  <td className="border-b border-date/10 font-normal text-[13px] px-4 py-[6px] text-date">
                    {item.rate}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Post Reactor Radiation Levels Chart */}
        <div className="bg-green/10 rounded-lg border border-date/10 p-6 mt-10 w-full">
          <h2 className="font-bold text-black1/90 text-md mb-4">
            Post Reactor Radiation Levels (years)
          </h2>
          <div className="py-1 px-5 w-full mx-auto">
            <Chart
              options={chartData.options}
              series={chartData.series}
              type="line"
              height={290}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Data3DrivingForcesSafe;
