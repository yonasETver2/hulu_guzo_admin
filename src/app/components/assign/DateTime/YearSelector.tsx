import React from "react";

interface Props {
  selectedYear: number;
  handleChangeYear: (opt: { value: number } | number | null) => void;
  yearOptions: { value: number; label: string }[];
  theme?: string;
  lang?: string;
}

export default function YearSelector({
  selectedYear,
  handleChangeYear,
  yearOptions,
  theme,
  lang,
}: Props) {
  return (
    <div>
      <p className="text-[14px] mb-1">
        {lang === "en" ? "Year" : "አመት"}{" "}
        <span className="text-[9px] italic text-[#5376f6]">({selectedYear})</span>
      </p>

      <div className={`flex space-x-2 overflow-x-auto max-w-[100px] px-1 py-1 rounded-md  ${theme === "light" ? "bg-gray-50" : "bg-gray-500"} border border-gray-300`}>
        {yearOptions.map((option) => (
          <div
            key={option.value}
            className={`min-w-[45px] text-sm text-center px-2 py-1 rounded cursor-pointer whitespace-nowrap ${
              selectedYear === option.value
                ? "bg-[#5376f6] text-white font-semibold"
                : "hover:bg-[#c5d6fa] "
            }`}
            onClick={() => handleChangeYear({ value: option.value })}
          >
            {option.label}
          </div>
        ))}
      </div>
    </div>
  );
}
