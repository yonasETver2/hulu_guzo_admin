"use client";

import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import ChartDataLabels from "chartjs-plugin-datalabels";

ChartJS.register(ArcElement, Tooltip, Legend, ChartDataLabels);

interface PaymentTypeChartProps {
  data: any;
  status: {
    setting?: {
      theme?: string;
      lang?: string;
    };
  };
}

export default function PaymentTypeChart({
  data,
  status,
}: PaymentTypeChartProps) {
  return (
    <div
      className={`p-4 ${
        status.setting?.theme === "light" ? "bg-white" : "bg-gray-300"
      } rounded shadow h-[350px]`}
    >
      <p className="font-bold mb-2">
        {status.setting?.lang === "en" ? "Payment Types" : "የክፍያ አይነት"}
      </p>
      <div className="h-[280px]">
        <Pie
          data={data}
          options={{
            maintainAspectRatio: false,
            plugins: {
              datalabels: {
                color: "#fff",
                font: { weight: "bold", size: 14 },
                formatter: (value, ctx) => {
                  const dataset = ctx.chart.data.datasets[0].data;

                  // Ensure all entries are numbers
                  const numericData = (
                    dataset as (number | null | undefined)[]
                  ).map((x) => x ?? 0); // replace null/undefined with 0

                  const total = numericData.reduce((a, b) => a + b, 0);

                  return (((value as number) / total) * 100).toFixed(1) + "%";
                },
              },
            },
          }}
        />
      </div>
    </div>
  );
}
