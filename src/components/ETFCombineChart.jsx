import React, { useState } from 'react';
import Chart from 'react-apexcharts';

const ETFCombineChart = ({ data }) => {
  const [chartOptions, setChartOptions] = useState({
    chart: {
      type: 'area',  // Changed to 'area' chart for better visualization
      background: '#', // Dark background
      toolbar: {
        show: true,  // Allow toolbar with zoom and reset options
        tools: {
          zoom: true, // Enable zoom
          pan: true,  // Enable panning across the chart
          reset: true // Allow reset of the zoom level
        }
      },
      zoom: {
        enabled: false // Zoom enabled for better navigation in large datasets
      }
    },
    colors: ['#00E396', '#0090FF', '#FEB019', '#FF4560'], // Colors for each ETF
    theme: {
      mode: 'dark' // Dark theme
    },
    stroke: {
      curve: 'smooth',
      width: 2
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
    grid: {
      yaxis: {
        lines: {
          show: true,
          color: '#FF0000' // Change horizontal grid line color to red
        }
      },
    },
    tooltip: {
      theme: 'dark'
    },
    legend: {
      labels: {
        colors: '#fff'
      }
    },
    dataLabels: {
      enabled: false // Disable data labels for better clarity in large datasets
    }
  });

  // Create series for both three-year returns and intraday returns
  const chartSeries = [
    {
      name: 'URA - 3Y',
      data: data[0].three_year_returns.URA.map(item => ({
        x: new Date(item.date).getTime(),
        y: item.return
      }))
    },
    {
      name: 'URNJ - 3Y',
      data: data[0].three_year_returns.URNJ.map(item => ({
        x: new Date(item.date).getTime(),
        y: item.return
      }))
    },
    {
      name: 'URNM - 3Y',
      data: data[0].three_year_returns.URNM.map(item => ({
        x: new Date(item.date).getTime(),
        y: item.return
      }))
    },
    {
      name: 'HURA.TO - 3Y',
      data: data[0].three_year_returns['HURA.TO'].map(item => ({
        x: new Date(item.date).getTime(),
        y: item.return
      }))
    },
    // Intraday data
    {
      name: 'URA - Intraday',
      data: [
        {
          x: new Date(data[0].intraday_returns.URA.date).getTime(),
          y: data[0].intraday_returns.URA.return
        }
      ]
    },
    {
      name: 'URNJ - Intraday',
      data: [
        {
          x: new Date(data[0].intraday_returns.URNJ.date).getTime(),
          y: data[0].intraday_returns.URNJ.return
        }
      ]
    },
    {
      name: 'URNM - Intraday',
      data: [
        {
          x: new Date(data[0].intraday_returns.URNM.date).getTime(),
          y: data[0].intraday_returns.URNM.return
        }
      ]
    },
    {
      name: 'HURA.TO - Intraday',
      data: [
        {
          x: new Date(data[0].intraday_returns['HURA.TO'].date).getTime(),
          y: data[0].intraday_returns['HURA.TO'].return
        }
      ]
    }
  ];

  return (
    <div className='border border-[#373535] rounded-lg shadow-md p-5'>
      <Chart 
        options={chartOptions} 
        series={chartSeries} 
        type="area" // Area chart for smoother visual
        height={360} 
      />
    </div>
  );
}

export default ETFCombineChart;
