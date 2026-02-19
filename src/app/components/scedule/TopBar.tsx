// File: components/Schedule/TopBar.tsx
import React from "react";
import Image from "next/image";

export default function TopBar(props: any) {
  const { status, scheduleList, exportToExcel, handelExcel, isExcel } = props;

  return (
    <div className="flex space-x-2  border border-gray-300 rounded-md px-1 bg-[#5376f6a0] w-[160px]">
      <div className="flex justify-center items-center space-x-1 border-r-1  px-3 border-gray-300 rounded-md">
        <span>
          <Image
            src={
              status.setting?.theme === "light"
                ? "/assets/icons/calender_two.svg"
                : "/assets/icons/calender_two_white.svg"
            }
            alt="cal"
            width={20}
            height={20}
          />
        </span>
        <p>{status.setting?.lang === "en" ? "Schedule" : "መርሐግብር"}</p>
      </div>
      <span>
        <button
          onClick={exportToExcel}
          disabled={false || scheduleList.length === 0}
        >
          <Image
            onMouseEnter={handelExcel}
            onMouseLeave={handelExcel}
            className="cursor-pointer"
            src={
              isExcel === false
                ? status.setting?.theme === "light"
                  ? "/assets/icons/excel.svg"
                  : "/assets/icons/excel_white.svg"
                : "/assets/icons/excel_hover.svg"
            }
            alt="cal"
            width={24}
            height={24}
          />
        </button>
      </span>
    </div>
  );
}
