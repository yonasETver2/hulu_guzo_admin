// File: components/Schedule/YearMonthPicker.tsx
import React from "react";
import dynamic from "next/dynamic";
const CreatableSelect = dynamic(() => import("react-select/creatable"), {
  ssr: false,
});

export default function YearMonthPicker(props: any) {
  const {
    status,
    months,
    handleMonthClick,
    selectedMonths,
    yearOptions,
    selectedOption,
    handleChange,
    customStyles,
    handelFilterStart,
    filterStart,
    handelFilterEnd,
    filterEnd,
    applyFilter,
  } = props;
  return (
    <div className="px-4 ">
      <div className="border-1 border-gray-200 shadow-md rounded-md p-1">
        <div className="flex items-start space-x-4">
          <div>
            <p className="text-[14px]">
              {status.setting?.lang === "en" ? "Year" : "አመት"}
            </p>
            <div style={{ width: "135px" }}>
              <CreatableSelect
                className="cursor-pointer "
                styles={customStyles}
                isClearable
                onChange={handleChange}
                options={yearOptions}
                value={selectedOption}
                placeholder="Type"
              />
            </div>
          </div>

          <div className="w-full overflow-auto">
            <p className="text-[14px]">
              {status.setting?.lang === "en" ? "Month" : "ወር"}
            </p>
            <div className="overflow-x-auto ">
              <div className="flex space-x-2 py-2 -mt-2">
                {months.map((month: string, index: number) => (
                  <button
                    key={index}
                    onClick={() => handleMonthClick(index)}
                    className={` py-1 rounded-full border border-gray-300 min-w-[30px] text-[12px] cursor-pointer ${
                      selectedMonths.includes(index)
                        ? "bg-[#5376f6] text-white font-semibold"
                        : status.setting?.theme === "light"
                        ? "bg-white text-gray-700 hover:bg-blue-100"
                        : "bg-gray-500 text-gray-100 hover:bg-gray-400"
                    }`}
                  >
                    {month}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-2">
          <p className="text-[14px]">
            {status.setting?.lang === "en" ? "Date" : "ቀን"}
          </p>
          <hr className="border-0.5 border-gray-200 w-[315px] border-dotted pb-1" />
          <div className="flex items-end space-x-2">
            <div>
              <div>
                <label htmlFor="startDate" className=" text-[12px]">
                  {status.setting?.lang === "en" ? "Sart date" : "የመጀመሪያ ቀን"}
                </label>
              </div>
              <div>
                <input
                  type="date"
                  id="startDate"
                  className="inpu-size border-1 px-1 rounded-md"
                  value={filterStart}
                  onChange={(e) => {
                    handelFilterStart(e); // update state
                    applyFilter(e.target.value, filterEnd); // fetch immediately
                  }}
                />
              </div>
            </div>
            <div>
              <div>
                <label htmlFor="endDate" className="text-[12px]">
                  {status.setting?.lang === "en" ? "End date" : "የመጨረሻ ቀን"}
                </label>
              </div>
              <div>
                <input
                  type="date"
                  id="endDate"
                  className="inpu-size border-1 px-1 rounded-md"
                  value={filterEnd}
                  onChange={(e) => {
                    handelFilterEnd(e); // update state
                    applyFilter(filterStart, e.target.value); // fetch immediately
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
