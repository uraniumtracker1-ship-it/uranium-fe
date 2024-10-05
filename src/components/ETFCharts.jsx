import React from "react";
import ETFChartURA from "./ETFChartURA";
import ETFChartsURNJ from "./ETFChartsURNJ";
import ETFChartsURNM from "./ETFChartsURNM";
import ETFChartsHURA from "./ETFChartsHURA";

const ETFCharts = ({ data }) => {
  // console.log("etfchartData", data);
  return (
    <div className="bg-black1 p- mt- rounded-md grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-10">
      <ETFChartURA data={data} />
      <ETFChartsURNJ data={data} />
      <ETFChartsURNM data={data} />
      <ETFChartsHURA data={data} />
    </div>
  );
};

export default ETFCharts;
