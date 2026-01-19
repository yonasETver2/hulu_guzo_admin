import { i } from "framer-motion/m";
import Image from "next/image";
import { useRef, useEffect, useState } from "react";

interface StickyTopMenuProps {
  status: {
    setting?: {
      theme?: "light" | "dark";
      lang?: string;
    };
  };
  isOpenSort: boolean;
  isOpenFilter: boolean;
  toggleDropdownSort: () => void;
  toggleDropdownFilter: () => void;
  sort: { key: "from" | "to"; list: string }[];
  sortIndex: number;
  sortDirections: Record<"from" | "to", "asc" | "desc">;
  handleSortClick: (
    sortItem: { key: "from" | "to"; list: string },
    index: number
  ) => void;
  filter: { option: string }[];
  selectedCities: { [key: number]: string };
  setSelectedCities: React.Dispatch<
    React.SetStateAction<{ [key: number]: string }>
  >;
  cityList: { option: string }[];
  cityDropdownOpenIndex: number | null;
  setCityDropdownOpenIndex: React.Dispatch<React.SetStateAction<number | null>>;
  applyFilter: () => void;
}

export default function StickyTopMenu({
  status,
  isOpenSort,
  isOpenFilter,
  toggleDropdownSort,
  toggleDropdownFilter,
  sort,
  sortIndex,
  sortDirections,
  handleSortClick,
  filter,
  selectedCities,
  setSelectedCities,
  cityList,
  cityDropdownOpenIndex,
  setCityDropdownOpenIndex,
  applyFilter,
}: StickyTopMenuProps) {
  // Keep all search inputs in a single state object
  const [citySearchValues, setCitySearchValues] = useState<{
    [key: number]: string;
  }>({});

  // Separate refs per dropdown for click outside detection
  const containerRefs = useRef<{ [key: number]: HTMLDivElement | null }>({});

  const matchesCity = (cityItem: { option: string }, query: string) => {
    return cityItem.option
      .normalize("NFC")
      .toLowerCase()
      .includes((query || "").normalize("NFC").toLowerCase());
  };

  // Close dropdown if clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        !Object.values(containerRefs.current).some((ref) =>
          ref?.contains(event.target as Node)
        )
      ) {
        setCityDropdownOpenIndex(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleCityInputChange = (index: number, value: string) => {
    setCitySearchValues((prev) => ({ ...prev, [index]: value }));
    setCityDropdownOpenIndex(index);
  };

  const handleCitySelect = (index: number, cityName: string) => {
    // Check if city is already selected in other filters
    const isDuplicate = Object.entries(selectedCities).some(
      ([key, city]) => Number(key) !== index && city === cityName
    );

    if (isDuplicate) {
      alert("This city is already selected!"); // 🚨 Alert message

      setSelectedCities((prev) => ({
        ...prev,
        [index]: "", // or delete property
      }));
      return; // Don't update selection
    }

    setSelectedCities((prev) => ({
      ...prev,
      [index]: cityName,
    }));

    setCityDropdownOpenIndex(null);
  };

  return (
    <div
      className={`sticky s-top ff-top top-40 sm:top-40 md:top-30 z-30 ${
        status.setting?.theme === "light" ? "bg-gray-50" : "bg-gray-900"
      }`}
    >
      <div className="sticky top-20 lg:top-17">
        <div className="flex justify-center">
          <div className="w-full md:w-[940px] space-y-3">
            {/* Sort & Filter */}
            <div className="flex justify-end py-4 space-x-4">
              {/* Sort Dropdown */}
              <div>
                <div
                  className={`sor_fil_width w-40 flex justify-between items-center border border-gray-400 px-2 pr-3 rounded-md ${
                    status.setting?.theme === "light"
                      ? "bg-gray-50"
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
                    className={`absolute z-40 sor_fil_width w-40 p-2 mt-2 border ${
                      status.setting?.theme === "light"
                        ? "border-gray-400 rounded-md bg-gray-50"
                        : "bg-gray-600"
                    } shadow-md`}
                  >
                    {sort.map((sortItem, index) => (
                      <div
                        key={index}
                        className={`flex justify-between p-2 hover:border-l-4 hover:border-[#5376f6] ${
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
                              <span className="text-blue-500 text-xl">↓</span>
                            ) : (
                              <span className="text-blue-500 text-xl">↑</span>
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

              {/* Filter */}
              <div className="flex space-x-4 justify-between">
                <div>
                  <div
                    className={`flex justify-between items-center border border-gray-400 px-2 pr-3 rounded-md sor_fil_width w-40 ${
                      status.setting?.theme === "light"
                        ? "bg-gray-50"
                        : "bg-gray-900"
                    }`}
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
                        status.setting?.theme === "light"
                          ? "bg-gray-50"
                          : "bg-gray-600"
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
                        const searchValue =
                          citySearchValues[index] ??
                          selectedCities[index] ??
                          "";

                        return (
                          <div
                            key={index}
                            className="flex flex-col py-2 cursor-pointer"
                          >
                            <p className="text-[14px]">{filterItem.option}</p>

                            {/* City Dropdown */}
                            <div
                              ref={(el) => {
                                containerRefs.current[index] = el;
                              }}
                              className="relative w-35"
                            >
                              <input
                                type="text"
                                value={searchValue}
                                onFocus={() => setCityDropdownOpenIndex(index)}
                                onChange={(e) =>
                                  handleCityInputChange(index, e.target.value)
                                }
                                className="border rounded-md w-full bg-transparent px-2 py-1"
                              />
                              {cityDropdownOpenIndex === index && (
                                <div
                                  className={`absolute z-50 w-full mt-2 border border-gray-400 rounded-md h-[120px] overflow-auto ${
                                    status.setting?.theme === "light"
                                      ? "bg-white"
                                      : "bg-gray-500"
                                  } shadow-md`}
                                >
                                  {cityList
                                    .filter((cityItem) =>
                                      matchesCity(cityItem, searchValue)
                                    )
                                    .map((cityItem, i) => (
                                      <div
                                        key={i}
                                        onClick={() =>
                                          handleCitySelect(
                                            index,
                                            cityItem.option
                                          )
                                        }
                                        className="p-2 hover:bg-gray-200 cursor-pointer"
                                      >
                                        {cityItem.option}
                                      </div>
                                    ))}
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })}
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
