"use client";

import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

// Register required Chart.js components
ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

interface TripsChartProps {
  data: any;
  status: {
    setting?: {
      theme?: string;
      lang?: string;
    };
  };
}

export default function TripsChart({ data, status }: TripsChartProps) {
  return (
    <div
      className={`p-4 ${
        status.setting?.theme === "light" ? "bg-white" : "bg-gray-300"
      } rounded shadow`}
    >
      <p className="font-bold mb-2">
        {status.setting?.lang === "en" ? "Monthly Trips" : "ወርሃዊ ጉዞ"}
      </p>
      <Bar data={data} />
    </div>
  );
}
