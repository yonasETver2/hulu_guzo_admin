"use client";
import React from "react";
import Image from "next/image";
import { useGlobalState } from "@/app/globalContext/GlobalState";

interface SortDropdownProps {
  isOpenSort: boolean;
  toggleDropdownSort: () => void;
  handleSort: (column: string) => void;
  sortConfig: { column: string; direction: string };
}

export default function SortDropdown({
  isOpenSort,
  toggleDropdownSort,
  handleSort,
  sortConfig,
}: SortDropdownProps) {
  const { status } = useGlobalState();
  const options = [
    {
      label: status.setting?.lang === "en" ? "Seat Number" : "የወንበር ቁጥር",
      column: "seat_number",
    },
    {
      label: status.setting?.lang === "en" ? "Passenger" : "ተጓዥ",
      column: "full_name",
    },
    {
      label: status.setting?.lang === "en" ? "Travel Status" : "የጉዞ ሁኔታ",
      column: "travel_status",
    },
    {
      label: status.setting?.lang === "en" ? "Boarding" : "መሳፈሪያ",
      column: "bording_station",
    },
  ];

  return (
    <div className="relative">
      <div
        className={`flex justify-between items-center border border-gray-400 px-2 pr-3 rounded-md w-40 ${
          status.setting?.theme === "light" ? "bg-gray-50" : "bg-gray-600"
        }`}
      >
        <p>{status.setting?.lang === "en" ? "Sort" : "ንጠላ"}</p>
        <Image
          onClick={toggleDropdownSort}
          className={`transition-transform duration-200 ${
            isOpenSort ? "rotate-270" : "rotate-90"
          } cursor-pointer`}
          src="/assets/icons/arrow_right.png"
          width={8}
          height={8}
          alt="arrow"
        />
      </div>
      {isOpenSort && (
        <div
          className={`absolute z-40 w-40 p-2 mt-2 border border-gray-400 rounded-md shadow-md ${
            status.setting?.theme === "light" ? "bg-gray-50" : "bg-gray-500"
          }`}
        >
          {options.map(({ label, column }) => (
            <div
              key={column}
              onClick={() => handleSort(column)}
              className={`flex justify-between p-2 cursor-pointer ${
                status.setting?.theme === "light"
                  ? "hover:bg-[#f0f4ff]"
                  : "hover:bg-[#a3b6fa]"
              }`}
            >
              <p>{label}</p>
              <span
                className={`font-bold  ${
                  sortConfig.column === column
                    ? sortConfig.direction === "asc"
                      ? "text-blue-500 text-xl"
                      : "text-blue-500 text-xl"
                    : ""
                }`}
              >
                {sortConfig.column === column
                  ? sortConfig.direction === "asc"
                    ? "↓"
                    : "↑"
                  : "↕"}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
