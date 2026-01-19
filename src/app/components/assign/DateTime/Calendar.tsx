import React from "react";

interface Props {
  selectedMonth: number | null;
  selectedYear: number;
  selectedDatesByMonth: any;
  setSelectedDatesByMonth: (v: any) => void;
  handleRemoveDate: (dateStr: string, monthIndex: number) => void;
  theme?: string;
  lang?: string;
}

export default function Calendar({
  selectedMonth,
  selectedYear,
  selectedDatesByMonth,
  setSelectedDatesByMonth,
  handleRemoveDate,
  theme,
  lang,
}: Props) {
  if (selectedMonth === null) return null;

  const firstDay = new Date(selectedYear, selectedMonth, 1).getDay();
  const daysInMonth = new Date(selectedYear, selectedMonth + 1, 0).getDate();
  const weeks: any[] = [];
  let day = 1 - firstDay;

  const currentMonthDates = selectedDatesByMonth[selectedMonth]
    ? Object.keys(selectedDatesByMonth[selectedMonth])
    : [];

  for (let i = 0; i < 6; i++) {
    const week: any[] = [];
    for (let j = 0; j < 7; j++) {
      if (day > 0 && day <= daysInMonth) {
        const dateStr = `${selectedYear}-${String(selectedMonth + 1).padStart(
          2,
          "0"
        )}-${String(day).padStart(2, "0")}`;
        const isSelected = currentMonthDates.includes(dateStr);

        week.push(
          <td
            key={j}
            className={`cursor-pointer border p-2 text-center align-top ${
              isSelected
                ? "border-1 border-[#5376f6] bg-[#5376f6] text-white"
                : theme === "light"
                ? "hover:bg-gray-200"
                : "hover:bg-gray-400"
            }`}
            onClick={() => {
              setSelectedDatesByMonth((prev: any) => ({
                ...prev,
                [selectedMonth]: {
                  ...prev[selectedMonth],
                  [dateStr]: prev[selectedMonth]?.[dateStr] || {
                    date: dateStr,
                    month: selectedMonth,
                    time: "00:00",
                  },
                },
              }));
            }}
          >
            <div>{day}</div>
            {isSelected && (
              <div className="mt-1 flex items-center gap-1">
                <input
                  type="time"
                  className="w-full text-xs text-white border rounded cursor-pointer"
                  value={selectedDatesByMonth[selectedMonth][dateStr].time}
                  onChange={(e) =>
                    setSelectedDatesByMonth((prev: any) => ({
                      ...prev,
                      [selectedMonth]: {
                        ...prev[selectedMonth],
                        [dateStr]: {
                          ...prev[selectedMonth][dateStr],
                          time: e.target.value,
                        },
                      },
                    }))
                  }
                  onClick={(e) => e.stopPropagation()}
                />
                <button
                  className="text-white bg-red-500 text-xs px-1 rounded hover:bg-red-600 cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemoveDate(dateStr, selectedMonth);
                  }}
                  title="Remove"
                >
                  🗑️
                </button>
              </div>
            )}
          </td>
        );
      } else {
        week.push(<td key={j} className="p-2" />);
      }
      day++;
    }
    weeks.push(<tr key={i}>{week}</tr>);
  }

  return (
    <div className="md-as-h md-as-h-2">
      <table className="mt-4 border-collapse w-full text-sm">
        <thead className="md:sticky top-0 z-10">
          <tr
            className={`${theme === "light" ? "bg-gray-200" : "bg-gray-500"}`}
          >
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
              <th key={d} className="border p-2 md:sticky md:top-0 md:z-10">
                {d}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{weeks}</tbody>
      </table>
    </div>
  );
}
