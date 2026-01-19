"use client";

import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";

// Register required Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
  Legend
);

interface RevenueChartProps {
  data: any;
  status: {
    setting?: {
      theme?: string;
      lang?: string;
    };
  };
}

export default function RevenueChart({ data, status }: RevenueChartProps) {
  return (
    <div
      className={`p-4 ${
        status.setting?.theme === "light" ? "bg-white" : "bg-gray-300"
      } rounded shadow`}
    >
      <p className="font-bold mb-2">
        {status.setting?.lang === "en" ? "Monthly Revenue" : "ወርሃዊ ገቢ"}
      </p>
      <Line data={data} />
    </div>
  );
}
