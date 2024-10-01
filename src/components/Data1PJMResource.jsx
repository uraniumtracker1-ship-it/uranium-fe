import React, { useEffect } from "react";
import { Chart } from "chart.js/auto";

const Data1PJMResource = ({ data }) => {
  useEffect(() => {
    const ctx = document.getElementById("pjmResourceChart").getContext("2d");

    new Chart(ctx, {
      type: "bar",
      data: {
        labels: data.metrics[0].data.map((item) => item.year),
        datasets: [
          {
            label: data.metrics[0].name,
            data: data.metrics[0].data.map((item) => item.value),
            backgroundColor: "rgba(75, 192, 192, 0.6)",
            borderColor: "rgba(75, 192, 192, 1)",
            borderWidth: 1,
            yAxisID: "y1",
          },
          {
            label: data.metrics[1].name,
            data: data.metrics[1].data.map((item) => item.value),
            type: "line",
            borderColor: "rgba(255, 99, 132, 1)",
            backgroundColor: "rgba(255, 99, 132, 0.2)",
            yAxisID: "y2",
          },
        ],
      },
      options: {
        scales: {
          y1: {
            type: "linear",
            position: "left",
            title: {
              display: true,
              text: data.metrics[0].unit,
              color: "#4bc0c0",
            },
          },
          y2: {
            type: "linear",
            position: "right",
            title: {
              display: true,
              text: data.metrics[1].unit,
              color: "#ff6384",
            },
          },
        },
        responsive: true,
        maintainAspectRatio: false, // Allow chart to fill the container
        plugins: {
          legend: {
            display: true,
            position: "top",
          },
        },
      },
    });
  }, [data]);

  return (
    <div>
      <div className="bg-black1  rounded-sm">
        {/* Chart */}
        <div
          className="py-3 mt-2"
          style={{ position: "relative", width: "100%", height: "320px" }}
        >
          <canvas
            id="pjmResourceChart"
            style={{ width: "100%", height: "100%" }}
          ></canvas>
        </div>

        <h1 className="font-bold text-white text-xl">{data.graphTitle}</h1>
        <p className="font-medium text-white/35 lato mt-2 text-[14px]">
          {data.dataSource}
        </p>

        {/* Additional Note */}
        {/* <p className="font-light text-white/35 lato mt-2 text-[12px]">
          {data.note}
        </p> */}
      </div>
    </div>
  );
};

export default Data1PJMResource;
