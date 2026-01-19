import React from "react";

interface Props {
  months: string[];
  selectedMonth: number | null;
  handleMonthClick: (monthIndex: number) => void;
  selectedDatesKeys: any[];
  selectedYear: number;
  theme?: string;
  lang?: string;
  monthsInSelectedYear: string[];
}

export default function MonthSelector({
  months,
  selectedMonth,
  handleMonthClick,
  selectedDatesKeys,
  selectedYear,
  theme,
  lang,
  monthsInSelectedYear,
}: Props) {
  return (
    <div className="w-full overflow-auto">
      <p className="text-[14px] mb-1">
        {lang === "en" ? "Month" : "ወር"} (
        <span className="text-[#5376f6] italic text-[9px]">
          {monthsInSelectedYear.length > 0 ? monthsInSelectedYear.join(", ") : "-"}
        </span>
        )
      </p>
      <div className="overflow-x-auto">
        <div className="flex space-x-2 py-2 -mt-2">
          {months.map((month, index) => (
            <button
              key={index}
              onClick={() => handleMonthClick(index)}
              className={`py-1 px-2 rounded-full border border-gray-300 text-[12px] cursor-pointer min-w-[40px] text-center ${
                selectedMonth === index
                  ? "bg-[#5376f6] text-white font-semibold"
                  : theme === "light"
                  ? "bg-white text-gray-700 hover:bg-blue-100"
                  : "bg-gray-500 text-white hover:bg-blue-300"
              }`}
            >
              {month}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
