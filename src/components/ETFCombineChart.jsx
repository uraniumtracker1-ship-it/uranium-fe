import React, { useState } from 'react';
import Chart from 'react-apexcharts';

const ETFCombineChart = ({ data }) => {
  const [chartOptions, setChartOptions] = useState({
    chart: {
      background: '#', // Dark background
      toolbar: {
        show: false
      },
      zoom: {
        enabled: false
      }
    },
    colors: ['#00E396', '#0090FF', '#FEB019', '#FF4560'], // Color for each ETF
    theme: {
      mode: 'dark' // Dark theme
    },
    stroke: {
      curve: 'smooth'
    },
    xaxis: {
      type: 'datetime',
      labels: {
        style: {
          colors: '#fff' // White label text for dark theme
        }
      }
    },
    yaxis: {
      labels: {
        style: {
          colors: '#fff' // White label text for dark theme
        }
      }
    },
    tooltip: {
      theme: 'dark'
    },
    legend: {
      labels: {
        colors: '#fff'
      }
    },
    
  });

  // Map data to create series for each ETF
  const chartSeries = [
    {
      name: 'URA',
      data: data[0].three_year_returns.URA.map(item => ({
        x: new Date(item.date).getTime(),
        y: item.return
      }))
    },
    {
      name: 'URNJ',
      data: data[0].three_year_returns.URNJ.map(item => ({
        x: new Date(item.date).getTime(),
        y: item.return
      }))
    },
    {
      name: 'URNM',
      data: data[0].three_year_returns.URNM.map(item => ({
        x: new Date(item.date).getTime(),
        y: item.return
      }))
    },
    {
      name: 'HURA.TO',
      data: data[0].three_year_returns['HURA.TO'].map(item => ({
        x: new Date(item.date).getTime(),
        y: item.return
      }))
    }
  ];

  return (
    <div className='border border-[#373535] rounded-lg shadow-md p-5 px-7'>
      <Chart 
        options={chartOptions} 
        series={chartSeries} 
        type="line" 
        height={350} 
      />
    </div>
  );
}

export default ETFCombineChart;
