// File: components/Schedule/FilterDropdown.tsx
import React, { useState } from "react";
import Image from "next/image";

import { useCityList } from "../commonHooks/cityList/useCityList";

export default function FilterDropdown(props: any) {
  const {
    status,
    isOpenFilter,
    toggleDropdownFilter,
    filter,
    selectedCities,
    handleCitySelect,
    matchesCity,
    getCityName,
    applyFilter,
  } = props;

  const lang = status.setting?.lang || "en"; // get current language
  const cityList = useCityList(lang);
 const [cityDropdownOpenIndex, setCityDropdownOpenIndex] = useState<number | null>(null);


  return (
    <div>
      <div
        className={`flex  justify-between items-center border border-gray-400 px-2 pr-3 rounded-md sor_fil_width w-40  ${
          status.setting?.theme === "light" ? "bg-gray-50" : "bg-gray-900"
        } `}
      >
        <p className="">{status.setting?.lang === "en" ? "Filter" : "ንጠላ"} </p>
        <Image
          onClick={toggleDropdownFilter}
          className={`transition-transform duration-200 ${
            isOpenFilter ? "rotate-270" : "rotate-90"
          } cursor-pointer`}
          src="/assets/icons/arrow_right.png"
          width={8}
          height={8}
          alt="arrow"
        />
      </div>

      {isOpenFilter && (
        <div
          className={`absolute z-40 sor_fil_width w-40 p-2 mt-2 border border-gray-400 rounded-md  ${
            status.setting?.theme === "light" ? "bg-gray-50" : "bg-gray-600"
          } shadow-md`}
        >
          <div className="flex justify-end items-center text-[14px] pb-1">
            <button
              onClick={applyFilter}
              className="cursor-pointer px-2 py-0.5 bg-[#5376f6] hover:bg-[#5376f6bb]  rounded-md"
            >
              {status.setting?.lang === "en" ? "Apply" : "ተግብር"}
            </button>
          </div>

          {filter.map((filterItem: any, index: number) => {
            const searchValue = selectedCities[index] || "";
            return (
              <div
                key={index}
                className={`flex flex-col py-2 hover:border-l-4 hover:border-[#5376f6]  ${
                  status.setting?.theme === "light"
                    ? "hover:bg-[#f0f4ff]"
                    : "hover:bg-[#9cb1fa]"
                } cursor-pointer`}
              >
                <p className="text-[14px]">{filterItem.option}</p>

                <div className="relative">
                  <div
                    className={`flex items-center border border-gray-400 px-2 pr-3 rounded-md w-35  ${
                      status.setting?.theme === "light"
                        ? "bg-white"
                        : "bg-gray-600"
                    }`}
                  >
                    <input
                      type="text"
                      value={searchValue}
                      onChange={(e) => {
                        handleCitySelect(index, e.target.value);
                        setCityDropdownOpenIndex(index);
                      }}
                      // onFocus={() => setCityDropdownOpenIndex(index)}
                      className="outline-none w-full bg-transparent"
                      placeholder={
                        status.setting?.lang === "en"
                          ? "Select | type"
                          : "ይመረጡ | ይፃፉ"
                      }
                    />

                    <Image
                      onClick={() =>
                        setCityDropdownOpenIndex(
                          cityDropdownOpenIndex === index ? null : index
                        )
                      }
                      className={`transition-transform duration-200 ${
                        cityDropdownOpenIndex === index
                          ? "rotate-270"
                          : "rotate-90"
                      } cursor-pointer`}
                      src="/assets/icons/arrow_right.png"
                      width={8}
                      height={8}
                      alt="arrow"
                    />
                  </div>

                  {cityDropdownOpenIndex === index && (
                    <div
                      className={`absolute z-40 w-35 mt-2 border border-gray-400 rounded-md h-[120px] overflow-auto ${
                        status.setting?.theme === "light"
                          ? "bg-white"
                          : "bg-gray-500"
                      } shadow-md cursor-pointer`}
                    >
                      {cityList
                        .filter((cityItem: any) =>
                          matchesCity(cityItem, searchValue)
                        )
                        .map((cityItem: any, i: number) => {
                          const label = getCityName(cityItem);
                          return (
                            <div
                              key={i}
                              onClick={() => {
                                handleCitySelect(index, label);
                                setCityDropdownOpenIndex(null);
                              }}
                              className={`p-2 ${
                                status.setting?.theme === "light"
                                  ? "hover:bg-gray-200"
                                  : "hover:bg-gray-400"
                              }`}
                            >
                              {label}
                            </div>
                          );
                        })}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
