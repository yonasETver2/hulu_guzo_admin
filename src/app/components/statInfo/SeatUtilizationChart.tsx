"use client";
import { Bar } from "react-chartjs-2";
import { ChartData } from "chart.js";

interface ChartStatus {
  setting?: {
    theme?: string;
    lang?: string;
  };
}

interface SeatUtilizationChartProps {
  data: ChartData<"bar", number[], string>;
  status: ChartStatus;
}

export default function SeatUtilizationChart({
  data,
  status,
}: SeatUtilizationChartProps) {
  return (
    <div
      className={`p-4 ${
        status.setting?.theme === "light" ? "bg-white" : "bg-gray-300"
      } rounded shadow md:col-span-2 h-[350px]`}
    >
      <p className="font-bold mb-2">
        {status.setting?.lang === "en" ? "Seat Utilization" : "የተያዙ ወንበሮች"}
      </p>

      <div className="h-[280px]">
        <Bar
          data={data}
          options={{
            maintainAspectRatio: false,
            plugins: {
              datalabels: {
                color: "#fff",
                font: { weight: "bold", size: 12 },
              },
            },
          }}
        />
      </div>
    </div>
  );
}
