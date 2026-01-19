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

export default function SortDropdown({ isOpenSort, toggleDropdownSort, handleSort, sortConfig }: SortDropdownProps) {
  const { status } = useGlobalState();
  const options = [
    { label: status.setting?.lang === "en" ? "Bus Code" : "የአውቶቢስ መለያ", column: "BusCode" },
    { label: status.setting?.lang === "en" ? "From" : "መነሻ", column: "SourceCity" },
    { label: status.setting?.lang === "en" ? "To" : "መዳረሻ", column: "DestinationCity" },
    { label: status.setting?.lang === "en" ? "Date" : "ቀን", column: "TripDate" },
  ];

  return (
    <div className="relative">
      <div
        className={`flex justify-between items-center border border-gray-400 px-2 pr-3 rounded-md w-40 ${
          status.setting?.theme === "light" ? "bg-gray-50" : "bg-gray-900"
        }`}
      >
        <p>{status.setting?.lang === "en" ? "Sort" : "ደርዝ"}</p>
        <Image
          onClick={toggleDropdownSort}
          className={`transition-transform duration-200 ${isOpenSort ? "rotate-270" : "rotate-90"} cursor-pointer`}
          src="/assets/icons/arrow_right.png"
          width={8}
          height={8}
          alt="arrow"
        />
      </div>
      {isOpenSort && (
        <div
          className={`absolute z-40 w-44 p-2 mt-2 border border-gray-400 rounded-md shadow-md ${
            status.setting?.theme === "light" ? "bg-gray-50" : "bg-gray-700"
          }`}
        >
          {options.map(({ label, column }) => (
            <div
              key={column}
              onClick={() => handleSort(column)}
              className={`flex justify-between p-2 cursor-pointer ${
                status.setting?.theme === "light" ? "hover:bg-[#f0f4ff]" : "hover:bg-[#a3b6fa]"
              }`}
            >
              <p>{label}</p>
              <span className="font-bold">
                {sortConfig.column === column ? (
                  sortConfig.direction === "asc" ? (
                    <span className="text-blue-500 text-xl">↓</span>
                  ) : (
                    <span className="text-blue-500 text-xl">↑</span>
                  )
                ) : (
                  "↕"
                )}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
