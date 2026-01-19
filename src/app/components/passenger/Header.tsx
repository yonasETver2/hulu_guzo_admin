"use client";
import React from "react";
import Image from "next/image";

// Status type (partial)
interface Status {
  setting?: {
    lang?: "en" | "am";
    theme?: "light" | "dark";
  };
}

// All possible sort keys
type SortKey = "Name" | "Tiket" | "Seat" | "ስም" | "ቲኬት" | "ወንበር";

// Props type
interface HeaderProps {
  status: Status;
  isOpenSort: boolean;
  toggleDropdownSort: () => void;
  sortOptions: SortKey[];
  sortIndex: number;
  sortDirections: Record<SortKey, "asc" | "desc">;
  handleSort: (option: SortKey, index: number) => void;
}

export default function Header({
  status,
  isOpenSort,
  toggleDropdownSort,
  sortOptions,
  sortIndex,
  sortDirections,
  handleSort,
}: HeaderProps) {
  return (
    <div
      className={`sticky top-16 z-20 ${
        status.setting?.theme === "light" ? "bg-white" : "bg-black"
      }`}
    >
      <div className="flex justify-center px-4">
        <div className="w-full md:w-[1140px] space-y-3">
          <div className="flex flex-col flex-row justify-between pb-4 space-y-2 md:space-y-0 md:space-x-4">
            <div className="flex space-x-2 px-2 py-0.5 bg-[#5376f6a0]">
              <div className="flex justify-center items-center space-x-border-gray-300 space-x-2">
                <span>
                  <Image
                    src={
                      status.setting?.theme === "light"
                        ? "/assets/images/person_call.svg"
                        : "/assets/images/person_call_white.svg"
                    }
                    alt="cal"
                    width={20}
                    height={20}
                  />
                </span>
                <p>{status.setting?.lang === "en" ? "Passenger" : "ተጓዥ"}</p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <div className="flex space-x-4 justify-between">
                <div>
                  <div
                    className={`flex justify-between items-center border border-gray-400 px-2 pr-3 rounded-md w-40 ${
                      status.setting?.theme === "light"
                        ? "bg-white"
                        : "bg-gray-900"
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
                        status.setting?.theme === "light"
                          ? "bg-white"
                          : "bg-gray-600"
                      } shadow-md`}
                    >
                      {sortOptions.map((sortItem, index) => (
                        <div
                          key={index}
                          className={`flex justify-between p-2 hover:border-l-4 hover:border-[#5376f6] ${
                            status.setting?.theme === "light"
                              ? "hover:bg-[#f0f4ff]"
                              : "hover:bg-[#a0b5fa]"
                          } cursor-pointer`}
                        >
                          <p>{sortItem}</p>
                          <button
                            onClick={() =>
                              handleSort(sortItem as SortKey, index)
                            }
                            className="flex cursor-pointer hover:text-[#5376f6]"
                          >
                            {sortIndex === index
                              ? sortDirections[sortItem] === "asc"
                                ? "↓"
                                : "↑"
                              : "↕"}
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
