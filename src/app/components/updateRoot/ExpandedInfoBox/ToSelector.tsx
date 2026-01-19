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
  destination_city?: string;
  destination_city_amh?: string;
}

interface City {
  en: string;
  am: string;
}

interface ToSelectorProps {
  status: Status;
  row: RowData;

  // States
  toRef: RefObject<HTMLDivElement>;
  isOpenTwo: boolean;
  selectedCityTwo: string;
  selectedCityTwoAmh: string;

  // Tab states
  allClickTwo: boolean;
  favTwo: boolean;
  searchTwo: boolean;

  // Lists
  cityList: City[];
  favoriteCitiesTwo: City[];
  searchedDestinationCities: City[];

  // Handlers
  handelToFocus: () => void;
  handelCityInpuTwo: () => void;
  handelAllTwo: () => void;
  handelFavTwo: () => void;
  handelSearchTwo: () => void;
  handelCityTwo: (city: City) => void;
  toggleFavoriteTwo: (city: City) => void;

  setSelectedCityTwo: (value: string) => void;
  setSelectedCityTwoAmh: (value: string) => void;
}


export default function ToSelector({
  status,
  row,

  // States
  toRef,
  isOpenTwo,
  selectedCityTwo,
  selectedCityTwoAmh,

  // Tab States
  allClickTwo,
  favTwo,
  searchTwo,

  // Lists
  cityList,
  favoriteCitiesTwo,
  searchedDestinationCities,

  // Handlers
  handelToFocus,
  handelCityInpuTwo,
  handelAllTwo,
  handelFavTwo,
  handelSearchTwo,
  handelCityTwo,
  toggleFavoriteTwo,

  setSelectedCityTwo,
  setSelectedCityTwoAmh,
} : ToSelectorProps) {
  const lang = status.setting?.lang;
  const theme = status.setting?.theme;

  return (
    <div ref={toRef}>
      <p className="text-[12px] flex justify-between">
        {lang === "en" ? "To" : "እስከ"}
        <span className="text-[#53c0f6] italic text-[10px] pr-2">
          {lang === "en" ? "old" : "ነባር"} (
          {lang === "en" ? row.destination_city : row.destination_city_amh})
        </span>
      </p>

      {/* input field */}
      <div className="flex space-x-1">
        <Image
          src={
            theme === "light"
              ? "/assets/icons/bus.svg"
              : "/assets/icons/bus_white.svg"
          }
          alt="bus"
          width={30}
          height={30}
        />

        <input
          onMouseLeave={handelCityInpuTwo}
          onFocus={handelToFocus}
          className="border-1 border-gray-300 rounded-md px-2"
          type="text"
          placeholder={lang === "en" ? "Destination" : "መዳረሻ"}
          value={lang === "en" ? selectedCityTwo : selectedCityTwoAmh}
          onChange={(e) =>
            lang === "en"
              ? setSelectedCityTwo(e.target.value)
              : setSelectedCityTwoAmh(e.target.value)
          }
        />
      </div>

      {/* DROPDOWN */}
      <CityDropdown
        status={status}
        isOpen={isOpenTwo}
        allClick={allClickTwo}
        fav={favTwo}
        search={searchTwo}
        handelAll={handelAllTwo}
        handelFav={handelFavTwo}
        handelSearch={handelSearchTwo}
        cityList={cityList}
        favoriteCities={favoriteCitiesTwo}
        searchedCities={searchedDestinationCities}
        inputValueEn={selectedCityTwo}
        inputValueAm={selectedCityTwoAmh}
        onSelectCity={handelCityTwo}
        toggleFavorite={toggleFavoriteTwo}
      />
    </div>
  );
}
