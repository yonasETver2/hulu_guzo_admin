"use client";

import Image from "next/image";
import CityDropdown from "./CityDropdown";

import { RefObject } from "react";

interface Status {
  setting?: {
    lang?: "en" | "am";
    theme?: "light" | "dark";
  };
}

interface RowData {
  source_city?: string;
  source_city_amh?: string;
}

interface City {
  en: string;
  am: string;
}

interface FromSelectorProps {
  status: Status;
  row: RowData;

  // States
  fromRef: RefObject<HTMLDivElement>;
  isOpen: boolean;
  selectedCity: string;
  selectedCityAmh: string;

  // Tab states
  allClick: boolean;
  fav: boolean;
  search: boolean;

  // Lists
  cityList: City[];
  favoriteCities: City[];
  searchedDepartureCities: City[];

  // Handlers
  handelFromFocus: () => void;
  handelCityInpu: () => void;
  handelAll: () => void;
  handelFav: () => void;
  handelSearch: () => void;
  handelCity: (city: City) => void;
  toggleFavorite: (city: City) => void;

  setSelectedCity: (value: string) => void;
  setSelectedCityAmh: (value: string) => void;
}

export default function FromSelector({
  status,
  row,

  // States
  fromRef,
  isOpen,
  selectedCity,
  selectedCityAmh,

  // Tab States
  allClick,
  fav,
  search,

  // Lists
  cityList,
  favoriteCities,
  searchedDepartureCities,

  // Handlers
  handelFromFocus,
  handelCityInpu,
  handelAll,
  handelFav,
  handelSearch,
  handelCity,
  toggleFavorite,

  setSelectedCity,
  setSelectedCityAmh,
}: FromSelectorProps) {
  const lang = status.setting?.lang;
  const theme = status.setting?.theme;

  return (
    <div ref={fromRef}>
      <p className="text-[12px] flex justify-between">
        {lang === "en" ? "From" : "ከ"}
        <span className="text-[#53c0f6] italic text-[10px] pr-2">
          {lang === "en" ? "old" : "ነባር"} (
          {lang === "en" ? row.source_city : row.source_city_amh})
        </span>
      </p>

      {/* input field */}
      <div className="flex space-x-1">
        <Image
          src={
            theme === "light"
              ? "/assets/icons/bus_from.svg"
              : "/assets/icons/bus_from_white.svg"
          }
          alt="bus"
          width={30}
          height={30}
        />

        <input
          onMouseLeave={handelCityInpu}
          onFocus={handelFromFocus}
          className="border-1 border-gray-300 rounded-md px-2"
          type="text"
          placeholder={lang === "en" ? "Departure" : "መነሻ"}
          value={lang === "en" ? selectedCity : selectedCityAmh}
          onChange={(e) =>
            lang === "en"
              ? setSelectedCity(e.target.value)
              : setSelectedCityAmh(e.target.value)
          }
        />
      </div>

      {/* DROPDOWN */}
      <CityDropdown
        status={status}
        isOpen={isOpen}
        allClick={allClick}
        fav={fav}
        search={search}
        handelAll={handelAll}
        handelFav={handelFav}
        handelSearch={handelSearch}
        cityList={cityList}
        favoriteCities={favoriteCities}
        searchedCities={searchedDepartureCities}
        inputValueEn={selectedCity}
        inputValueAm={selectedCityAmh}
        onSelectCity={handelCity}
        toggleFavorite={toggleFavorite}
      />
    </div>
  );
}
