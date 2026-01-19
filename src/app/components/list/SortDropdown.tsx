"use client";
import React from "react";
import Image from "next/image";

type SortKey = "busCode" | "platte" | "driver" | "sup";

interface SortItem {
  key: SortKey;
  list: string;
}

interface SortDropdownProps {
  isOpenSort: boolean;
  toggleDropdownSort: () => void;
  sort: SortItem[];
  sortIndex: number;
  sortDirections: Record<SortKey, "asc" | "desc">;
  handleSortItem: (key: SortKey, index: number) => void;
  status: any;
}

export default function SortDropdown({
  isOpenSort,
  toggleDropdownSort,
  sort,
  sortIndex,
  sortDirections,
  handleSortItem,
  status,
}: SortDropdownProps) {
  return (
    <div className="relative">
      <div
        className={`flex justify-between items-center border border-gray-400 px-2 pr-3 rounded-md w-40 ${
          status.setting?.theme === "light" ? "bg-white" : "bg-black"
        }`}
      >
        <p>{status.setting?.lang === "en" ? "Sort" : "ደርዝ"}</p>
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
          className={`absolute z-40 w-40 p-2 mt-2 border border-gray-400 rounded-md ${
            status.setting?.theme === "light" ? "bg-white" : "bg-gray-600"
          } shadow-md`}
        >
          {sort.map((sortItem, index) => (
            <div
              key={sortItem.key}
              className={`flex justify-between p-2 hover:border-l-4 hover:border-[#5376f6] cursor-pointer ${
                status.setting?.theme === "light"
                  ? "hover:bg-[#f0f4ff]"
                  : "hover:bg-[#a0b5fa]"
              }`}
            >
              <p>{sortItem.list}</p>
              <button
                onClick={() => handleSortItem(sortItem.key, index)}
                className="flex cursor-pointer hover:text-[#5376f6]"
              >
                {sortIndex === index ? (
                  sortDirections[sortItem.key] === "asc" ? (
                    <span className="text-blue-500 text-xl">↑</span>
                  ) : (
                    <span className="text-blue-500 text-xl">↓</span>
                  )
                ) : (
                  "↕"
                )}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
