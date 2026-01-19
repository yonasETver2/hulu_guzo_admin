"use client";
import { Bar } from "react-chartjs-2";
import { ChartData } from "chart.js";

interface ChartStatus {
  setting?: {
    theme?: string;
    lang?: string;
  };
}

interface TopRoutesChartProps {
  data: ChartData<"bar", number[], string>;
  status: ChartStatus;
}

export default function TopRoutesChart({ data, status }: TopRoutesChartProps) {
  return (
    <div
      className={`p-4 ${
        status.setting?.theme === "light" ? "bg-white" : "bg-gray-300"
      } rounded shadow`}
    >
      <p className="font-bold mb-2">
        {status.setting?.lang === "en" ? "Top Routes" : "ዋና መዳረሻ"}
      </p>
      <Bar data={data} />
    </div>
  );
}
