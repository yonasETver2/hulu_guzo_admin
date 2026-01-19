import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import "@/app/globals.css";
import EthiopianCalendarMenu from "../../ticketComponents/CustomCalenderPicker/EthiopianDatePicker";
import GregorianCalendarMenu from "../../ticketComponents/CustomCalenderPicker/GregorianCalendarPicker";

import {
  formatEthiopianLocalDate,
  formatLocalDate,
  gregorianToEthiopianDate,
  ethiopianToGregorian,
} from "@/tools/constants";

interface Status {
  setting?: {
    lang?: "en" | "am";
    theme?: "light" | "dark";
  };
}

interface City {
  en: string;
  am: string;
}

interface FilterOption {
  option: string;
}

interface FilterDropdownProps {
  status: Status;

  filter: FilterOption[];
  selectedCities: string[];

  handleCitySelect: (index: number, value: string) => void;
  cityDropdownOpenIndex: number | null;
  setCityDropdownOpenIndex: (index: number | null) => void;

  cityList: City[];
  matchesCity: (city: City, value: string) => boolean;
  getCityName: (city: City, lang?: "en" | "am") => string;

  applyFilter: () => void;

  filterStart?: string;
  handelFilterStart: (value: string) => void;

  filterEnd?: string;
  handelFilterEnd: (value: string) => void;

  isOpenFilter: boolean;
  toggleDropdownFilter: () => void;
}

