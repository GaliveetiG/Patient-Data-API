import React from "react";
import heartIcon from "../assets/HeartBPM@2x.png";
import lungsIcon from "../assets/respiratory rate@2x.png";
import temperatureIcon from "../assets/temperature@2x.png";
import { Line } from "react-chartjs-2";
import arrowIcon from "../assets/ArrowUp@2x.png";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);




const DiagnosisHistoryChart = () => {
  const diagnosisData = {
    diagnosis_history: [
      {
        month: "March",
        year: 2024,
        blood_pressure: {
          systolic: { value: 160, levels: "Higher than Average" },
          diastolic: { value: 78, levels: "Lower than Average" },
        },
        heart_rate: { value: 78, levels: "Lower than Average" },
        respiratory_rate: { value: 20, levels: "Normal" },
        temperature: { value: 98.6, levels: "Normal" },
      },
    ],
  };

  const chartData = {
    labels: ["Oct, 2023", "Nov, 2023", "Dec, 2023", "Jan, 2024", "Feb, 2024", "Mar, 2024"],
    datasets: [
      {
        label: "Systolic",
        data: [120, 110, 160,110, 155, 160],
        borderColor: "#E66FD2",
        backgroundColor: "#E66FD2",
        tension: 0.5,
      },
      {
        label: "Diastolic",
        data: [110, 62, 110, 90, 70, 79],
        borderColor: "#8C6FE6",
        backgroundColor: "#8C6FE6",
        tension: 0.5,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      x:{
        grid:{ display: false}
      },
      y: { beginAtZero: false, min: 60, max: 180 },
    },
  };

  return (
    <div className="p-3 bg-white rounded-[16px] shadow w-full mx-auto">
      <h2 className="text-xl font-semibold mb-4">Diagnosis History</h2>
      {/* chart component */}
      <div className="flex flex-row p-2 bg-[#F4F0FE] rounded-md">
        <div className="flex flex-col gap-2 w-[70%]">
          <div className="flex flex-row justify-between px-5">
            <h3 className="text-[16px] font-medium mb-2 text-[#072635]">Blood Pressure</h3>
            <select className="text-[#072635] bg-transparent border-none items-center">
              <option>Last 6 months</option>
            </select>
          </div>   
          <Line data={chartData} options={chartOptions} />
        </div>
        <div>
          <div className="flex flex-col gap-2 w-full">
            <div className="flex flex-row gap-1 items-center">
              <div className="bg-[#E66FD2] rounded-full w-3 h-3"></div>
              <p className="text-[#072635] font-semibold">Systolic:</p>
            </div>
            <p className="text-[#072635] font-semibold text-[24px]">160</p>
            <div className="flex flex-row gap-2 items-center">
              <img src={arrowIcon} alt="arrow-up" className="w-3 h-3 object-contain -mt-1"/>
              <p className="text-[#072635] font-light">Higher than Average</p>
            </div>
            <div className="w-full h-[1px] bg-gray-200"></div>
            <div className="flex flex-row gap-1 items-center">
              <div className="bg-[#8C6FE6] rounded-full w-3 h-3"></div>
              <p className="text-[#072635] font-semibold">Diastolic:</p>
            </div>
            <p className="text-[#072635] font-semibold text-[24px]">78</p>
            <div className="flex flex-row gap-2 items-center">
              <img src={arrowIcon} alt="arrow-up" className="w-3 h-3 object-contain rotate-180 mt-1"/>
              <p className="text-[#072635] font-light">Lower than Average</p>
            </div>
          </div>
        </div>
       
      </div>
      <div className="grid grid-cols-3 gap-2 mt-2">
        <div className="p-2 bg-[#E0F3FA] rounded-lg">
          <img src={lungsIcon} alt="lungs" className="object-contain w-[50px] h-[50px]"/>
        <p className="text-[#072635] font-normal text-[16px]">Respiratory Rate</p>
          <p className="text-xl font-semibold">{diagnosisData.diagnosis_history[0].respiratory_rate.value} bpm</p>
          
          <p className="text-sm text-[#072635]">Normal</p>
        </div>
        <div className="p-2 bg-[#FFE6E9] rounded-lg">
          <img src={temperatureIcon} alt="temperature" className="object-contain w-[50px] h-[50px]"/>
          <p className="text-[#072635] font-normal text-[16px]">Temperature</p>
          <p className="text-xl font-semibold">{diagnosisData.diagnosis_history[0].temperature.value}°F</p>
          <p className="text-sm text-[#072635]">Normal</p>
        </div>
        <div className="p-2 bg-[#FFE6F1] rounded-lg">
        <img src={heartIcon} alt="heart" className="object-contain w-[50px] h-[50px]"/>
        <p className="text-[#072635] font-normal text-[16px]">Heart Rate</p>
          <p className="text-xl font-semibold">{diagnosisData.diagnosis_history[0].heart_rate.value} bpm</p>
          <div className="flex flex-row gap-2 items-center text-sm text-[#072635]">
            <img src={arrowIcon} alt="arrow down" className="object-contain rotate-180 w-3 h-3 mt-1"/>
            <p>Lower than Average</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiagnosisHistoryChart;
