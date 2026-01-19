// File: components/Schedule/SortDropdown.tsx
import React from "react";
import Image from "next/image";

export default function SortDropdown({
  status,
  isOpenSort,
  toggleDropdownSort,
  sort,
  handleSortClick,
  sortIndex,
  sortDirections,
}: any) {
  return (
    <div>
      <div
        className={`sor_fil_width w-40 flex justify-between items-center border border-gray-400 px-2 pr-3 rounded-md   ${
          status.setting?.theme === "light" ? "bg-gray-50" : "bg-gray-900"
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
          className={`absolute z-40 sor_fil_width w-40 p-2 mt-2 border  ${
            status.setting?.theme === "light"
              ? "border-gray-400 rounded-md bg-gray-50"
              : "bg-gray-600"
          } shadow-md`}
        >
          {sort.map((sortItem: any, index: number) => (
            <div
              key={index}
              className={`flex justify-between p-2 hover:border-l-4 hover:border-[#5376f6]  ${
                status.setting?.theme === "light"
                  ? "hover:bg-[#f0f4ff]"
                  : "hover:bg-[#9cb1fa]"
              } cursor-pointer`}
            >
              <p>{sortItem.list}</p>
              <button
                onClick={() => handleSortClick(sortItem, index)}
                className="flex cursor-pointer hover:text-[#5376f6]"
              >
                {sortIndex === index ? (
                  sortDirections[sortItem.key] === "asc" ? (
                    <span className="text-blue-500 text-xl">↓ </span>
                  ) : (
                    <span className="text-blue-500 text-xl">↑ </span>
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