/* ================= Helpers ================= */
const formatYMDSlash = (date?: string | Date) => {
  if (!date) return "";
  const d = new Date(date);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}/${m}/${day}`;
};

const FilterDropdown = ({
  status,
  filter,
  selectedCities,
  handleCitySelect,
  cityDropdownOpenIndex,
  setCityDropdownOpenIndex,
  cityList,
  matchesCity,
  getCityName,
  applyFilter,
  filterStart,
  handelFilterStart,
  filterEnd,
  handelFilterEnd,
  isOpenFilter,
  toggleDropdownFilter,
}: FilterDropdownProps) => {
  const themeBg =
    status.setting?.theme === "light" ? "bg-gray-50" : "bg-gray-900";

  /* ================= Calendar state ================= */
  const [openDate, setOpenDate] = useState(false);
  const [activeField, setActiveField] = useState<string | null>(null); // "start" | "end"

  const inputRef = useRef<HTMLInputElement | null>(null);

  const calendarRef = useRef<HTMLInputElement | null>(null);

  const [calendarPos, setCalendarPos] = useState({
    top: 0,
    left: 0,
    width: 0,
  });

  /* ================= Open calendar (CondactorForm style + mobile safe) ================= */
  const openCalendar = (target: HTMLInputElement) => {
    inputRef.current = target;

    const rect = target.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const viewportWidth = window.innerWidth;

    const CALENDAR_HEIGHT = 350;
    const CALENDAR_WIDTH = 320;
    const SAFE_TOP = 120;

    const spaceBelow = viewportHeight - rect.bottom;
    const spaceAbove = rect.top;

    let top;
    if (spaceBelow < CALENDAR_HEIGHT && spaceAbove > CALENDAR_HEIGHT) {
      top = rect.top - CALENDAR_HEIGHT;
    } else {
      top = rect.bottom;
    }

    if (top < SAFE_TOP) top = SAFE_TOP;
    if (top + CALENDAR_HEIGHT > viewportHeight) {
      top = viewportHeight - CALENDAR_HEIGHT - 10;
    }

    let left = rect.left;
    if (left + CALENDAR_WIDTH > viewportWidth) {
      left = viewportWidth - CALENDAR_WIDTH - 10;
    }
    if (left < 10) left = 10;

    setCalendarPos({
      top,
      left,
      width: rect.width,
    });

    setOpenDate(true);
  };

  /* ================= Click outside ================= */
  useEffect(() => {
    if (!openDate) return;

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target;
      if (!(target instanceof Node)) return; // Ensure it's a Node

      if (
        inputRef.current?.contains(target) ||
        calendarRef.current?.contains(target)
      ) {
        return;
      }

      setOpenDate(false);
      setActiveField(null);
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [openDate]);

  return (
    <div className="flex space-x-4 justify-between">
      <div>
        <div
          className={`flex justify-between items-center border border-gray-400 px-2 pr-3 rounded-md sor_fil_width w-40 ${themeBg}`}
        >
          <p>{status.setting?.lang === "en" ? "Filter" : "ንጠላ"}</p>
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
            className={`absolute z-40 sor_fil_width w-40 p-2 mt-2 border border-gray-400 rounded-md ${
              status.setting?.theme === "light" ? "bg-gray-50" : "bg-gray-600"
            } shadow-md`}
          >
            <div className="flex justify-end items-center text-[14px] pb-1">
              <button
                onClick={applyFilter}
                className="cursor-pointer px-2 py-0.5 bg-[#5376f6] hover:bg-[#5376f6bb] rounded-md"
              >
                {status.setting?.lang === "en" ? "Apply" : "ተግብር"}
              </button>
            </div>

            {filter.map((filterItem, index) => {
              const searchValue = selectedCities[index] || "";
              return (
                <div
                  key={index}
                  className={`flex flex-col py-2 hover:border-l-4 hover:border-[#5376f6] ${
                    status.setting?.theme === "light"
                      ? "hover:bg-[#f0f4ff]"
                      : "hover:bg-[#9cb1fa]"
                  } cursor-pointer`}
                >
                  <p className="text-[14px]">{filterItem.option}</p>

                  <div className="relative">
                    <div
                      className={`flex items-center border border-gray-400 px-2 pr-3 rounded-md w-35 ${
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
                        onFocus={() => setCityDropdownOpenIndex(index)}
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
                          .filter((cityItem) =>
                            matchesCity(cityItem, searchValue)
                          )
                          .map((cityItem, i) => {
                            const label = getCityName(
                              cityItem,
                              status.setting?.lang
                            );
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

            <div className="flex justify-center">
              <hr className="py-2 mt-2 w-[70%]" />
            </div>

            {/* ================= Dates ================= */}
            <div className="space-y-2">
              <div>
                <label className="text-[12px]">
                  {status.setting?.lang === "en" ? "Start date" : "የመጀመሪያ ቀን"}
                </label>
                <input
                  type="text"
                  readOnly
                  className="w-[140px] border-1 px-1 rounded-md cursor-pointer"
                  value={
                    status.setting?.lang === "en"
                      ? formatYMDSlash(filterStart)
                      : filterStart
                      ? formatEthiopianLocalDate(new Date(filterStart))
                      : ""
                  }
                  onClick={(e) => {
                    if (e.target instanceof HTMLInputElement) {
                      openCalendar(e.target); // TypeScript is happy now
                      setActiveField("start");
                    }
                  }}
                />
              </div>

              <div>
                <label className="text-[12px]">
                  {status.setting?.lang === "en" ? "End date" : "የመጨረሻ ቀን"}
                </label>
                <input
                  type="text"
                  readOnly
                  className="w-[140px] border-1 px-1 rounded-md cursor-pointer"
                  value={
                    status.setting?.lang === "en"
                      ? formatYMDSlash(filterEnd)
                      : filterEnd
                      ? formatEthiopianLocalDate(new Date(filterEnd))
                      : ""
                  }
                  onClick={(e) => {
                    if (e.target instanceof HTMLInputElement) {
                      openCalendar(e.target); // TypeScript is happy now
                      setActiveField("end");
                    }
                  }}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ================= Floating calendar ================= */}
      {openDate &&
        createPortal(
          <div
            ref={calendarRef}
            style={{
              position: "fixed",
              top: calendarPos.top,
              left: calendarPos.left,
              zIndex: 50,
              maxHeight: "350px",
            }}
          >
            {status.setting?.lang === "en" ? (
              <GregorianCalendarMenu
                selected={
                  activeField === "start"
                    ? new Date(filterStart || new Date())
                    : new Date(filterEnd || new Date())
                }
                onSelect={(date: Date) => {
                  const value = formatLocalDate(date); // YYYY-MM-DD
                  activeField === "start"
                    ? handelFilterStart(value)
                    : handelFilterEnd(value);
                  setOpenDate(false);
                  setActiveField(null);
                }}
              />
            ) : (
              <EthiopianCalendarMenu
                selected={gregorianToEthiopianDate(
                  new Date(
                    activeField === "start"
                      ? filterStart || new Date()
                      : filterEnd || new Date()
                  )
                )}
                onSelect={(ethDate: any) => {
                  const greg = ethiopianToGregorian(ethDate);
                  const value = formatLocalDate(greg); // YYYY-MM-DD
                  activeField === "start"
                    ? handelFilterStart(value)
                    : handelFilterEnd(value);
                  setOpenDate(false);
                  setActiveField(null);
                }}
              />
            )}
          </div>,
          document.body
        )}
    </div>
  );
};

export default FilterDropdown;
