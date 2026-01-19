"use client";

import Image from "next/image";

interface City {
  en: string;
  am: string;
}

interface CityDropdownProps {
  status: {
    setting?: {
      lang?: "en" | "am";
      theme?: "light" | "dark";
    };
  };

  isOpen: boolean;

  // Tabs
  allClick: boolean;
  fav: boolean;
  search: boolean;
  handelAll: () => void;
  handelFav: () => void;
  handelSearch: () => void;

  // Lists
  cityList: City[];
  favoriteCities: City[];
  searchedCities: City[];

  // Input values
  inputValueEn: string;
  inputValueAm: string;

  // Select + Favorite
  onSelectCity: (city: City) => void;
  toggleFavorite: (city: City) => void;
}


export default function CityDropdown({
  status,
  isOpen,

  // Tabs
  allClick,
  fav,
  search,
  handelAll,
  handelFav,
  handelSearch,

  // Lists
  cityList,
  favoriteCities,
  searchedCities,

  // Input values
  inputValueEn,
  inputValueAm,

  // Select + Favorite
  onSelectCity,
  toggleFavorite,
}: CityDropdownProps) {
  if (!isOpen) return null;

  const lang = status.setting?.lang;
  const theme = status.setting?.theme;

  // Determine which list to show
  const displayedList = allClick
    ? cityList
    : fav
    ? favoriteCities
    : search
    ? searchedCities.map((d) => ({ en: d.en, am: d.am }))
    : [];

  return (
    <div
      className={`absolute z-40 w-65 h-50 overflow-auto pb-2 mt-2 border border-gray-400 rounded-md shadow-md ${
        theme === "light" ? "bg-gray-50" : "bg-gray-600"
      }`}
    >
      {/* HEADER TABS */}
      <div
        className={`flex justify-between items-center pt-2 px-2 sticky top-0 border-b-2 border-gray-300 ${
          theme === "light" ? "bg-gray-50" : "bg-gray-600"
        }`}
      >
        <button
          onClick={handelAll}
          className={`${allClick ? "border-b-2 border-[#5376f6]" : ""} cursor-pointer py-0.5`}
        >
          {lang === "en" ? "All Routes" : "ሁሉም መስመሮች"}
        </button>

        <button
          onClick={handelFav}
          className={`${fav ? "border-b-2 border-[#5376f6]" : ""} cursor-pointer`}
        >
          <span className="text-lg text-yellow-400">★</span>
          {lang === "en" ? "Favorite" : "ተወዳጅ"}
        </button>

        <button
          onClick={handelSearch}
          className={`flex justify-center items-center ${
            search ? "border-b-2 border-[#5376f6]" : ""
          } cursor-pointer`}
        >
          <span className="text-sm">🔎</span>
          {lang === "en" ? "Searched" : "የተፈለገ"}
        </button>
      </div>

      {/* LIST ITEMS */}
      <div>
        {displayedList
          .filter((cityItem) => {
            const name = lang === "en" ? cityItem.en : cityItem.am;
            const input = lang === "en" ? inputValueEn : inputValueAm;
            return name.toLowerCase().startsWith((input || "").toLowerCase());
          })
          .map((cityItem) => (
            <button
              key={cityItem.en}
              onClick={() => onSelectCity(cityItem)}
              className="p-2 w-full text-left border-t border-gray-300 hover:border-l-4 hover:border-[#5376f6]"
            >
              <span
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavorite(cityItem);
                }}
                className={`text-lg ${
                  favoriteCities.some((c) => c.en === cityItem.en)
                    ? "text-yellow-400"
                    : "text-gray-400"
                }`}
              >
                ★
              </span>
              &nbsp;
              {lang === "en" ? cityItem.en : cityItem.am}
            </button>
          ))}
      </div>
    </div>
  );
}
